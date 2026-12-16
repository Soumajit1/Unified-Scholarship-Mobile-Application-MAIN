import { NextResponse } from 'next/server';
import { evaluateEligibility } from '@/lib/scholarships';

async function fetchGeminiAdvisory(profile, eligibleCentral, eligibleState, scope) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY') return null;

  const promptText = `You are an expert Indian Scholarship Counselor for the Unified Scholarship Portal (2026-27 NSP & West Bengal State rules).
Student Profile:
- State: ${profile.state || 'West Bengal'}
- Category: ${profile.category}
- Family Income: Rs. ${profile.family_income}
- Academic Level: ${profile.education_level}
- Percentage: ${profile.percentage}%
- Gender: ${profile.gender}
- Existing Scholarship: ${profile.other_scholarship}
- Selected Tab: ${scope === 'state' ? 'State (West Bengal)' : 'Central (All India)'}

Matched Central Schemes (${eligibleCentral.length}): ${eligibleCentral.map((s) => s.name).join(', ') || 'None'}
Matched West Bengal Schemes (${eligibleState.length}): ${eligibleState.map((s) => s.name).join(', ') || 'None'}

Remember the 2026-27 NSP rule: Students can apply for 1 Merit-Based + multiple Welfare-Based Central schemes if eligible, whereas West Bengal State schemes (SVMCM, Nabanna, Aikyashree) generally prohibit holding another scholarship for the same course. Also note this portal acts as a pre-screening & guided assistant before official portal submission (NSP/SVMCM/OASIS).

Give a concise 3-bullet JSON response with keys:
- "strategy": 1-2 sentences recommending the highest-value scholarship combination.
- "overlap_advice": 1 sentence on Central vs State stacking rules for their profile.
- "rejection_checks": array of 3 short pre-submission checks (e.g. Aadhaar-Bank seeding, income cert validity, document file format).
Return ONLY valid JSON.`;

  const endpoints = [
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    `https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-2.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`
  ];

  for (const url of endpoints) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4500);
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: promptText }] }],
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!res.ok) continue;
      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (rawText) {
        const cleaned = rawText.replace(/```json\s*/gi, '').replace(/```/g, '').trim();
        const parsed = JSON.parse(cleaned);
        if (parsed && parsed.strategy) {
          return { ...parsed, source: 'gemini-live' };
        }
      }
    } catch {
      // Try next endpoint or fall back smoothly
    }
  }
  return null;
}

function buildSmartFallbackAdvisory(profile, eligibleCentral, eligibleState) {
  const meritCentral = eligibleCentral.filter((s) => s.category_type === 'Merit-Based');
  const welfareCentral = eligibleCentral.filter((s) => s.category_type === 'Welfare-Based');
  const topState = [...eligibleState].sort((a, b) => (b.numeric_benefit || 0) - (a.numeric_benefit || 0))[0];
  const topCentral = [...eligibleCentral].sort((a, b) => (b.numeric_benefit || 0) - (a.numeric_benefit || 0))[0];

  let strategy = '';
  if (eligibleCentral.length === 0 && eligibleState.length === 0) {
    strategy =
      'No direct full-match schemes found for the exact parameters entered. Review conditional matches or verify if your income/category details match official certificate limits.';
  } else if (profile.state === 'West Bengal' && topState && topCentral) {
    strategy = `You qualify for ${eligibleCentral.length} Central and ${eligibleState.length} West Bengal schemes. Prioritize ${topState.name} (${topState.benefit_amount}) or ${topCentral.name} (${topCentral.benefit_amount}) based on highest annual aid.`;
  } else if (topCentral) {
    strategy = `Top Central match: ${topCentral.name} (${topCentral.benefit_amount}). ${meritCentral.length > 0 && welfareCentral.length > 0 ? 'You can pair 1 Merit-Based scheme with eligible Welfare-Based schemes under NSP 2026–27 guidelines.' : ''}`;
  } else if (topState) {
    strategy = `Top West Bengal match: ${topState.name} (${topState.benefit_amount}). Apply via ${topState.application_route || topState.official_portal} after completing pre-screening here.`;
  }

  let overlap_advice =
    'NSP 2026–27 permits holding 1 Merit-Based scheme alongside eligible Welfare-Based schemes; however, most West Bengal state schemes (SVMCM, Nabanna, Aikyashree) prohibit holding another scholarship for the same course.';
  if (profile.other_scholarship !== 'none') {
    overlap_advice =
      'Since you already hold another scholarship, avoid overlapping merit/single-scholarship schemes like CSSS, SVMCM, or Nabanna to prevent portal rejection.';
  }

  const rejection_checks = [
    'Ensure student name and DOB match identically across Aadhaar Card, Marksheet, and Bank Passbook (NPCI DBT seeding active).',
    `Income certificate must be issued by a competent authority (BDO/SDO/Tehsildar) showing annual family income ≤ ₹${Number(profile.family_income || 0).toLocaleString('en-IN')}.`,
    'Keep scanned PDFs/images clear and within official portal size limits (typically 100KB–200KB on NSP/SVMCM) before final portal upload.',
  ];

  return {
    strategy,
    overlap_advice,
    rejection_checks,
    source: 'rule-engine',
  };
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { profile = {}, scope = 'central' } = body;

    const evaluated = evaluateEligibility(profile);
    const eligibleCentral = evaluated.central.filter((s) => s.eligibility_status === 'Eligible');
    const eligibleState = evaluated.state.filter((s) => s.eligibility_status === 'Eligible');

    const geminiResult = await fetchGeminiAdvisory(profile, eligibleCentral, eligibleState, scope);
    const aiInsights = geminiResult || buildSmartFallbackAdvisory(profile, eligibleCentral, eligibleState);

    return NextResponse.json({
      success: true,
      central: evaluated.central,
      state: evaluated.state,
      summary: {
        centralEligibleCount: eligibleCentral.length,
        centralConditionalCount: evaluated.central.filter((s) => s.eligibility_status === 'Conditional').length,
        stateEligibleCount: eligibleState.length,
        stateConditionalCount: evaluated.state.filter((s) => s.eligibility_status === 'Conditional').length,
      },
      aiInsights,
    });
  } catch (error) {
    console.error('Eligibility API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to evaluate eligibility' },
      { status: 500 }
    );
  }
}
