"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { evaluateEligibility, normalizeCategory } from "@/lib/scholarships";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [dbStats, setDbStats] = useState({
    profileCompletion: 20,
    eligibleScholarships: 0,
    activeApplications: 0,
    pendingVerification: 0
  });

  useEffect(() => {
    try {
      const personal = JSON.parse(localStorage.getItem("student_personal") || "{}");
      const education = JSON.parse(localStorage.getItem("student_education") || "{}");
      const applied = JSON.parse(localStorage.getItem("student_applied_scholarships") || "[]");
      const globalApps = JSON.parse(localStorage.getItem("global_applications") || "[]");
      const currentEmail = personal.email || "";

      const myApps = globalApps.filter(
        (app) =>
          (app.personal_data?.email && app.personal_data.email === currentEmail) ||
          app.student_email === currentEmail
      );

      setProfile({ personal, education });

      const filledFields = ["full_name", "dob", "aadhar_no", "institution", "state", "family_income", "caste", "bank_name", "account_no"].filter(
        (k) => Boolean(personal[k])
      ).length;
      const pctComplete = Math.min(100, Math.round((filledFields / 9) * 100));

      const evalRes = evaluateEligibility({
        state: personal.state || "West Bengal",
        category: normalizeCategory(personal.caste || "ST"),
        family_income: Number(personal.family_income) || 150000,
        education_level: "UG_PRO",
        percentage: parseFloat(String(education.prevPercentage || "70").replace(/[^0-9.]/g, "")) || 70,
        gender: personal.gender || "Male",
        other_scholarship: "none",
      });
      const totalEligible =
        evalRes.central.filter((s) => s.eligibility_status === "Eligible").length +
        evalRes.state.filter((s) => s.eligibility_status === "Eligible").length;

      setDbStats({
        profileCompletion: pctComplete || 20,
        eligibleScholarships: totalEligible,
        activeApplications: myApps.length || applied.length,
        pendingVerification: myApps.filter((a) => a.status === "Pending Verification").length,
      });
    } catch (e) {
      console.error(e);
    }
  }, []);

  const stats = [
    { title: "Profile Completion", value: `${dbStats.profileCompletion}%` },
    { title: "Eligible Scholarships", value: dbStats.eligibleScholarships },
    { title: "Active Applications", value: dbStats.activeApplications },
    { title: "Pending Verification", value: dbStats.pendingVerification },
  ];

  const actions = [
    { title: "Check My Eligibility", desc: "Verify eligibility across Central (NSP) & West Bengal State schemes", link: "/eligibility" },
    { title: "Apply for Scholarships", desc: "Browse Central & West Bengal schemes with auto-filled details", link: "/apply" },
    { title: "Application Status", desc: "Track the progress of your submitted applications", link: "/status" },
    { title: "JAGO AI Chat Support", desc: "Get instant scholarship help in English, Hindi, or Bengali", link: "/chat" },
  ];

  return (
    <div className="container mx-auto py-2 px-2 md:py-6 md:px-4">
      {/* User Header Profile */}
      <div className="liquid-glass rounded-2xl p-6 mb-8 flex flex-col md:flex-row md:items-center gap-6">
        <div className="h-16 w-16 bg-gradient-to-br from-red-500 to-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg shrink-0">
          {profile?.personal?.full_name ? profile.personal.full_name.charAt(0) : <User />}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome back, {profile?.personal?.full_name || "Student"}!</h1>
          <div className="flex flex-wrap gap-3 text-sm text-gray-600">
            {profile?.personal?.email && <span>{profile.personal.email}</span>}
            {profile?.personal?.institution && <span>• {profile.personal.institution}</span>}
            {profile?.personal?.state && <span>• {profile.personal.state}</span>}
          </div>
        </div>
      </div>

      {/* Quick KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((st) => (
          <Card key={st.title} className="hover:shadow-lg transition-all">
            <CardContent className="p-5">
              <p className="text-xs text-gray-500 font-medium">{st.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{st.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Registration Details Overview */}
      <h2 className="text-xl font-bold mb-4 text-gray-900">Registration Details</h2>
      <Card className="mb-10 hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-gray-500 mb-1">Full Name</p>
              <p className="font-semibold text-base text-gray-900">{profile?.personal?.full_name || "N/A"}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Email Address</p>
              <p className="font-semibold text-base text-gray-900 truncate">{profile?.personal?.email || "N/A"}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Institution Name</p>
              <p className="font-semibold text-base text-gray-900">{profile?.personal?.institution || "N/A"}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">State</p>
              <p className="font-semibold text-base text-gray-900">{profile?.personal?.state || "N/A"}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {actions.map((action) => (
          <Card key={action.title} className="hover:border-orange-300 hover:shadow-xl transition-all cursor-pointer group">
            <Link href={action.link}>
              <CardContent className="p-6 flex items-center justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{action.desc}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-orange-600 transition-colors shrink-0" />
              </CardContent>
            </Link>
          </Card>
        ))}
      </div>

      {/* Assistant Callout */}
      <div className="mt-10 max-w-3xl mx-auto">
        <Card className="liquid-glass-dark text-white border-none shadow-xl">
          <CardHeader>
            <CardTitle className="text-white text-2xl">Need Help?</CardTitle>
            <CardDescription className="text-orange-100 text-base">
              Check your scheme eligibility or talk to JAGO Assistant
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-6 text-orange-50 text-sm md:text-base">
              Not sure which Central or West Bengal schemes you qualify for or what documents are missing? Use our Eligibility Checker or JAGO AI Assistant.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/eligibility" className="flex-1">
                <Button className="w-full liquid-shimmer bg-white text-orange-600 hover:bg-gray-100 font-bold py-5 text-base rounded-xl shadow-md">
                  Check Eligibility
                </Button>
              </Link>
              <Link href="/chat" className="flex-1">
                <Button variant="outline" className="w-full bg-white/15 border-white/40 text-white hover:bg-white/25 font-bold py-5 text-base rounded-xl">
                  Open JAGO Chat
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}