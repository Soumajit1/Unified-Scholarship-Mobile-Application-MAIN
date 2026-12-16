"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck, Sparkles, CheckCircle2, XCircle, AlertTriangle,
  Wand2, ExternalLink, ArrowRight, FileCheck2, Banknote, Building2, Filter
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import ScopeToggleBanner from "@/components/ScopeToggleBanner";
import {
  EDUCATION_LEVEL_OPTIONS,
  CATEGORY_OPTIONS,
  normalizeCategory,
} from "@/lib/scholarships";

const INITIAL_STATES = [
  "West Bengal", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
  "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand"
];

export default function CheckEligibilityPage() {
  const [scope, setScope] = useState("central");
  const [form, setForm] = useState({
    state: "West Bengal",
    category: "ST",
    family_income: "",
    education_level: "",
    percentage: "",
    gender: "",
    other_scholarship: "none",
    age: "18",
    is_unmarried: true,
    above_80_percentile: false,
    has_pwd_40: false,
    is_capf_ward: false,
    is_martyr_ward: false,
    in_top_institution: false,
    is_swanath_eligible: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [statusFilter, setStatusFilter] = useState("eligible_first"); // 'all' | 'eligible' | 'eligible_first'
  const [centralTypeFilter, setCentralTypeFilter] = useState("all"); // 'all' | 'Merit-Based' | 'Welfare-Based'
  const [autoFilledNote, setAutoFilledNote] = useState("");

  useEffect(() => {
    // Auto-detect if user has profile saved so they can fill in 1 click
    const savedPersonal = localStorage.getItem("student_personal");
    const savedEducation = localStorage.getItem("student_education");
    if (savedPersonal || savedEducation) {
      applyProfileAutoFill(true);
    }
  }, []);

  const applyProfileAutoFill = (silent = false) => {
    try {
      const p = JSON.parse(localStorage.getItem("student_personal") || "{}");
      const e = JSON.parse(localStorage.getItem("student_education") || "{}");

      const pctRaw = e.prevPercentage || "";
      const pctNum = parseFloat(String(pctRaw).replace(/[^0-9.]/g, "")) || "";

      // Infer academic level from currentCourse / currentYear
      const courseStr = `${e.currentCourse || ""} ${e.currentYear || ""}`.toLowerCase();
      let inferredLevel = "";
      if (courseStr.includes("phd") || courseStr.includes("mphil")) inferredLevel = "MPHIL_PHD";
      else if (courseStr.includes("m.tech") || courseStr.includes("mba") || courseStr.includes("mca")) inferredLevel = "PG_TECH";
      else if (courseStr.includes("m.sc") || courseStr.includes("m.a") || courseStr.includes("m.com") || courseStr.includes("pg")) inferredLevel = "PG_GENERAL";
      else if (courseStr.includes("b.tech") || courseStr.includes("mbbs") || courseStr.includes("diploma") || courseStr.includes("b.e")) inferredLevel = "UG_PRO";
      else if (courseStr.includes("b.sc") || courseStr.includes("b.a") || courseStr.includes("b.com") || courseStr.includes("ug")) inferredLevel = "UG_GENERAL";
      else if (courseStr.includes("11") || courseStr.includes("12")) inferredLevel = "CLASS_11_12";
      else if (courseStr.includes("9") || courseStr.includes("10")) inferredLevel = "CLASS_9_10";
      else if (courseStr.includes("8")) inferredLevel = "CLASS_8";

      setForm((prev) => ({
        ...prev,
        state: p.state || prev.state,
        category: p.caste ? normalizeCategory(p.caste) : prev.category,
        family_income: p.family_income || prev.family_income,
        gender: p.gender || prev.gender,
        percentage: pctNum ? String(pctNum) : prev.percentage,
        education_level: inferredLevel || prev.education_level,
        above_80_percentile: pctNum >= 80 ? true : prev.above_80_percentile,
      }));

      if (!silent) {
        setAutoFilledNote("Profile details auto-fetched from Update Account!");
        setTimeout(() => setAutoFilledNote(""), 3500);
      }
    } catch {
      // Ignore parse errors
    }
  };

  const validateMandatory = () => {
    const newErrors = {};
    if (!form.state) newErrors.state = "Domicile State is mandatory";
    if (!form.category) newErrors.category = "Caste/Category is mandatory";
    if (form.family_income === "" || Number(form.family_income) < 0)
      newErrors.family_income = "Annual Family Income is mandatory";
    if (!form.education_level) newErrors.education_level = "Current Academic Level is mandatory";
    if (form.percentage === "" || Number(form.percentage) < 0 || Number(form.percentage) > 100)
      newErrors.percentage = "Valid Percentage (0–100) is mandatory";
    if (!form.gender) newErrors.gender = "Gender is mandatory";
    if (!form.other_scholarship) newErrors.other_scholarship = "Please specify existing scholarship status";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCheckEligibility = async (e) => {
    e.preventDefault();
    if (!validateMandatory()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/eligibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile: form, scope }),
      });
      const data = await res.json();
      if (data.success) {
        setResults(data);
        // Automatically switch scope to State if user selected West Bengal and wants quick clarity, or keep their choice
      } else {
        alert(data.error || "Unable to evaluate eligibility.");
      }
    } catch (err) {
      console.error(err);
      alert("Network error while checking eligibility.");
    } finally {
      setLoading(false);
    }
  };

  const activeList = results ? (scope === "central" ? results.central : results.state) : [];

  const filteredList = activeList
    .filter((item) => {
      if (scope === "central" && centralTypeFilter !== "all" && item.category_type !== centralTypeFilter) {
        return false;
      }
      if (statusFilter === "eligible") {
        return item.eligibility_status === "Eligible" || item.eligibility_status === "Conditional";
      }
      return true;
    })
    .sort((a, b) => {
      const order = { Eligible: 0, Conditional: 1, "Not Eligible": 2 };
      return (order[a.eligibility_status] ?? 3) - (order[b.eligibility_status] ?? 3);
    });

  return (
    <div className="container mx-auto py-4 md:py-8 px-2 md:px-6 max-w-6xl">
      <ScopeToggleBanner
        scope={scope}
        onScopeChange={setScope}
        centralCount={results ? results.summary.centralEligibleCount : 21}
        stateCount={results ? results.summary.stateEligibleCount : 7}
        title="Check My Eligibility"
        subtitle="Enter your mandatory academic, income, and category details below to discover all eligible Central (NSP) and West Bengal State scholarships powered by AI pre-screening."
      />

      {/* Mandatory Profile Intake Form */}
      <Card className="mb-8 overflow-hidden relative">
        <div className="h-1.5 w-full bg-gradient-to-r from-red-600 via-orange-500 to-amber-400" />
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge className="bg-red-100 text-red-700 hover:bg-red-100 border border-red-200">
                * Mandatory Details Required
              </Badge>
              {autoFilledNote && (
                <span className="text-xs font-semibold text-green-700 bg-green-100 px-2.5 py-1 rounded-full">
                  {autoFilledNote}
                </span>
              )}
            </div>
            <CardTitle className="text-xl md:text-2xl text-gray-900">
              Student Eligibility Profile
            </CardTitle>
            <CardDescription>
              Fields marked with <span className="text-red-600 font-bold">*</span> are mandatory to compute your scholarship eligibility.
            </CardDescription>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => applyProfileAutoFill(false)}
            className="liquid-shimmer border-orange-300 text-orange-700 hover:bg-orange-50 shrink-0"
          >
            <Wand2 className="h-4 w-4 mr-2" />
            Auto-Fill from Profile
          </Button>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleCheckEligibility} className="space-y-6">
            {/* Mandatory Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* 1. Domicile State */}
              <div className="space-y-1.5">
                <Label className="font-semibold text-gray-800">
                  Domicile State <span className="text-red-600">*</span>
                </Label>
                <select
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  className={`w-full h-10 px-3 rounded-xl border bg-white/80 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                    errors.state ? "border-red-500" : "border-gray-200"
                  }`}
                >
                  <option value="">Select Domicile State</option>
                  {INITIAL_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                {errors.state && <p className="text-xs text-red-600 font-medium">{errors.state}</p>}
              </div>

              {/* 2. Social Category */}
              <div className="space-y-1.5">
                <Label className="font-semibold text-gray-800">
                  Caste / Social Category <span className="text-red-600">*</span>
                </Label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className={`w-full h-10 px-3 rounded-xl border bg-white/80 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                    errors.category ? "border-red-500" : "border-gray-200"
                  }`}
                >
                  <option value="">Select Category</option>
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
                {errors.category && <p className="text-xs text-red-600 font-medium">{errors.category}</p>}
              </div>

              {/* 3. Annual Family Income */}
              <div className="space-y-1.5">
                <Label className="font-semibold text-gray-800">
                  Annual Family Income (₹) <span className="text-red-600">*</span>
                </Label>
                <Input
                  type="number"
                  min="0"
                  placeholder="E.g., 180000"
                  value={form.family_income}
                  onChange={(e) => setForm({ ...form, family_income: e.target.value })}
                  className={`bg-white/80 rounded-xl ${errors.family_income ? "border-red-500" : ""}`}
                />
                {errors.family_income && (
                  <p className="text-xs text-red-600 font-medium">{errors.family_income}</p>
                )}
              </div>

              {/* 4. Academic Level */}
              <div className="space-y-1.5">
                <Label className="font-semibold text-gray-800">
                  Current Class / Course Level <span className="text-red-600">*</span>
                </Label>
                <select
                  value={form.education_level}
                  onChange={(e) => setForm({ ...form, education_level: e.target.value })}
                  className={`w-full h-10 px-3 rounded-xl border bg-white/80 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                    errors.education_level ? "border-red-500" : "border-gray-200"
                  }`}
                >
                  <option value="">Select Academic Stage</option>
                  {EDUCATION_LEVEL_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {errors.education_level && (
                  <p className="text-xs text-red-600 font-medium">{errors.education_level}</p>
                )}
              </div>

              {/* 5. Previous Qualifying Exam Percentage */}
              <div className="space-y-1.5">
                <Label className="font-semibold text-gray-800">
                  Last Qualifying Exam (%) <span className="text-red-600">*</span>
                </Label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  placeholder="E.g., 72.5"
                  value={form.percentage}
                  onChange={(e) => setForm({ ...form, percentage: e.target.value })}
                  className={`bg-white/80 rounded-xl ${errors.percentage ? "border-red-500" : ""}`}
                />
                {errors.percentage && (
                  <p className="text-xs text-red-600 font-medium">{errors.percentage}</p>
                )}
              </div>

              {/* 6. Gender */}
              <div className="space-y-1.5">
                <Label className="font-semibold text-gray-800">
                  Gender <span className="text-red-600">*</span>
                </Label>
                <select
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  className={`w-full h-10 px-3 rounded-xl border bg-white/80 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                    errors.gender ? "border-red-500" : "border-gray-200"
                  }`}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {errors.gender && <p className="text-xs text-red-600 font-medium">{errors.gender}</p>}
              </div>

              {/* 7. Existing Scholarship Overlap */}
              <div className="space-y-1.5 md:col-span-2 lg:col-span-2">
                <Label className="font-semibold text-gray-800">
                  Receiving Any Other Scholarship Currently? <span className="text-red-600">*</span>
                </Label>
                <select
                  value={form.other_scholarship}
                  onChange={(e) => setForm({ ...form, other_scholarship: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-gray-200 bg-white/80 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="none">No — Not receiving any other scholarship</option>
                  <option value="merit">Yes — Receiving a Merit-Based scholarship</option>
                  <option value="welfare">Yes — Receiving a Welfare-Based scholarship</option>
                </select>
              </div>

              {/* 8. Age (for Kanyashree / Youth schemes) */}
              <div className="space-y-1.5">
                <Label className="font-semibold text-gray-800">Age (Years)</Label>
                <Input
                  type="number"
                  min="5"
                  max="45"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  className="bg-white/80 rounded-xl"
                />
              </div>
            </div>

            {/* Special Eligibility Flags */}
            <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-800">
                Special Conditions (Optional — Unlocks Targeted Schemes)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.above_80_percentile}
                    onChange={(e) => setForm({ ...form, above_80_percentile: e.target.checked })}
                    className="rounded accent-orange-600 h-4 w-4"
                  />
                  <span>Above 80th percentile in Class XII (CSSS)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.is_unmarried}
                    onChange={(e) => setForm({ ...form, is_unmarried: e.target.checked })}
                    className="rounded accent-orange-600 h-4 w-4"
                  />
                  <span>Unmarried Applicant (Kanyashree)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.has_pwd_40}
                    onChange={(e) => setForm({ ...form, has_pwd_40: e.target.checked })}
                    className="rounded accent-orange-600 h-4 w-4"
                  />
                  <span>40%+ Benchmark Disability (UDID)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.in_top_institution}
                    onChange={(e) => setForm({ ...form, in_top_institution: e.target.checked })}
                    className="rounded accent-orange-600 h-4 w-4"
                  />
                  <span>Notified Top Institution (PM-YASASVI / Top Class)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.is_capf_ward}
                    onChange={(e) => setForm({ ...form, is_capf_ward: e.target.checked })}
                    className="rounded accent-orange-600 h-4 w-4"
                  />
                  <span>Ward of CAPF / Assam Rifles Personnel</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.is_swanath_eligible}
                    onChange={(e) => setForm({ ...form, is_swanath_eligible: e.target.checked })}
                    className="rounded accent-orange-600 h-4 w-4"
                  />
                  <span>Orphan / COVID-Affected / Martyr Ward</span>
                </label>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full liquid-shimmer bg-gradient-to-r from-red-600 to-orange-500 hover:shadow-xl hover:shadow-orange-500/30 text-white font-bold py-6 text-base md:text-lg rounded-2xl transition-all"
            >
              {loading ? (
                <span className="flex items-center gap-2 animate-pulse">
                  <Sparkles className="h-5 w-5 animate-spin" />
                  Analyzing Central &amp; West Bengal Eligibility with AI...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5" />
                  Check My Eligibility ({scope === "central" ? "Central Level" : "West Bengal State"})
                </span>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Results Area */}
      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* AI Insights & Pre-Submission Checker Banner */}
            {results.aiInsights && (
              <Card className="border border-orange-200/80 overflow-hidden">
                <div className="bg-gradient-to-r from-orange-600 via-red-600 to-amber-500 p-4 text-white flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-bold text-base md:text-lg">
                    <Sparkles className="h-5 w-5" />
                    Smart Pre-Screening &amp; AI Eligibility Strategy
                  </div>
                  <Badge className="bg-white/20 text-white border border-white/30 hover:bg-white/25">
                    {results.aiInsights.source === "gemini-live"
                      ? "Powered by Gemini AI"
                      : "Verified Rule Engine"}
                  </Badge>
                </div>
                <CardContent className="p-5 space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-green-50/80 border border-green-200">
                      <h4 className="font-bold text-green-900 text-sm mb-1">Recommended Strategy</h4>
                      <p className="text-sm text-green-800 leading-relaxed">
                        {results.aiInsights.strategy}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200">
                      <h4 className="font-bold text-amber-900 text-sm mb-1">Central vs State Overlap Rule</h4>
                      <p className="text-sm text-amber-800 leading-relaxed">
                        {results.aiInsights.overlap_advice}
                      </p>
                    </div>
                  </div>

                  {results.aiInsights.rejection_checks && (
                    <div className="p-4 rounded-xl bg-white/70 border border-gray-200">
                      <h4 className="font-bold text-gray-900 text-sm mb-2 flex items-center gap-2">
                        <FileCheck2 className="h-4 w-4 text-orange-600" />
                        Pre-Submission Rejection Prevention Checks
                      </h4>
                      <ul className="grid md:grid-cols-3 gap-3 text-xs text-gray-700">
                        {results.aiInsights.rejection_checks.map((chk, i) => (
                          <li key={i} className="flex items-start gap-2 bg-orange-50/60 p-2.5 rounded-lg">
                            <CheckCircle2 className="h-4 w-4 text-orange-600 shrink-0 mt-0.5" />
                            <span>{chk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl liquid-glass">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold uppercase text-gray-500 flex items-center gap-1 mr-1">
                  <Filter className="h-3.5 w-3.5" /> Filter:
                </span>
                <button
                  onClick={() => setStatusFilter("eligible_first")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    statusFilter === "eligible_first"
                      ? "bg-orange-600 text-white shadow"
                      : "bg-white/70 text-gray-700 hover:bg-orange-50"
                  }`}
                >
                  All Schemes ({activeList.length})
                </button>
                <button
                  onClick={() => setStatusFilter("eligible")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    statusFilter === "eligible"
                      ? "bg-green-600 text-white shadow"
                      : "bg-white/70 text-gray-700 hover:bg-green-50"
                  }`}
                >
                  Eligible Matches Only (
                  {activeList.filter((i) => i.eligibility_status !== "Not Eligible").length})
                </button>
              </div>

              {scope === "central" && (
                <div className="flex items-center gap-1.5">
                  {["all", "Merit-Based", "Welfare-Based"].map((type) => (
                    <button
                      key={type}
                      onClick={() => setCentralTypeFilter(type)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        centralTypeFilter === type
                          ? "bg-red-600 text-white shadow"
                          : "bg-white/70 text-gray-700 hover:bg-red-50"
                      }`}
                    >
                      {type === "all" ? "All Types" : type}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Scheme Result Cards */}
            <div className="grid gap-5 md:grid-cols-2">
              {filteredList.map((scheme, index) => {
                const isEligible = scheme.eligibility_status === "Eligible";
                const isConditional = scheme.eligibility_status === "Conditional";
                return (
                  <motion.div
                    key={scheme.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.04, 0.3) }}
                  >
                    <Card
                      className={`h-full flex flex-col relative overflow-hidden hover:shadow-xl transition-all ${
                        isEligible
                          ? "border-green-300/80"
                          : isConditional
                          ? "border-amber-300/80"
                          : "border-gray-200/70 opacity-85"
                      }`}
                    >
                      <div
                        className={`h-1.5 w-full ${
                          isEligible
                            ? "bg-gradient-to-r from-green-500 to-emerald-400"
                            : isConditional
                            ? "bg-gradient-to-r from-amber-500 to-orange-400"
                            : "bg-gray-300"
                        }`}
                      />
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex flex-wrap gap-1.5">
                            <Badge
                              variant="outline"
                              className="text-[11px] font-bold border-orange-200 text-orange-700 bg-orange-50/70"
                            >
                              {scheme.category_type}
                            </Badge>
                            <Badge
                              variant="outline"
                              className="text-[11px] font-semibold border-gray-200 text-gray-600"
                            >
                              {scheme.scope === "central" ? "Central (NSP)" : "West Bengal"}
                            </Badge>
                          </div>

                          <Badge
                            className={`shrink-0 ${
                              isEligible
                                ? "bg-green-100 text-green-800 hover:bg-green-100"
                                : isConditional
                                ? "bg-amber-100 text-amber-800 hover:bg-amber-100"
                                : "bg-red-100 text-red-700 hover:bg-red-100"
                            }`}
                          >
                            {isEligible && <CheckCircle2 className="h-3.5 w-3.5 mr-1" />}
                            {isConditional && <AlertTriangle className="h-3.5 w-3.5 mr-1" />}
                            {!isEligible && !isConditional && <XCircle className="h-3.5 w-3.5 mr-1" />}
                            {scheme.eligibility_status}
                          </Badge>
                        </div>

                        <CardDescription className="flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                          <Building2 className="h-3.5 w-3.5 text-orange-600" />
                          {scheme.provider}
                        </CardDescription>
                        <CardTitle className="text-lg text-gray-900 leading-snug">
                          {scheme.name}
                        </CardTitle>
                      </CardHeader>

                      <CardContent className="flex-1 space-y-3 text-sm">
                        <div className="p-3 rounded-xl bg-orange-50/70 border border-orange-100 flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-orange-800 flex items-center gap-1">
                            <Banknote className="h-4 w-4" /> Benefits
                          </span>
                          <span className="font-bold text-gray-900 text-xs text-right">
                            {scheme.benefit_amount}
                          </span>
                        </div>

                        <p className="text-xs text-gray-600 leading-relaxed">
                          <strong>Criteria:</strong> {scheme.eligibility_summary}
                        </p>

                        {scheme.failReasons.length > 0 && (
                          <div className="p-2.5 rounded-xl bg-red-50/80 border border-red-100 space-y-1">
                            {scheme.failReasons.map((reason, idx) => (
                              <p key={idx} className="text-xs text-red-700 flex items-start gap-1.5">
                                <XCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                                <span>{reason}</span>
                              </p>
                            ))}
                          </div>
                        )}

                        {scheme.warnings.length > 0 && (
                          <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-100 space-y-1">
                            {scheme.warnings.map((w, idx) => (
                              <p key={idx} className="text-xs text-amber-800 flex items-start gap-1.5">
                                <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                                <span>{w}</span>
                              </p>
                            ))}
                          </div>
                        )}

                        {isEligible && scheme.passReasons.length > 0 && (
                          <div className="p-2.5 rounded-xl bg-green-50/70 border border-green-100 space-y-1">
                            {scheme.passReasons.slice(0, 3).map((r, idx) => (
                              <p key={idx} className="text-xs text-green-800 flex items-start gap-1.5">
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                                <span>{r}</span>
                              </p>
                            ))}
                          </div>
                        )}

                        <div className="text-[11px] text-gray-500">
                          <strong>Required Docs:</strong> {scheme.key_documents.join(", ")}
                        </div>
                      </CardContent>

                      <CardFooter className="pt-3 border-t border-gray-100/80 flex items-center justify-between gap-2">
                        <a
                          href={scheme.official_portal}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-semibold text-gray-600 hover:text-orange-600 flex items-center gap-1"
                        >
                          Official Portal <ExternalLink className="h-3 w-3" />
                        </a>
                        <Link href={`/apply?scope=${scheme.scope}&scheme=${scheme.id}`}>
                          <Button
                            size="sm"
                            className={`liquid-shimmer rounded-xl ${
                              isEligible || isConditional
                                ? "bg-gradient-to-r from-red-600 to-orange-500 text-white"
                                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                            }`}
                          >
                            Guided Apply <ArrowRight className="h-3.5 w-3.5 ml-1" />
                          </Button>
                        </Link>
                      </CardFooter>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
