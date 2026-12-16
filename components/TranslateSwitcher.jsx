"use client";
import React, { useEffect, useState } from "react";
import { Languages } from "lucide-react";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी (Hindi)" },
  { code: "bn", label: "বাংলা (Bengali)" },
  { code: "mr", label: "मराठी (Marathi)" },
  { code: "ta", label: "தமிழ் (Tamil)" },
  { code: "te", label: "తెలుగు (Telugu)" },
  { code: "gu", label: "ગુજરાતી (Gujarati)" },
  { code: "or", label: "ଓଡ଼ିଆ (Odia)" },
  { code: "pa", label: "ਪੰਜਾਬੀ (Punjabi)" },
  { code: "ur", label: "اردو (Urdu)" },
];

function getSavedLangFromCookie() {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([a-zA-Z-]+)/);
  return match ? match[1] : "en";
}

function setGoogleTransCookie(lang) {
  const value = lang === "en" ? "" : `/en/${lang}`;
  if (lang === "en") {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname};`;
  } else {
    document.cookie = `googtrans=${value}; path=/;`;
    document.cookie = `googtrans=${value}; path=/; domain=${window.location.hostname};`;
  }
}

export default function TranslateSwitcher({ compact = false }) {
  const [selectedLang, setSelectedLang] = useState("en");

  useEffect(() => {
    setSelectedLang(getSavedLangFromCookie());

    if (typeof window === "undefined") return;

    const initTranslate = () => {
      const container = document.getElementById("google_translate_hidden_element");
      if (!container || container.childElementCount > 0) return;
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: LANGUAGES.map((l) => l.code).join(","),
            autoDisplay: false,
          },
          "google_translate_hidden_element"
        );
      }
    };

    window.googleTranslateElementInit = initTranslate;

    if (!document.getElementById("google-translate-sdk")) {
      const script = document.createElement("script");
      script.id = "google-translate-sdk";
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    } else {
      initTranslate();
    }
  }, []);

  const triggerGoogleCombo = (lang, attempts = 0) => {
    const combo = document.querySelector(".goog-te-combo");
    if (combo) {
      combo.value = lang;
      combo.dispatchEvent(new Event("change", { bubbles: true }));
      return true;
    }
    if (attempts < 12) {
      setTimeout(() => triggerGoogleCombo(lang, attempts + 1), 200);
      return false;
    }
    return false;
  };

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setSelectedLang(lang);
    setGoogleTransCookie(lang);

    if (lang === "en") {
      // Switching back to English reliably resets DOM
      const combo = document.querySelector(".goog-te-combo");
      if (combo) {
        combo.value = "en";
        combo.dispatchEvent(new Event("change", { bubbles: true }));
      }
      setTimeout(() => window.location.reload(), 150);
      return;
    }

    const ok = triggerGoogleCombo(lang);
    if (!ok) {
      // Fallback: cookie is already set, reload lets Google Translate apply on load
      setTimeout(() => {
        if (!document.querySelector(".goog-te-combo")) {
          window.location.reload();
        }
      }, 2600);
    }
  };

  return (
    <div className="notranslate flex items-center">
      {/* Off-screen Google Translate Mount */}
      <div
        id="google_translate_hidden_element"
        aria-hidden="true"
        style={{ position: "fixed", left: "-9999px", top: 0, opacity: 0, pointerEvents: "none" }}
      />

      <label
        className={`flex items-center gap-1.5 liquid-glass rounded-xl cursor-pointer border border-white/70 hover:border-orange-300 transition-colors ${
          compact ? "px-2 py-1 text-xs" : "px-3 py-1.5 text-xs md:text-sm"
        }`}
        title="Translate website language"
      >
        <Languages className="h-4 w-4 text-orange-600 shrink-0" />
        <select
          aria-label="Translate website language"
          value={selectedLang}
          onChange={handleLanguageChange}
          className="bg-transparent font-semibold text-gray-800 focus:outline-none cursor-pointer pr-1 max-w-[115px] sm:max-w-none"
        >
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code} className="text-gray-900 bg-white">
              {l.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
