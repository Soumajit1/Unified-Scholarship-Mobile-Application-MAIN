"use client";
import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, X } from "lucide-react";
import ApplicationDetailsView from "@/components/ApplicationDetailsView";
import DocumentViewerModal from "@/components/DocumentViewerModal";

export default function OfficerDashboard() {
  const [allApps, setAllApps] = useState([]);
  const [filterTab, setFilterTab] = useState("pending");
  const [selectedApp, setSelectedApp] = useState(null);
  const [viewingDocument, setViewingDocument] = useState(null);
  const [remark, setRemark] = useState("");
  const [status, setStatus] = useState("Verified");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = () => {
    const globalApps = JSON.parse(localStorage.getItem("global_applications") || "[]");
    setAllApps(globalApps);
    setLoading(false);
  };

  const handleReview = (app) => {
    setSelectedApp(app);
    setStatus(app.status === "Pending Verification" ? "Verified" : app.status);
    setRemark(app.remark || "");
  };

  const handleSubmitVerification = (e) => {
    e.preventDefault();
    if (!selectedApp) return;

    const globalApps = JSON.parse(localStorage.getItem("global_applications") || "[]");
    const appIndex = globalApps.findIndex((a) => a.id === selectedApp.id);

    if (appIndex > -1) {
      globalApps[appIndex].status = status;
      globalApps[appIndex].remark = remark;
      globalApps[appIndex].verified_at = new Date().toISOString();
      globalApps[appIndex].verified_by = localStorage.getItem("user")
        ? JSON.parse(localStorage.getItem("user")).email || "Verifying Officer"
        : "Verifying Officer";
      localStorage.setItem("global_applications", JSON.stringify(globalApps));
    }

    alert(`Application ${status} successfully!`);
    setSelectedApp(null);
    fetchApplications();
  };

  const pendingApps = allApps.filter((app) => app.status === "Pending Verification");
  const processedApps = allApps.filter((app) => app.status !== "Pending Verification");
  const visibleApps = filterTab === "pending" ? pendingApps : allApps;

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
            Verify Applications
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            Review documents and approve student scholarship applications.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterTab("pending")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filterTab === "pending"
                ? "bg-orange-600 text-white shadow"
                : "bg-white text-gray-700 border hover:bg-orange-50"
            }`}
          >
            Pending ({pendingApps.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterTab("all")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filterTab === "all"
                ? "bg-slate-900 text-white shadow"
                : "bg-white text-gray-700 border hover:bg-gray-50"
            }`}
          >
            All Students ({allApps.length})
          </button>
        </div>
      </div>

      <Card className="shadow-md">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-4 font-semibold text-gray-600">Application ID</th>
                  <th className="px-6 py-4 font-semibold text-gray-600">Student Name</th>
                  <th className="px-6 py-4 font-semibold text-gray-600">Scholarship Name</th>
                  <th className="px-6 py-4 font-semibold text-gray-600">Submitted On</th>
                  <th className="px-6 py-4 font-semibold text-gray-600">Status</th>
                  <th className="px-6 py-4 font-semibold text-gray-600 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {visibleApps.map((app) => (
                  <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{app.id}</td>
                    <td className="px-6 py-4">{app.student_name}</td>
                    <td className="px-6 py-4">{app.scholarship_name}</td>
                    <td className="px-6 py-4">{new Date(app.submitted_at).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <Badge
                        variant="outline"
                        className={`
                          ${app.status === "Verified" || app.status === "Approved & Disbursed" ? "bg-green-100 text-green-800 border-green-200" : ""}
                          ${app.status === "Rejected" ? "bg-red-100 text-red-800 border-red-200" : ""}
                          ${app.status.includes("Flagged") ? "bg-orange-100 text-orange-800 border-orange-200" : ""}
                          ${app.status === "Pending Verification" ? "bg-blue-100 text-blue-800 border-blue-200" : ""}
                        `}
                      >
                        {app.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReview(app)}
                        className="border-orange-500 text-orange-600 hover:bg-orange-50 hover:text-orange-700"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        {app.status === "Pending Verification" ? "Review" : "View Details"}
                      </Button>
                    </td>
                  </tr>
                ))}
                {visibleApps.length === 0 && !loading && (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-gray-500">
                      {filterTab === "pending"
                        ? `No applications pending verification. (${processedApps.length} reviewed record(s) stored in All Students / History)`
                        : "No applications found yet."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Review / Inspection Modal */}
      {selectedApp !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden relative">
            <div className="px-6 py-4 border-b bg-gray-50 flex justify-between items-start">
              <div>
                <h2 className="text-xl font-bold">Application Dossier: {selectedApp.id}</h2>
                <p className="text-gray-600 mt-1 text-sm">{selectedApp.scholarship_name}</p>
              </div>
              <button onClick={() => setSelectedApp(null)} className="text-gray-400 hover:text-gray-600">
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
              <ApplicationDetailsView app={selectedApp} onViewDoc={setViewingDocument} />

              {selectedApp.status === "Pending Verification" ? (
                <section className="bg-gray-50 p-5 rounded-lg border">
                  <h3 className="text-lg font-bold mb-4">Verification Decision</h3>
                  <form onSubmit={handleSubmitVerification} className="space-y-4">
                    <div className="grid gap-2">
                      <label className="text-sm font-medium">
                        Update Status <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-md p-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="Verified" className="text-green-700 font-medium">Verified (Approve)</option>
                        <option value="Flagged" className="text-orange-600 font-medium">Flagged</option>
                        <option value="Rejected" className="text-red-600 font-medium">Rejected</option>
                      </select>
                    </div>
                    <div className="grid gap-2">
                      <label className="text-sm font-medium">
                        Remarks / Comments <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        placeholder="Provide specific feedback or reasons..."
                        value={remark}
                        onChange={(e) => setRemark(e.target.value)}
                        className="w-full border border-gray-300 rounded-md p-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                        rows={3}
                        required
                      />
                    </div>
                    <div className="flex justify-end gap-3 pt-2">
                      <Button type="button" variant="outline" onClick={() => setSelectedApp(null)}>
                        Cancel
                      </Button>
                      <Button type="submit" className="bg-orange-600 hover:bg-orange-700">
                        Submit Verification
                      </Button>
                    </div>
                  </form>
                </section>
              ) : (
                <section className="bg-gray-50 p-4 rounded-lg border text-sm space-y-1">
                  <p><strong>Current Decision:</strong> {selectedApp.status}</p>
                  <p><strong>Officer Remarks:</strong> {selectedApp.remark || "—"}</p>
                  <div className="pt-2 flex justify-end">
                    <Button type="button" variant="outline" onClick={() => setSelectedApp(null)}>
                      Close
                    </Button>
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Reliable PDF & Image Viewer Modal */}
      {viewingDocument && selectedApp && (
        <DocumentViewerModal
          docKey={viewingDocument.key}
          filename={viewingDocument.filename}
          studentEmail={selectedApp.student_email || selectedApp.personal_data?.email}
          onClose={() => setViewingDocument(null)}
        />
      )}
    </div>
  );
}
