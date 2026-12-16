"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, FileText, Gift, Clock, User, MessageSquare, ArrowRight, Building2, MapPin, Mail, ShieldCheck } from "lucide-react";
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
    { title: "Profile Completion", value: `${dbStats.profileCompletion}%`, icon: CheckCircle2, color: "text-red-500" },
    { title: "Eligible Scholarships", value: dbStats.eligibleScholarships, icon: Gift, color: "text-orange-500" },
    { title: "Active Applications", value: dbStats.activeApplications, icon: FileText, color: "text-red-600" },
    { title: "Pending Verification", value: dbStats.pendingVerification, icon: Clock, color: "text-orange-600" },
  ];

  const actions = [
    { title: "Check My Eligibility", desc: "Verify eligibility across Central (NSP) & West Bengal State schemes with AI", icon: ShieldCheck, link: "/eligibility", color: "bg-orange-100 text-orange-700" },
    { title: "Apply for Scholarships", desc: "Browse Central & West Bengal schemes with auto-filled credentials", icon: Gift, link: "/apply", color: "bg-red-100 text-red-600" },
    { title: "Application Status", desc: "Track the progress of your submitted applications", icon: FileText, link: "/status", color: "bg-amber-50 text-amber-600" },
    { title: "AI Chat Support", desc: "Get instant help from our JAGO AI Assistant", icon: MessageSquare, link: "/chat", color: "bg-rose-50 text-rose-600" },
  ];

  return (
    <div className="container mx-auto py-2 px-2 md:py-6 md:px-4">
      {/* User Header Profile */}
      <div className="liquid-glass rounded-2xl p-6 mb-8 flex flex-col md:flex-row md:items-center gap-6">
        <div className="h-20 w-20 bg-gradient-to-br from-red-500 to-orange-500 text-white rounded-full flex items-center justify-center text-3xl font-bold shadow-lg shrink-0">
          {profile?.personal?.full_name ? profile.personal.full_name.charAt(0) : <User />}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome back, {profile?.personal?.full_name || "Student"}!</h1>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            {profile?.personal?.email && (
              <span className="flex items-center gap-1"><Mail className="h-4 w-4 text-orange-600" /> {profile.personal.email}</span>
            )}
            {profile?.personal?.institution && (
              <span className="flex items-center gap-1"><Building2 className="h-4 w-4 text-orange-600" /> {profile.personal.institution}</span>
            )}
            {profile?.personal?.state && (
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-orange-600" /> {profile.personal.state}</span>
            )}
          </div>
        </div>
      </div>

      {/* Quick KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((st) => {
          const Icon = st.icon;
          return (
            <Card key={st.title} className="hover:shadow-lg transition-all">
              <CardContent className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 font-medium">{st.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{st.value}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-orange-50">
                  <Icon className={`h-6 w-6 ${st.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Registration Details Overview */}
      <h2 className="text-2xl font-bold mb-4 text-gray-900">Registration Details</h2>
      <Card className="mb-10 hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Full Name</p>
              <p className="font-semibold text-lg text-gray-900">{profile?.personal?.full_name || "N/A"}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Email Address</p>
              <p className="font-semibold text-lg text-gray-900 truncate">{profile?.personal?.email || "N/A"}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Institution Name</p>
              <p className="font-semibold text-lg text-gray-900">{profile?.personal?.institution || "N/A"}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">State</p>
              <p className="font-semibold text-lg text-gray-900">{profile?.personal?.state || "N/A"}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Card key={action.title} className="hover:border-orange-300 hover:shadow-xl transition-all cursor-pointer group">
              <Link href={action.link}>
                <CardContent className="p-6 flex items-center gap-6">
                  <div className={`p-4 rounded-2xl ${action.color} group-hover:scale-105 transition-transform`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{action.title}</h3>
                    <p className="text-gray-500 text-sm">{action.desc}</p>
                  </div>
                  <ArrowRight className="h-6 w-6 text-gray-300 group-hover:text-orange-500 transition-colors" />
                </CardContent>
              </Link>
            </Card>
          );
        })}
      </div>

      {/* Extra Dashboard Elements */}
      <div className="mt-10 max-w-3xl mx-auto">
        <Card className="liquid-glass-dark text-white border-none shadow-xl">
          <CardHeader>
            <CardTitle className="text-white text-2xl">Need Help?</CardTitle>
            <CardDescription className="text-orange-100 text-lg">Talk to our intelligent assistant</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-6 text-orange-50 text-base">
              Not sure which Central or West Bengal schemes you qualify for or what documents are missing? Use our Eligibility Checker or JAGO AI Assistant.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/eligibility" className="flex-1">
                <Button className="w-full liquid-shimmer bg-white text-orange-600 hover:bg-gray-100 font-bold py-6 text-lg rounded-xl shadow-md">
                  <ShieldCheck className="mr-2 h-5 w-5" /> Check Eligibility
                </Button>
              </Link>
              <Link href="/chat" className="flex-1">
                <Button variant="outline" className="w-full bg-white/15 border-white/40 text-white hover:bg-white/25 font-bold py-6 text-lg rounded-xl">
                  <MessageSquare className="mr-2 h-5 w-5" /> Start AI Chat
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}