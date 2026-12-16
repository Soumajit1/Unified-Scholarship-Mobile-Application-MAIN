"use client";
import React, { useEffect, useState } from "react";
import { X, FileText, Download, ExternalLink } from "lucide-react";
import { getStudentDocumentBlob, dataUrlToBlobUrl } from "@/lib/docStorage";

export default function DocumentViewerModal({ docKey, filename, studentEmail, onClose }) {
  const [dataUrl, setDataUrl] = useState(null);
  const [blobUrl, setBlobUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let generatedBlobUrl = null;
    let active = true;

    const load = async () => {
      setLoading(true);
      const rawUrl = await getStudentDocumentBlob({
        docKey,
        studentEmail,
        fileName: filename,
      });

      if (!active) return;
      setDataUrl(rawUrl);

      if (rawUrl) {
        const bUrl = dataUrlToBlobUrl(rawUrl);
        if (bUrl) {
          generatedBlobUrl = bUrl;
          setBlobUrl(bUrl);
        }
      }
      setLoading(false);
    };

    load();
    return () => {
      active = false;
      if (generatedBlobUrl) URL.revokeObjectURL(generatedBlobUrl);
    };
  }, [docKey, filename, studentEmail]);

  const isPdf =
    (dataUrl && dataUrl.startsWith("data:application/pdf")) ||
    String(filename || "").toLowerCase().endsWith(".pdf");

  const isImage = dataUrl && dataUrl.startsWith("data:image/");
  const downloadHref = blobUrl || dataUrl || "#";

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 md:p-6">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl h-[88vh] flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b bg-gray-50 flex flex-wrap justify-between items-center gap-2">
          <div className="min-w-0">
            <h3 className="font-bold text-gray-900 truncate">Document Viewer</h3>
            <p className="text-xs text-gray-500 truncate">{filename || docKey}</p>
          </div>
          <div className="flex items-center gap-2">
            {dataUrl && (
              <>
                <a
                  href={downloadHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-50 text-orange-700 hover:bg-orange-100 text-xs font-semibold border border-orange-200"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Open
                </a>
                <a
                  href={downloadHref}
                  download={filename || `${docKey}${isPdf ? ".pdf" : ""}`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-semibold border border-blue-200"
                >
                  <Download className="h-3.5 w-3.5" /> Download
                </a>
              </>
            )}
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-900 bg-white rounded-full p-1.5 shadow-sm border"
              aria-label="Close document viewer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-gray-100 flex items-center justify-center p-3 overflow-auto">
          {loading ? (
            <p className="text-sm text-gray-500 animate-pulse">Loading document preview...</p>
          ) : !dataUrl ? (
            <div className="text-center bg-white p-10 rounded-xl shadow-sm border border-dashed border-gray-300 max-w-md">
              <FileText className="w-14 h-14 text-gray-300 mx-auto mb-3" />
              <h4 className="text-base font-semibold text-gray-700">Preview Not Available</h4>
              <p className="text-gray-500 text-sm mt-2">
                Document file data for <strong>{filename || docKey}</strong> was not found in browser storage. Ask the student to re-upload this file if needed.
              </p>
            </div>
          ) : isImage ? (
            <img
              src={dataUrl}
              alt={filename || docKey}
              className="max-w-full max-h-full object-contain rounded shadow-lg"
            />
          ) : isPdf && blobUrl ? (
            <object
              data={blobUrl}
              type="application/pdf"
              className="w-full h-full rounded shadow-lg bg-white"
            >
              <iframe
                src={blobUrl}
                title={filename || docKey}
                className="w-full h-full border-0 bg-white"
              />
            </object>
          ) : (
            <div className="text-center bg-white p-10 rounded-xl shadow-sm max-w-md">
              <FileText className="w-14 h-14 text-blue-500 mx-auto mb-3" />
              <h4 className="text-base font-semibold text-gray-800">Document Ready</h4>
              <p className="text-gray-500 text-sm mt-1 mb-4">{filename || docKey}</p>
              <a
                href={downloadHref}
                download={filename || docKey}
                className="inline-flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm font-semibold"
              >
                <Download className="h-4 w-4" /> Download File
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
