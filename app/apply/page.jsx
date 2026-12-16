"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2, AlertTriangle, Building2, Banknote, Clock,
  ArrowRight, ArrowLeft, Search, ShieldCheck, ExternalLink
} from "lucide-react";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ScopeToggleBanner from "@/components/ScopeToggleBanner";
import { SCHOLARSHIPS_DATA } from "@/lib/scholarships";

export default function Apply() {
  const [scope, setScope] = useState("central");
  const [typeFilter, setTypeFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [viewState, setViewState] = useState("list");
  const [selectedSch, setSelectedSch] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [personal, setPersonal] = useState({
    full_name: "", dob: "", father_name: "", mother_name: "", institution: "",
    state: "", district: "", aadhar_no: "", apaar_id: "", family_income: "",
    caste: "", religion: "", bank_name: "", account_no: "", ifsc_code: ""
  });

  const [education, setEducation] = useState({
    currentCourse: "", currentYear: "", currentAcademicYear: "", prevPercentage: ""
  });

  const [acadDetails, setAcadDetails] = useState({
    class10: { board: "", school: "", year: "", perc: "" },
    class12: { board: "", school: "", year: "", perc: "" },
    grad: { board: "", school: "", year: "", perc: "" },
    pg: { board: "", school: "", year: "", perc: "" },
  });

  const [applicability, setApplicability] = useState({
    class10: "Applicable", class12: "Applicable", grad: "Not Applicable", pg: "Not Applicable",
    identity: "Applicable", fatherIdentity: "Applicable", idCardBonafide: "Applicable",
    prevClassMarksheet: "Applicable", feeReceipt: "Applicable", incomeCert: "Applicable",
    casteCert: "Applicable", pwdCert: "Not Applicable", rationCard: "Not Applicable"
  });
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [appliedScholarships, setAppliedScholarships] = useState([]);
  const [indianStates, setIndianStates] = useState([]);

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/sab99r/Indian-States-And-Districts/master/states-and-districts.json")
      .then((res) => res.json())
      .then((data) => {
        const states = data.states.map((s) => {
          if (s.state === "West Bengal") {
            return {
              ...s,
              districts: [
                "Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur",
                "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram",
                "Kalimpong", "Kolkata", "Malda", "Murshidabad", "Nadia",
                "North 24 Parganas", "Paschim Bardhaman", "Paschim Medinipur",
                "Purba Bardhaman", "Purba Medinipur", "Purulia", "South 24 Parganas",
                "Uttar Dinajpur"
              ].sort()
            };
          }
          return s;
        });
        setIndianStates(states);
      })
      .catch(() => {
        setIndianStates([
          { state: "West Bengal", districts: ["Paschim Bardhaman", "Kolkata", "Purulia", "Bankura"] },
          { state: "Maharashtra", districts: ["Mumbai", "Pune", "Nagpur"] },
          { state: "Delhi", districts: ["New Delhi", "North Delhi"] },
        ]);
      });

    const applied = JSON.parse(localStorage.getItem("student_applied_scholarships") || "[]");
    setAppliedScholarships(applied);

    // Check URL params for deep-linked scheme or scope from Check Eligibility page
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const paramScope = params.get("scope");
      const paramScheme = params.get("scheme");
      if (paramScope === "state" || paramScope === "central") {
        setScope(paramScope);
      }
      if (paramScheme) {
        const found = SCHOLARSHIPS_DATA.find((s) => s.id === paramScheme);
        if (found) {
          setScope(found.scope);
          setSelectedSch(found);
          setViewState("details");
        }
      }
    }
    setLoading(false);
  }, []);

  const fetchProfileForApplication = () => {
    const savedPersonal = localStorage.getItem("student_personal");
    if (savedPersonal) setPersonal(JSON.parse(savedPersonal));

    const savedApp = localStorage.getItem("student_applicability");
    let loadedApp = { ...applicability };
    if (savedApp) {
      loadedApp = JSON.parse(savedApp);
      setApplicability(loadedApp);
    }

    const savedEducation = localStorage.getItem("student_education");
    if (savedEducation) {
      const eduData = JSON.parse(savedEducation);
      setEducation({
        currentCourse: eduData.currentCourse || "",
        currentYear: eduData.currentYear || "",
        currentAcademicYear: eduData.currentAcademicYear || "",
        prevPercentage: eduData.prevPercentage || ""
      });
      if (eduData.academics) {
        const newAcad = { ...acadDetails };
        eduData.academics.forEach((ac) => {
          if (newAcad[ac.level]) {
            newAcad[ac.level] = {
              board: ac.board || "",
              school: ac.school || "",
              year: ac.year || "",
              perc: ac.perc || ""
            };
            loadedApp[ac.level] = ac.applicability || "Applicable";
          }
        });
        setAcadDetails(newAcad);
        setApplicability(loadedApp);
      }
    }
    const savedDocs = localStorage.getItem("student_documents");
    if (savedDocs) setUploadedFiles(JSON.parse(savedDocs));
  };

  const handleOpenDetails = (s) => {
    setSelectedSch(s);
    fetchProfileForApplication();
    setViewState("details");
  };

  const handleOpenApply = (s) => {
    setSelectedSch(s);
    fetchProfileForApplication();
    setViewState("apply");
  };

  const handleAppChange = (key, val) => {
    setApplicability((prev) => ({ ...prev, [key]: val }));
  };

  const handleUpload = async (e, stateKey) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert("File size exceeds the 10MB limit.");
      return;
    }

    setTimeout(() => {
      alert(`Successfully uploaded ${file.name}!`);
      setUploadedFiles((prev) => {
        const updated = { ...prev, [stateKey]: file.name };
        localStorage.setItem("student_documents", JSON.stringify(updated));
        return updated;
      });

      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const localforage = (await import("localforage")).default;
          if (stateKey === "profilePhoto") {
            await localforage.setItem("student_profile_photo_data", reader.result);
          }

          const docData = (await localforage.getItem("student_documents_data")) || {};
          docData[stateKey] = reader.result;
          await localforage.setItem("student_documents_data", docData);

          const email = personal.email;
          if (email) {
            const usersDbDocs = (await localforage.getItem("users_db_docs")) || {};
            if (!usersDbDocs[email]) usersDbDocs[email] = { docData: {} };
            if (stateKey === "profilePhoto") {
              usersDbDocs[email].photo = reader.result;
            } else {
              usersDbDocs[email].docData[stateKey] = reader.result;
            }
            await localforage.setItem("users_db_docs", usersDbDocs);
          }
        } catch (error) {
          console.warn("Storage quota exceeded or localforage error for document blobs.", error);
        }
      };
      reader.readAsDataURL(file);
    }, 300);
  };

  const submitApplication = async () => {
    setIsSubmitting(true);
    try {
      localStorage.setItem("student_personal", JSON.stringify(personal));

      const academics = ["class10", "class12", "grad", "pg"].map((level) => ({
        level,
        applicability: applicability[level],
        ...acadDetails[level]
      }));
      localStorage.setItem("student_education", JSON.stringify({ ...education, academics }));

      setTimeout(() => {
        const applied = JSON.parse(localStorage.getItem("student_applied_scholarships") || "[]");
        if (!applied.includes(selectedSch.id)) {
          applied.push(selectedSch.id);
          localStorage.setItem("student_applied_scholarships", JSON.stringify(applied));
          setAppliedScholarships(applied);
        }

        const globalApps = JSON.parse(localStorage.getItem("global_applications") || "[]");
        const appId = "APP-" + Math.floor(Math.random() * 1000000);
        const currentEmail = personal.email || "";
        const filteredApps = globalApps.filter(
          (app) =>
            !(
              app.scholarship_id === selectedSch.id &&
              (app.student_email === currentEmail || app.personal_data?.email === currentEmail)
            )
        );

        const newApp = {
          id: appId,
          scholarship_id: selectedSch.id,
          scholarship_name: selectedSch.name,
          scholarship_scope: selectedSch.scope,
          student_name: personal.full_name || "Anonymous Student",
          student_email: personal.email || "",
          submitted_at: new Date().toISOString(),
          status: "Pending Verification",
          remark: "",
          personal_data: personal,
          education_data: { ...education, academics },
          documents: uploadedFiles
        };
        filteredApps.push(newApp);
        localStorage.setItem("global_applications", JSON.stringify(filteredApps));

        setViewState("success");
      }, 1000);
    } catch (err) {
      console.error(err);
      alert("Error submitting application.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Pre-submission warning helper
  const getPreSubmissionWarnings = () => {
    const warnings = [];
    if (!personal.aadhar_no) warnings.push("Aadhaar Card Number is missing (prevents Aadhaar-bank mismatch checks).");
    if (!personal.family_income) warnings.push("Annual Family Income is not entered.");
    if (!personal.bank_name || !personal.account_no || !personal.ifsc_code) {
      warnings.push("Complete Bank Details (Bank Name, Account No, IFSC) are required for DBT.");
    }
    if (!uploadedFiles.incomeCert) warnings.push("Income Certificate has not been uploaded yet.");
    if (!uploadedFiles.identity) warnings.push("Student Identity Proof (Aadhaar/ID) is not uploaded yet.");
    return warnings;
  };

  const renderAcademicSection = (title, stateKey) => (
    <Card>
      <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label>Document &amp; Section Status</Label>
          <select
            className="w-full p-2 border rounded-md mt-1 text-sm bg-white"
            value={applicability[stateKey]}
            onChange={(e) => handleAppChange(stateKey, e.target.value)}
          >
            <option value="Applicable">Applicable</option>
            <option value="Not Applicable">Not Applicable</option>
          </select>
        </div>
        {applicability[stateKey] === "Applicable" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            <div><Label>Board/University</Label><Input value={acadDetails[stateKey].board} onChange={(e) => setAcadDetails({ ...acadDetails, [stateKey]: { ...acadDetails[stateKey], board: e.target.value } })} placeholder="E.g., CBSE / WBBSE" /></div>
            <div><Label>School/College Name</Label><Input value={acadDetails[stateKey].school} onChange={(e) => setAcadDetails({ ...acadDetails, [stateKey]: { ...acadDetails[stateKey], school: e.target.value } })} placeholder="School Name" /></div>
            <div><Label>Passing Year</Label><Input value={acadDetails[stateKey].year} onChange={(e) => setAcadDetails({ ...acadDetails, [stateKey]: { ...acadDetails[stateKey], year: e.target.value } })} placeholder="YYYY" /></div>
            <div><Label>Percentage/CGPA</Label><Input value={acadDetails[stateKey].perc} onChange={(e) => setAcadDetails({ ...acadDetails, [stateKey]: { ...acadDetails[stateKey], perc: e.target.value } })} placeholder="E.g., 85%" /></div>
          </div>
        )}
      </CardContent>
    </Card>
  );

  if (viewState === "success") {
    return (
      <div className="container mx-auto py-16 px-4 text-center">
        <div className="liquid-glass p-10 rounded-3xl max-w-xl mx-auto">
          <CheckCircle2 className="mx-auto h-20 w-20 text-green-500 mb-6" />
          <h1 className="text-3xl font-bold mb-4 text-gray-900">Application Submitted!</h1>
          <p className="text-gray-600 mb-6 text-base md:text-lg">
            Your guided application dossier for <b>{selectedSch?.name}</b> has been submitted to the institutional verification queue.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/status">
              <Button className="w-full sm:w-auto liquid-shimmer bg-gradient-to-r from-red-600 to-orange-500 text-base px-8 py-6 rounded-xl">
                Track Status
              </Button>
            </Link>
            {selectedSch?.official_portal && (
              <a href={selectedSch.official_portal} target="_blank" rel="noreferrer">
                <Button variant="outline" className="w-full sm:w-auto px-6 py-6 rounded-xl">
                  Official Portal <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (viewState === "details" && selectedSch) {
    const isApplied = appliedScholarships.includes(selectedSch.id);
    return (
      <div className="container mx-auto py-8 px-4 md:px-6 max-w-4xl">
        <Button variant="ghost" onClick={() => setViewState("list")} className="mb-6 text-gray-600 hover:text-red-600">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Scholarships
        </Button>
        <Card className="overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-600 to-orange-500"></div>
          <CardHeader className="pt-8">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
                {selectedSch.scope === "central" ? "Central Scholarship" : "West Bengal State Scheme"}
              </Badge>
              <Badge variant="outline" className="border-red-200 text-red-700">
                {selectedSch.category_type}
              </Badge>
            </div>
            <CardDescription className="flex items-center gap-2 text-red-600 font-bold uppercase tracking-wider">
              <Building2 className="h-5 w-5" /> {selectedSch.provider}
            </CardDescription>
            <CardTitle className="text-2xl md:text-3xl text-gray-900">{selectedSch.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-bold border-b pb-2 mb-3">About this Scheme</h3>
              <p className="text-gray-700 leading-relaxed">{selectedSch.description}</p>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="bg-red-50/80 p-5 rounded-2xl border border-red-100">
                <h4 className="font-bold text-red-900 mb-2">Eligibility Criteria</h4>
                <p className="text-sm text-red-800 leading-relaxed">{selectedSch.eligibility_summary}</p>
                <p className="text-xs text-red-700 mt-2">
                  Income Limit:{" "}
                  <b>
                    {selectedSch.income_limit
                      ? `Up to ₹${(selectedSch.income_limit / 100000).toFixed(2)} Lakhs/yr`
                      : "Varies / Waived"}
                  </b>
                </p>
              </div>
              <div className="bg-orange-50/80 p-5 rounded-2xl border border-orange-100">
                <h4 className="font-bold text-orange-900 mb-2">Financial Benefits</h4>
                <p className="text-orange-800 text-lg font-bold">{selectedSch.benefit_amount}</p>
                {selectedSch.application_route && (
                  <p className="text-xs text-orange-700 mt-2">
                    Official Route: <b>{selectedSch.application_route}</b>
                  </p>
                )}
              </div>
            </div>

            {selectedSch.key_documents && (
              <div className="p-4 rounded-2xl bg-white/70 border border-gray-200">
                <h4 className="font-bold text-sm text-gray-900 mb-2">Required Document Checklist</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedSch.key_documents.map((doc, i) => (
                    <Badge key={i} variant="outline" className="bg-white text-gray-700">
                      {doc}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="bg-white/60 flex flex-col sm:flex-row justify-between items-center gap-4 p-6 border-t">
            <div className="text-gray-600 text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4 text-orange-600" />
              <span>Window / Deadline: {selectedSch.deadline}</span>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              {selectedSch.official_portal && (
                <a href={selectedSch.official_portal} target="_blank" rel="noreferrer">
                  <Button variant="outline" className="rounded-xl">
                    Official Site <ExternalLink className="ml-1.5 h-4 w-4" />
                  </Button>
                </a>
              )}
              <Button
                onClick={() => !isApplied && handleOpenApply(selectedSch)}
                disabled={isApplied}
                className={`flex-1 sm:flex-none liquid-shimmer ${
                  isApplied
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-red-600 to-orange-500 hover:shadow-lg"
                } text-white px-7 py-5 rounded-xl`}
              >
                {isApplied ? (
                  "Already Applied"
                ) : (
                  <span className="flex items-center">
                    Guided Apply <ArrowRight className="ml-2 h-4 w-4" />
                  </span>
                )}
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    );
  }

  if (viewState === "apply" && selectedSch) {
    const preWarnings = getPreSubmissionWarnings();
    return (
      <div className="container mx-auto py-8 px-4 md:px-6">
        <Button variant="ghost" onClick={() => setViewState("details")} className="mb-6 text-gray-500 hover:text-red-600">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Details
        </Button>
        <div className="mb-6">
          <Badge className="mb-2 bg-orange-100 text-orange-800 hover:bg-orange-100">
            {selectedSch.scope === "central" ? "Central Scheme Guided Application" : "West Bengal Scheme Guided Application"}
          </Badge>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Application Form: {selectedSch?.name}
          </h1>
        </div>

        {/* Pre-Submission Rejection Checker */}
        {preWarnings.length > 0 && (
          <Card className="mb-6 border-amber-300 bg-amber-50/70">
            <CardContent className="p-4 flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs md:text-sm text-amber-900">
                <p className="font-bold">Pre-Submission Readiness Checker (Fix before final submission):</p>
                <ul className="list-disc pl-4 space-y-0.5">
                  {preWarnings.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="personal" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="personal">Personal Info</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="documents">My Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="personal">
            <Card>
              <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div><Label>Full Name</Label><Input value={personal.full_name} onChange={(e) => setPersonal({ ...personal, full_name: e.target.value })} placeholder="John Doe" /></div>
                  <div><Label>Email</Label><Input type="email" value={personal.email || ""} onChange={(e) => setPersonal({ ...personal, email: e.target.value })} placeholder="student@example.com" /></div>
                  <div><Label>Date of Birth</Label><Input type="date" value={personal.dob} onChange={(e) => setPersonal({ ...personal, dob: e.target.value })} /></div>
                  <div>
                    <Label>Gender</Label>
                    <select
                      className="w-full border border-gray-300 rounded-md p-2 text-sm bg-white mt-1"
                      value={personal.gender || ""}
                      onChange={(e) => setPersonal({ ...personal, gender: e.target.value })}
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div><Label>Mobile No.</Label><Input type="tel" value={personal.mobile || ""} onChange={(e) => setPersonal({ ...personal, mobile: e.target.value })} placeholder="10-digit number" /></div>
                  <div><Label>Father&apos;s Name</Label><Input value={personal.father_name} onChange={(e) => setPersonal({ ...personal, father_name: e.target.value })} placeholder="Father Name" /></div>
                  <div><Label>Mother&apos;s Name</Label><Input value={personal.mother_name} onChange={(e) => setPersonal({ ...personal, mother_name: e.target.value })} placeholder="Mother Name" /></div>
                  <div><Label>Institute Name</Label><Input value={personal.institution} onChange={(e) => setPersonal({ ...personal, institution: e.target.value })} placeholder="Current Institute" /></div>
                  <div><Label>Full Address</Label><Input value={personal.address || ""} onChange={(e) => setPersonal({ ...personal, address: e.target.value })} placeholder="Street Address" /></div>
                  <div>
                    <Label>State</Label>
                    <select
                      className="w-full border border-gray-300 rounded-md p-2 text-sm bg-white mt-1"
                      value={personal.state || ""}
                      onChange={(e) => setPersonal({ ...personal, state: e.target.value, district: "" })}
                    >
                      <option value="">Select State</option>
                      {indianStates.map((s) => <option key={s.state} value={s.state}>{s.state}</option>)}
                    </select>
                  </div>
                  <div>
                    <Label>District</Label>
                    <select
                      className="w-full border border-gray-300 rounded-md p-2 text-sm bg-white mt-1"
                      value={personal.district || ""}
                      onChange={(e) => setPersonal({ ...personal, district: e.target.value })}
                    >
                      <option value="">Select District</option>
                      {indianStates.find((s) => s.state === personal.state)?.districts?.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div><Label>Aadhaar Card No</Label><Input value={personal.aadhar_no} onChange={(e) => setPersonal({ ...personal, aadhar_no: e.target.value })} placeholder="XXXX XXXX XXXX" /></div>
                  <div><Label>APAAR ID No</Label><Input value={personal.apaar_id} onChange={(e) => setPersonal({ ...personal, apaar_id: e.target.value })} placeholder="Enter APAAR ID" /></div>
                  <div><Label>Family Income (Annual ₹)</Label><Input type="number" value={personal.family_income} onChange={(e) => setPersonal({ ...personal, family_income: e.target.value })} placeholder="₹" /></div>
                  <div><Label>Caste Category</Label><Input value={personal.caste} onChange={(e) => setPersonal({ ...personal, caste: e.target.value })} placeholder="E.g., ST, SC, OBC, General" /></div>
                  <div><Label>Religion</Label><Input value={personal.religion} onChange={(e) => setPersonal({ ...personal, religion: e.target.value })} placeholder="Religion" /></div>
                  <div><Label>Bank Name</Label><Input value={personal.bank_name || ""} onChange={(e) => setPersonal({ ...personal, bank_name: e.target.value })} placeholder="E.g., State Bank of India" /></div>
                  <div><Label>Account Number</Label><Input value={personal.account_no || ""} onChange={(e) => setPersonal({ ...personal, account_no: e.target.value })} placeholder="Account Number" /></div>
                  <div><Label>IFSC Code</Label><Input value={personal.ifsc_code || ""} onChange={(e) => setPersonal({ ...personal, ifsc_code: e.target.value })} placeholder="Bank IFSC Code" /></div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="education">
            <div className="space-y-6">
              <Card>
                <CardHeader><CardTitle>Current Academic Details</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div><Label>Current Course</Label><Input value={education.currentCourse || ""} onChange={(e) => setEducation({ ...education, currentCourse: e.target.value })} placeholder="E.g., B.Tech, B.Sc" /></div>
                    <div><Label>Current Year/Class</Label><Input value={education.currentYear || ""} onChange={(e) => setEducation({ ...education, currentYear: e.target.value })} placeholder="E.g., 2nd Year, Class 11" /></div>
                    <div><Label>Current Academic Year</Label><Input value={education.currentAcademicYear || ""} onChange={(e) => setEducation({ ...education, currentAcademicYear: e.target.value })} placeholder="E.g., 2026-2027" /></div>
                    <div><Label>Previous Class Percentage</Label><Input value={education.prevPercentage || ""} onChange={(e) => setEducation({ ...education, prevPercentage: e.target.value })} placeholder="E.g., 85%" /></div>
                  </div>
                </CardContent>
              </Card>
              {renderAcademicSection("Class 10 (Matriculation)", "class10")}
              {renderAcademicSection("Class 12 (Intermediate)", "class12")}
              {renderAcademicSection("UG / Graduation", "grad")}
              {renderAcademicSection("PG / Post Graduation", "pg")}
            </div>
          </TabsContent>

          <TabsContent value="documents">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>My Documents</CardTitle>
                  <CardDescription>Centralized Document Management System</CardDescription>
                </div>
                <Button variant="outline" className="flex items-center gap-2 border-blue-600 text-blue-700 hover:bg-blue-50" onClick={() => window.open("https://www.digilocker.gov.in/", "_blank")}>
                  <img src="/assets/digilocker.svg" alt="DigiLocker" className="w-5 h-5 object-contain" />
                  Connect to DigiLocker
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-2">
                  {[
                    { name: "Profile Photo (Passport Size)", type: "Identity", stateKey: "profilePhoto", isMandatory: true },
                    { name: "Student Identity (Aadhaar/PAN/Voter)", type: "Identity", stateKey: "identity", isMandatory: true },
                    { name: "Father's Identity (Aadhaar/PAN/Voter)", type: "Identity", stateKey: "fatherIdentity", isMandatory: true },
                    { name: "ID Card / Bonafide", type: "Identity", stateKey: "idCardBonafide", isMandatory: true },
                    { name: "Previous Class Marksheet", type: "Academic", stateKey: "prevClassMarksheet", isMandatory: true },
                    { name: "Fee Receipt", type: "Financial", stateKey: "feeReceipt", isMandatory: true },
                    { name: "Income Certificate", type: "Financial", stateKey: "incomeCert", isMandatory: true },
                    { name: "Class 10 Marksheet", type: "Academic", stateKey: "class10" },
                    { name: "Class 12 Marksheet", type: "Academic", stateKey: "class12" },
                    { name: "UG / Graduation Marksheet", type: "Academic", stateKey: "grad" },
                    { name: "PG / Post Graduation Marksheet", type: "Academic", stateKey: "pg" },
                    { name: "Caste Certificate", type: "Other", stateKey: "casteCert" },
                    { name: "PWD Certificate", type: "Other", stateKey: "pwdCert" },
                    { name: "Ration Card", type: "Other", stateKey: "rationCard" }
                  ].map((doc, idx) => {
                    const isReq = doc.isMandatory || applicability[doc.stateKey] === "Applicable";
                    return (
                      <div key={idx} className="flex justify-between items-center p-3 border rounded-lg bg-gray-50/80">
                        <div>
                          <p className="font-medium text-sm text-gray-900">{doc.name}</p>
                          <p className="text-xs text-gray-500 mb-2">{doc.type}</p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <div className="flex items-center gap-3">
                            {doc.isMandatory ? (
                              <span className="text-xs font-bold text-gray-800 bg-gray-200 px-2 py-1.5 rounded uppercase tracking-wider">Required</span>
                            ) : (
                              <select
                                className="text-xs font-medium p-1.5 border rounded bg-white text-gray-700"
                                value={isReq ? "req" : "not_req"}
                                onChange={(e) => handleAppChange(doc.stateKey, e.target.value === "req" ? "Applicable" : "Not Applicable")}
                              >
                                <option value="req">Applicable</option>
                                <option value="not_req">Not Applicable</option>
                              </select>
                            )}

                            {isReq ? (
                              <div className="relative">
                                <Input
                                  type="file"
                                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                  onChange={(e) => handleUpload(e, doc.stateKey)}
                                  required={isReq}
                                />
                                <Button variant="default" size="sm" className="pointer-events-none w-[100px]">
                                  {uploadedFiles[doc.stateKey] ? "Change File" : "Upload"}
                                </Button>
                              </div>
                            ) : (
                              <Button variant="outline" size="sm" disabled className="w-[100px] bg-gray-100 text-gray-400 border-dashed">
                                N/A
                              </Button>
                            )}
                          </div>
                          {uploadedFiles[doc.stateKey] && <span className="text-xs text-green-600 font-bold">Uploaded: {uploadedFiles[doc.stateKey]}</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="mt-8">
          <CardHeader><CardTitle>Declaration</CardTitle></CardHeader>
          <CardContent>
            <p className="text-gray-600 text-sm">
              I hereby declare that the information provided above and the documents attached are true and correct. By clicking Confirm &amp; Submit, my fields will be saved to my profile and routed for institutional pre-verification.
            </p>
          </CardContent>
          <CardFooter>
            <Button
              onClick={submitApplication}
              disabled={isSubmitting}
              className="w-full liquid-shimmer bg-gradient-to-r from-red-600 to-orange-500 hover:shadow-lg hover:shadow-red-500/30 text-white font-bold py-6 text-lg rounded-xl"
            >
              {isSubmitting ? "Submitting..." : "Confirm & Submit Application"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  const centralList = SCHOLARSHIPS_DATA.filter((s) => s.scope === "central");
  const stateList = SCHOLARSHIPS_DATA.filter((s) => s.scope === "state");

  const visibleScholarships = (scope === "central" ? centralList : stateList).filter((s) => {
    if (scope === "central" && typeFilter !== "all" && s.category_type !== typeFilter) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        s.name.toLowerCase().includes(q) ||
        s.provider.toLowerCase().includes(q) ||
        s.eligibility_summary.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="container mx-auto py-4 md:py-8 px-2 md:px-6 max-w-6xl">
      <ScopeToggleBanner
        scope={scope}
        onScopeChange={(val) => {
          setScope(val);
          setTypeFilter("all");
        }}
        centralCount={centralList.length}
        stateCount={stateList.length}
        title="Apply for Scholarships"
        subtitle="Switch between Central Level (India) and State Level (West Bengal) schemes, check eligibility, and submit with auto-filled credentials."
      />

      {/* Quick Action Bar: Search, Merit/Welfare Filter & Check Eligibility CTA */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-3.5 rounded-2xl liquid-glass mb-8">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${scope === "central" ? "Central (NSP)" : "West Bengal State"} scholarships...`}
            className="pl-10 bg-white/80 rounded-xl border-white/80"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {scope === "central" &&
            ["all", "Merit-Based", "Welfare-Based"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  typeFilter === t
                    ? "bg-red-600 text-white shadow"
                    : "bg-white/75 text-gray-700 hover:bg-orange-50"
                }`}
              >
                {t === "all" ? "All Schemes" : t}
              </button>
            ))}

          <Link href="/eligibility">
            <Button variant="outline" className="liquid-shimmer rounded-xl border-orange-300 text-orange-700 hover:bg-orange-50 font-bold text-xs">
              <ShieldCheck className="h-4 w-4 mr-1.5" /> Check My Eligibility
            </Button>
          </Link>
        </div>
      </div>

      {loading ? (
        <p className="text-center text-gray-500 text-xl py-20">Loading available schemes...</p>
      ) : visibleScholarships.length === 0 ? (
        <Card className="p-12 text-center text-gray-500">
          No scholarships matched your search filter. Clear the search box to see all schemes.
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
          {visibleScholarships.map((s, idx) => {
            const isApplied = appliedScholarships.includes(s.id);
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(idx * 0.03, 0.25) }}
              >
                <Card className="h-full hover:shadow-2xl transition-all group overflow-hidden relative flex flex-col">
                  <div
                    className={`absolute top-0 left-0 w-2 h-full ${
                      s.scope === "central"
                        ? "bg-gradient-to-b from-red-600 to-orange-500"
                        : "bg-gradient-to-b from-orange-500 to-amber-400"
                    }`}
                  />
                  <CardHeader className="pl-7 pt-6 pb-3">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <CardDescription className="flex items-center gap-1.5 text-red-600 font-semibold tracking-wide uppercase text-xs">
                        <Building2 className="h-3.5 w-3.5 shrink-0" /> {s.provider}
                      </CardDescription>
                      <Badge
                        variant="outline"
                        className="text-[11px] font-bold border-orange-200 bg-orange-50/70 text-orange-800 shrink-0"
                      >
                        {s.category_type}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl text-gray-900 leading-snug group-hover:text-red-700 transition-colors">
                      {s.name}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="pl-7 pb-5 flex-1 space-y-4">
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {s.eligibility_summary}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-red-50/80 p-3 rounded-xl border border-red-100">
                        <p className="text-[11px] text-red-800 flex items-center gap-1 font-medium mb-1">
                          <Banknote className="h-3 w-3" /> Benefit
                        </p>
                        <p className="font-bold text-gray-900 text-xs">{s.benefit_amount}</p>
                      </div>
                      <div className="bg-orange-50/80 p-3 rounded-xl border border-orange-100">
                        <p className="text-[11px] text-orange-800 flex items-center gap-1 font-medium mb-1">
                          <CheckCircle2 className="h-3 w-3" /> Income Cap
                        </p>
                        <p className="font-bold text-gray-900 text-xs">
                          {s.income_limit ? `Up to ₹${(s.income_limit / 100000).toFixed(2)}L` : "Varies / Waived"}
                        </p>
                      </div>
                    </div>
                    {s.application_route && (
                      <p className="text-xs text-gray-500">
                        <strong>Official Route:</strong> {s.application_route}
                      </p>
                    )}
                  </CardContent>

                  <CardFooter className="pl-7 bg-white/60 py-4 border-t border-white/60 flex justify-between items-center gap-3">
                    <Button
                      variant="outline"
                      onClick={() => handleOpenDetails(s)}
                      className="flex-1 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 font-bold py-5 rounded-xl transition-all"
                    >
                      View Details
                    </Button>
                    <Button
                      onClick={() => !isApplied && handleOpenApply(s)}
                      disabled={isApplied}
                      className={`flex-1 liquid-shimmer ${
                        isApplied
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-gradient-to-r from-red-600 to-orange-500 hover:shadow-red-500/30"
                      } text-white rounded-xl shadow-lg font-bold py-5 transition-all`}
                    >
                      {isApplied ? (
                        "Already Applied"
                      ) : (
                        <span className="flex items-center">
                          Apply <ArrowRight className="ml-2 h-4 w-4" />
                        </span>
                      )}
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}