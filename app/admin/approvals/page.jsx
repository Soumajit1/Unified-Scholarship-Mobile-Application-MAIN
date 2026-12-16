"use client";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckSquare, AlertCircle, CheckCircle, FileText, X, Eye } from "lucide-react";
import ApplicationDetailsView from "@/components/ApplicationDetailsView";
import DocumentViewerModal from "@/components/DocumentViewerModal";

export default function AdminApprovalsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState(null);
  const [approvalStatus, setApprovalStatus] = useState("Approved & Disbursed");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [viewingDoc, setViewingDoc] = useState(null);

  useEffect(() => {
    fetchQueue();
  }, []);

  const fetchQueue = () => {
    try {
      const globalApps = JSON.parse(localStorage.getItem("global_applications") || "[]");
      setApplications(globalApps);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFinalDecision = () => {
    if (!selectedApp) return;
    setIsSubmitting(true);
    setTimeout(() => {
      try {
        const globalApps = JSON.parse(localStorage.getItem("global_applications") || "[]");
        const updatedApps = globalApps.map((app) => {
          if (app.id === selectedApp.id) {
            return {
              ...app,
              status: approvalStatus,
              approved_at: new Date().toISOString(),
            };
          }
          return app;
        });
        localStorage.setItem("global_applications", JSON.stringify(updatedApps));
        setSelectedApp(null);
        fetchQueue();
      } catch (err) {
        console.error("Failed to approve", err);
      } finally {
        setIsSubmitting(false);
      }
    }, 500);
  };

  if (loading) return <div className="p-10 text-center animate-pulse">Loading queue...</div>;

  const verifiedApps = applications.filter((a) => a.status === "Verified");
  const otherApps = applications
    .filter((a) => a.status !== "Verified" && a.status !== "Pending Verification")
    .sort((a, b) => new Date(b.approved_at || b.verified_at || b.submitted_at) - new Date(a.approved_at || a.verified_at || a.submitted_at));

  return (
    <div className="space-y-8 animate-in fade-in duration-500 bg-white/85 backdrop-blur-xl p-6 rounded-2xl shadow-sm border">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-3 bg-indigo-100 text-indigo-700 rounded-xl">
          <CheckSquare className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Final Approval Queue</h1>
          <p className="text-slate-500 text-sm">
            Review applications verified by officers and inspect all approved/processed student records.
          </p>
        </div>
      </div>

      {/* Pending Final Approval */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2 border-b pb-2">
          <AlertCircle className="w-5 h-5 text-amber-500" />
          Awaiting Admin Approval ({verifiedApps.length})
        </h2>

        {verifiedApps.length === 0 ? (
          <Card className="bg-slate-50 border-dashed border-2 shadow-none">
            <CardContent className="p-10 text-center text-slate-500 flex flex-col items-center">
              <CheckCircle className="w-10 h-10 text-slate-300 mb-3" />
              <p className="font-medium text-slate-600">No applications waiting for final approval.</p>
              <p className="text-sm">Approved and processed students remain listed below.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {verifiedApps.map((app) => (
              <Card key={app.id} className="border-l-4 border-l-amber-500 shadow-sm hover:shadow-md transition-all">
                <CardContent className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-lg">{app.student_name}</span>
                      <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">{app.status}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <FileText className="w-4 h-4" />
                      {app.id} &bull; {app.scholarship_name}
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      setApprovalStatus("Approved & Disbursed");
                      setSelectedApp(app);
                    }}
                    className="bg-slate-900 hover:bg-slate-800"
                  >
                    Grant Final Approval
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* All Processed / Approved Student Records (Persistent) */}
      <div className="space-y-4 pt-6">
        <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2 border-b pb-2">
          All Approved &amp; Processed Student Records ({otherApps.length})
        </h2>

        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3">App ID</th>
                    <th className="px-6 py-3">Student</th>
                    <th className="px-6 py-3">Scholarship</th>
                    <th className="px-6 py-3">Current Status</th>
                    <th className="px-6 py-3 text-right">Details &amp; Docs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {otherApps.map((app) => (
                    <tr key={app.id} className="hover:bg-slate-50/50">
                      <td className="px-6 py-3 font-medium text-slate-900">{app.id}</td>
                      <td className="px-6 py-3">
                        <div className="font-medium text-slate-900">{app.student_name}</div>
                        <div className="text-xs text-slate-500">{app.student_email || app.personal_data?.email}</div>
                      </td>
                      <td className="px-6 py-3 text-slate-600">{app.scholarship_name}</td>
                      <td className="px-6 py-3">
                        <Badge
                          variant="secondary"
                          className={
                            app.status === "Approved & Disbursed"
                              ? "bg-green-100 text-green-800"
                              : app.status === "Rejected"
                              ? "bg-red-100 text-red-800"
                              : app.status.includes("Flagged")
                              ? "bg-orange-100 text-orange-800"
                              : "bg-slate-100 text-slate-800"
                          }
                        >
                          {app.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-3 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedApp(app)}
                          className="text-xs border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                        >
                          <Eye className="w-3.5 h-3.5 mr-1" /> View Details
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {otherApps.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-6 text-center text-slate-500">
                        No approved or processed records found yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Modal: Full Details + Decision (for Verified) or Read-Only Inspection (for Processed) */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-5 border-b">
              <div>
                <h2 className="text-xl font-bold">
                  {selectedApp.status === "Verified" ? "Final Approval Action" : "Student Record & Dossier"}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  <strong>{selectedApp.student_name}</strong> • {selectedApp.scholarship_name} ({selectedApp.status})
                </p>
              </div>
              <button onClick={() => setSelectedApp(null)} className="text-gray-400 hover:text-gray-600">
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <ApplicationDetailsView app={selectedApp} onViewDoc={setViewingDoc} />

              {selectedApp.status === "Verified" && (
                <div className="space-y-2 border-t pt-4">
                  <label className="text-sm font-bold text-indigo-700">System Admin Decision</label>
                  <select
                    className="w-full border border-indigo-300 rounded-md p-3 text-sm bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    value={approvalStatus}
                    onChange={(e) => setApprovalStatus(e.target.value)}
                  >
                    <option value="Approved & Disbursed" className="text-green-700 font-medium">
                      Final Approve &amp; Disburse
                    </option>
                    <option value="Rejected" className="text-red-600 font-medium">
                      Reject
                    </option>
                  </select>
                </div>
              )}
            </div>

            <div className="p-5 border-t bg-gray-50 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setSelectedApp(null)}>
                {selectedApp.status === "Verified" ? "Cancel" : "Close"}
              </Button>
              {selectedApp.status === "Verified" && (
                <Button
                  onClick={handleFinalDecision}
                  disabled={isSubmitting}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white"
                >
                  {isSubmitting ? "Processing..." : "Submit Decision"}
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Reliable PDF & Image Viewer Modal */}
      {viewingDoc && selectedApp && (
        <DocumentViewerModal
          docKey={viewingDoc.key}
          filename={viewingDoc.filename}
          studentEmail={selectedApp.student_email || selectedApp.personal_data?.email}
          onClose={() => setViewingDoc(null)}
        />
      )}
    </div>
  );
}
