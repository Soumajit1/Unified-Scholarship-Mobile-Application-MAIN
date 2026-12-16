"use client";
import React from "react";
import { Eye, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ApplicationDetailsView({ app, onViewDoc }) {
  if (!app) return null;
  const p = app.personal_data || {};
  const edu = app.education_data || {};
  const docs = app.documents || {};

  const applicableAcademics = (edu.academics || []).filter(
    (a) => a.applicability === "Applicable" || Boolean(a.board || a.school || a.year || a.perc)
  );

  return (
    <div className="space-y-6">
      {/* Personal & Bank Details */}
      <section>
        <h3 className="text-base font-semibold border-b pb-2 mb-3 text-gray-800">
          Personal &amp; Bank Details
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div><span className="text-gray-500 block text-xs">Full Name</span><span className="font-medium">{p.full_name || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Email</span><span className="font-medium break-all">{p.email || app.student_email || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Date of Birth</span><span className="font-medium">{p.dob || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Gender</span><span className="font-medium">{p.gender || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Mobile No.</span><span className="font-medium">{p.mobile || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Father&apos;s Name</span><span className="font-medium">{p.father_name || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Mother&apos;s Name</span><span className="font-medium">{p.mother_name || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Institute Name</span><span className="font-medium">{p.institution || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Full Address</span><span className="font-medium">{p.address || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">State / District</span><span className="font-medium">{[p.district, p.state].filter(Boolean).join(", ") || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Aadhaar Card No.</span><span className="font-medium">{p.aadhar_no || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">APAAR ID</span><span className="font-medium">{p.apaar_id || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Category (Caste)</span><span className="font-medium">{p.caste || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Religion</span><span className="font-medium">{p.religion || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Annual Family Income</span><span className="font-medium">{p.family_income ? `₹${p.family_income}` : "N/A"}</span></div>
        </div>

        <div className="mt-4 pt-3 border-t grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div><span className="text-gray-500 block text-xs">Bank Name</span><span className="font-medium">{p.bank_name || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Account No.</span><span className="font-medium">{p.account_no || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">IFSC Code</span><span className="font-medium">{p.ifsc_code || "N/A"}</span></div>
        </div>
      </section>

      {/* Educational Details */}
      <section>
        <h3 className="text-base font-semibold border-b pb-2 mb-3 text-gray-800">
          Educational Details
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 p-3 rounded-lg bg-gray-50 border text-sm">
          <div><span className="text-gray-500 block text-xs">Current Course</span><span className="font-medium">{edu.currentCourse || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Year / Class</span><span className="font-medium">{edu.currentYear || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Academic Year</span><span className="font-medium">{edu.currentAcademicYear || "N/A"}</span></div>
          <div><span className="text-gray-500 block text-xs">Prev. Percentage</span><span className="font-medium">{edu.prevPercentage ? `${String(edu.prevPercentage).replace(/%$/, "")}%` : "N/A"}</span></div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-3 py-2 font-medium">Level</th>
                <th className="px-3 py-2 font-medium">Board / University</th>
                <th className="px-3 py-2 font-medium">School / College</th>
                <th className="px-3 py-2 font-medium">Passing Year</th>
                <th className="px-3 py-2 font-medium">Percentage</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {applicableAcademics.map((acad) => (
                <tr key={acad.level}>
                  <td className="px-3 py-2 font-semibold uppercase">{acad.level}</td>
                  <td className="px-3 py-2">{acad.board || "-"}</td>
                  <td className="px-3 py-2">{acad.school || "-"}</td>
                  <td className="px-3 py-2">{acad.year || "-"}</td>
                  <td className="px-3 py-2">{acad.perc ? `${String(acad.perc).replace(/%$/, "")}%` : "-"}</td>
                </tr>
              ))}
              {applicableAcademics.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-3 py-4 text-center text-gray-500">
                    No prior board/university details provided.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Uploaded Documents */}
      <section>
        <h3 className="text-base font-semibold border-b pb-2 mb-3 text-gray-800 flex items-center gap-2">
          <FileText className="w-4 h-4 text-orange-600" /> Uploaded Documents
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {Object.keys(docs).length > 0 ? (
            Object.entries(docs).map(([key, filename]) => (
              <div key={key} className="flex justify-between items-center p-2.5 bg-gray-50 border rounded-lg text-sm gap-2">
                <span className="font-medium capitalize truncate">
                  {key.replace(/([A-Z])/g, " $1").replace(/_/g, " ").trim()}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800 truncate max-w-[110px]" title={filename}>
                    {filename}
                  </Badge>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-7 px-2.5 text-xs"
                    onClick={() => onViewDoc({ key, filename })}
                  >
                    <Eye className="w-3 h-3 mr-1" /> View
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-sm">No documents uploaded.</p>
          )}
        </div>
      </section>
    </div>
  );
}
