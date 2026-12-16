// Shared client-side persistence helpers for multi-user isolation and PDF/Image document blobs

export function normalizeEmail(email) {
  return String(email || "").toLowerCase().trim();
}

export function getActiveStudentEmail(personalObj = {}) {
  try {
    if (personalObj?.email) return normalizeEmail(personalObj.email);
    const savedPersonal = JSON.parse(localStorage.getItem("student_personal") || "{}");
    if (savedPersonal?.email) return normalizeEmail(savedPersonal.email);
    const savedUser = JSON.parse(localStorage.getItem("user") || "{}");
    if (savedUser?.email) return normalizeEmail(savedUser.email);
  } catch {
    // ignore
  }
  return "";
}

export function normalizePdfDataUrl(dataUrl, fileName = "") {
  if (!dataUrl || typeof dataUrl !== "string") return dataUrl;
  const isPdfName = String(fileName).toLowerCase().endsWith(".pdf");
  if (
    isPdfName &&
    (dataUrl.startsWith("data:application/octet-stream") || dataUrl.startsWith("data:;base64,"))
  ) {
    return dataUrl.replace(/^data:[^;]*;base64,/, "data:application/pdf;base64,");
  }
  return dataUrl;
}

export function dataUrlToBlobUrl(dataUrl) {
  try {
    if (!dataUrl || typeof dataUrl !== "string" || !dataUrl.startsWith("data:")) return null;
    const [header, base64] = dataUrl.split(",");
    if (!base64) return null;
    const mimeMatch = header.match(/data:([^;]+)/);
    const mimeType = mimeMatch ? mimeMatch[1] : "application/pdf";
    const binary = atob(base64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: mimeType });
    return URL.createObjectURL(blob);
  } catch (err) {
    console.error("Failed to convert data URL to Blob URL:", err);
    return null;
  }
}

export function findKeyCaseInsensitive(obj, targetKey) {
  if (!obj || !targetKey) return null;
  if (obj[targetKey] !== undefined) return targetKey;
  const lower = normalizeEmail(targetKey);
  return Object.keys(obj).find((k) => normalizeEmail(k) === lower) || null;
}

export async function saveStudentDocumentBlob({ docKey, dataUrl, fileName, email }) {
  const localforage = (await import("localforage")).default;
  const cleanUrl = normalizePdfDataUrl(dataUrl, fileName);

  if (docKey === "profilePhoto") {
    await localforage.setItem("student_profile_photo_data", cleanUrl);
  }
  const activeDocs = (await localforage.getItem("student_documents_data")) || {};
  activeDocs[docKey] = cleanUrl;
  await localforage.setItem("student_documents_data", activeDocs);

  const normEmail = normalizeEmail(email);
  if (normEmail) {
    const usersDbDocs = (await localforage.getItem("users_db_docs")) || {};
    const existingKey = findKeyCaseInsensitive(usersDbDocs, normEmail) || normEmail;
    const currentEntry = usersDbDocs[existingKey] || { docData: {} };
    if (!currentEntry.docData) currentEntry.docData = {};
    if (docKey === "profilePhoto") {
      currentEntry.photo = cleanUrl;
    }
    currentEntry.docData[docKey] = cleanUrl;
    usersDbDocs[normEmail] = currentEntry;
    if (existingKey !== normEmail) delete usersDbDocs[existingKey];
    await localforage.setItem("users_db_docs", usersDbDocs);
  }
}

export async function syncAllActiveStudentDocsToArchive(email) {
  const normEmail = normalizeEmail(email);
  if (!normEmail) return;
  try {
    const localforage = (await import("localforage")).default;
    const activePhoto = await localforage.getItem("student_profile_photo_data");
    const activeDocData = await localforage.getItem("student_documents_data");
    if (!activePhoto && (!activeDocData || Object.keys(activeDocData).length === 0)) {
      return; // Never overwrite archived docs with empty/null
    }

    const usersDbDocs = (await localforage.getItem("users_db_docs")) || {};
    const existingKey = findKeyCaseInsensitive(usersDbDocs, normEmail) || normEmail;
    const merged = usersDbDocs[existingKey] || { docData: {} };
    if (!merged.docData) merged.docData = {};

    if (activePhoto) {
      merged.photo = activePhoto;
      merged.docData.profilePhoto = activePhoto;
    }
    if (activeDocData && typeof activeDocData === "object") {
      Object.entries(activeDocData).forEach(([k, v]) => {
        if (v) merged.docData[k] = v;
      });
    }

    usersDbDocs[normEmail] = merged;
    if (existingKey !== normEmail) delete usersDbDocs[existingKey];
    await localforage.setItem("users_db_docs", usersDbDocs);
  } catch (err) {
    console.error("Failed syncing docs to archive:", err);
  }
}

export async function getStudentDocumentBlob({ docKey, studentEmail, fileName = "" }) {
  try {
    const localforage = (await import("localforage")).default;
    const usersDbDocs = (await localforage.getItem("users_db_docs")) || {};
    let base64 = null;

    if (studentEmail) {
      const matchedKey = findKeyCaseInsensitive(usersDbDocs, studentEmail);
      const entry = matchedKey ? usersDbDocs[matchedKey] : null;
      if (entry) {
        if (docKey === "profilePhoto") {
          base64 = entry.photo || entry.docData?.profilePhoto || null;
        } else {
          base64 = entry.docData?.[docKey] || null;
        }
      }
    }

    if (!base64) {
      if (docKey === "profilePhoto") {
        base64 = await localforage.getItem("student_profile_photo_data");
      }
      if (!base64) {
        const activeDocs = (await localforage.getItem("student_documents_data")) || {};
        base64 = activeDocs[docKey] || null;
      }
    }

    return normalizePdfDataUrl(base64, fileName);
  } catch (err) {
    console.error("Error loading document blob:", err);
    return null;
  }
}

export function syncStudentSessionToUsersDb({ email, personal, education, documents, applied, applicability } = {}) {
  const normEmail = normalizeEmail(email);
  if (!normEmail || typeof window === "undefined") return;
  try {
    const usersDb = JSON.parse(localStorage.getItem("users_db") || "{}");
    const existingKey = findKeyCaseInsensitive(usersDb, normEmail) || normEmail;
    const prev = usersDb[existingKey] || {};

    const nextEntry = {
      ...prev,
      personal: personal !== undefined ? (typeof personal === "string" ? personal : JSON.stringify(personal)) : (prev.personal || localStorage.getItem("student_personal")),
      education: education !== undefined ? (typeof education === "string" ? education : JSON.stringify(education)) : (prev.education || localStorage.getItem("student_education")),
      documents: documents !== undefined ? (typeof documents === "string" ? documents : JSON.stringify(documents)) : (prev.documents || localStorage.getItem("student_documents")),
      applied: applied !== undefined ? (typeof applied === "string" ? applied : JSON.stringify(applied)) : (prev.applied || localStorage.getItem("student_applied_scholarships")),
      applicability: applicability !== undefined ? (typeof applicability === "string" ? applicability : JSON.stringify(applicability)) : (prev.applicability || localStorage.getItem("student_applicability")),
      role: prev.role || "STUDENT",
      status: prev.status || "ACTIVE",
    };

    usersDb[normEmail] = nextEntry;
    if (existingKey !== normEmail) delete usersDb[existingKey];
    localStorage.setItem("users_db", JSON.stringify(usersDb));
  } catch (err) {
    console.error("Error syncing student session to users_db:", err);
  }
}
