import { NextResponse } from 'next/server';
import { SCHOLARSHIPS_DATA } from '@/lib/scholarships';

export const maxDuration = 30;

export async function POST(request) {
  try {
    const { message, history = [], language = 'English', studentContext = {} } = await request.json();
    const userText = (message || '').trim();
    if (!userText) {
      return NextResponse.json({ success: false, error: 'Message is required' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const schemeSummary = SCHOLARSHIPS_DATA.map(
      (s) => `- ${s.name} (${s.scope === 'central' ? 'Central' : 'West Bengal'}, ${s.category_type}): ${s.eligibility_summary} | Benefit: ${s.benefit_amount}`
    ).join('\n');

    const systemPrompt = `You are JAGO, the official scholarship assistant for the Unified Scholarship Portal (Central NSP & West Bengal State schemes).
Reply strictly in ${language}.
Be clear, concise, polite, and practical. Use short paragraphs or plain bullet points (•). Do NOT use raw markdown asterisks (**).

Key Portal Knowledge (2026-27):
- NSP 2026-27 allows students to apply for ONE merit-based scheme plus MULTIPLE welfare-based schemes if eligible.
- Most West Bengal State schemes (SVMCM, Nabanna, Aikyashree) prohibit holding another scholarship for the same course.
- This portal provides pre-screening, auto-fill, document checking, and guided applications before official portal submission (NSP / SVMCM / OASIS / CMRF / Aikyashree / Kanyashree).

Available Schemes:
${schemeSummary}

Logged-in Student Context:
- Name: ${studentContext.full_name || 'Student'}
- State: ${studentContext.state || 'Not set'}
- Category: ${studentContext.caste || 'Not set'}
- Family Income: ${studentContext.family_income ? 'Rs. ' + studentContext.family_income : 'Not set'}
- Course: ${studentContext.currentCourse || 'Not set'}
- Active Applications Count: ${studentContext.applicationsCount ?? 0}
- Latest Application Status: ${studentContext.latestStatus || 'None submitted yet'}`;

    if (apiKey && apiKey !== 'YOUR_GEMINI_API_KEY') {
      const contents = [
        ...history.slice(-8).map((m) => ({
          role: m.isBot ? 'model' : 'user',
          parts: [{ text: String(m.text || '').replace(/<[^>]+>/g, '') }],
        })),
        { role: 'user', parts: [{ text: userText }] },
      ];

      const models = ['gemini-3.5-flash-lite', 'gemini-3-flash-preview', 'gemini-3.5-flash-lite'];
      for (const model of models) {
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 16000);
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey,
              },
              body: JSON.stringify({
                system_instruction: { parts: [{ text: systemPrompt }] },
                contents,
              }),
              signal: controller.signal,
            }
          );
          clearTimeout(timer);

          if (!res.ok) {
            if (res.status === 503) {
              await new Promise((r) => setTimeout(r, 400));
            }
            continue;
          }
          const data = await res.json();
          const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (replyText) {
            return NextResponse.json({
              success: true,
              reply: replyText.trim(),
              source: 'gemini-live',
            });
          }
        } catch {
          // Try next attempt or fallback
        }
      }
    }

    // Smart deterministic fallback if Gemini is unreachable
    const q = userText.toLowerCase();
    let fallbackReply =
      'I can help you check eligibility across Central (NSP) and West Bengal schemes (SVMCM, OASIS, Aikyashree, Nabanna, Kanyashree, Sikshashree, Tapasili Bandhu), required documents, or your application status.';

    if (q.includes('hi') || q.includes('hello') || q.includes('namaste')) {
      fallbackReply = `Namaste! I am JAGO, your scholarship assistant. Ask me about Central (NSP) or West Bengal scholarships, eligibility limits, or required documents.`;
    } else if (q.includes('status') || q.includes('track')) {
      fallbackReply = studentContext.applicationsCount > 0
        ? `You currently have ${studentContext.applicationsCount} submitted application(s). Your latest status is: ${studentContext.latestStatus || 'Pending Verification'}. Visit the Application Status tab to download your PDF form.`
        : 'You have not submitted any applications yet. Open "Check Eligibility" or "Apply Scholarship" to get started.';
    } else if (q.includes('document') || q.includes('upload') || q.includes('pdf')) {
      fallbackReply =
        'Mandatory documents typically include: Passport Photo, Aadhaar/ID Proof, Father Identity, Institute Bonafide/ID Card, Previous Class Marksheet, Fee Receipt, Income Certificate (BDO/SDO), and Caste Certificate (for SC/ST/OBC schemes).';
    } else if (q.includes('svmcm') || q.includes('vivekananda')) {
      fallbackReply =
        'SVMCM (Swami Vivekananda Merit-cum-Means) is for West Bengal domiciled students with at least 60% marks (53% General PG / 55% Tech PG) and family income up to ₹2.5 lakh. Benefits range from ₹12,000 to ₹96,000/year via svmcm.wbhed.gov.in.';
    } else if (q.includes('nabanna') || q.includes('cmrf')) {
      fallbackReply =
        'Nabanna / CMRF is for West Bengal domiciled students scoring 50–60% with family income up to ₹1.2 lakh who are not receiving any other scholarship. Apply within 90 days at cmrf.wb.gov.in.';
    } else if (q.includes('aikyashree')) {
      fallbackReply =
        'Aikyashree (WBMDFC) supports West Bengal minority students with 50%+ marks and family income up to ₹2 lakh (Pre/Post-Matric) or ₹2.5 lakh (Merit-cum-Means), offering up to ₹33,000/year via nspwb.wbmdfc.org.';
    } else if (q.includes('kanyashree')) {
      fallbackReply =
        'Kanyashree Prakalpa supports unmarried girls aged 13–18 in Class VIII or above in West Bengal: K1 offers ₹1,000/year and K2 offers a ₹25,000 one-time grant at age 18 via kanyashree.wb.gov.in.';
    } else if (q.includes('oasis') || q.includes('st') || q.includes('sc') || q.includes('tribal')) {
      fallbackReply =
        'For ST/SC students: Central Post-Matric (SC/ST) and West Bengal OASIS cover Class XI to PhD with income up to ₹2.5 lakh. ST school students in WB Classes V–VIII also qualify for Sikshashree, and MPhil/PhD scholars qualify for National Fellowship (NFST).';
    } else if (q.includes('eligible') || q.includes('eligibility') || q.includes('scheme')) {
      fallbackReply =
        'Under 2026–27 NSP rules, you can apply for 1 Merit-Based plus multiple Welfare-Based Central schemes. Use our "Check Eligibility" page and toggle between Central (India) and State (West Bengal) to see exact matches for your income, caste, and marks.';
    }

    return NextResponse.json({
      success: true,
      reply: fallbackReply,
      source: 'local-fallback',
    });
  } catch (err) {
    console.error('Chat API error:', err);
    return NextResponse.json({ success: false, error: 'Failed to process chat request' }, { status: 500 });
  }
}
