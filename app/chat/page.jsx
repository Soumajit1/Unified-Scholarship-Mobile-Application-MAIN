"use client";
import React, { useState, useEffect, useRef } from "react";
import { Send, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      text: "Namaste! I am JAGO, your scholarship assistant. Ask me about Central (NSP) or West Bengal (SVMCM, OASIS, Aikyashree, Nabanna, Kanyashree) eligibility, documents, or application status.",
      isBot: true,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState("English");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const getStudentContext = () => {
    try {
      const personal = JSON.parse(localStorage.getItem("student_personal") || "{}");
      const education = JSON.parse(localStorage.getItem("student_education") || "{}");
      const globalApps = JSON.parse(localStorage.getItem("global_applications") || "[]");
      const email = personal.email || "";
      const myApps = globalApps.filter(
        (a) => a.student_email === email || a.personal_data?.email === email
      );
      return {
        full_name: personal.full_name,
        state: personal.state,
        caste: personal.caste,
        family_income: personal.family_income,
        currentCourse: education.currentCourse,
        applicationsCount: myApps.length,
        latestStatus: myApps.length > 0 ? myApps[myApps.length - 1].status : "None",
      };
    } catch {
      return {};
    }
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { text: input.trim(), isBot: false };
    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg.text,
          history: messages.slice(1),
          language,
          studentContext: getStudentContext(),
        }),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Chat error");

      setMessages((prev) => [...prev, { text: data.reply, isBot: true }]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        {
          text: "I am having trouble connecting right now. Please try again or visit the Check Eligibility page.",
          isBot: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-4 md:py-8 px-2 md:px-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">JAGO Scholarship Assistant</h1>
          <p className="text-sm text-gray-600">Powered by Gemini AI for Central &amp; West Bengal schemes</p>
        </div>
        <div className="flex items-center gap-2 liquid-glass px-3 py-1.5 rounded-xl">
          <Languages className="h-4 w-4 text-orange-600" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-transparent text-sm font-medium text-gray-800 focus:outline-none cursor-pointer"
          >
            <option value="English">English</option>
            <option value="Hindi">Hindi (हिन्दी)</option>
            <option value="Bengali">Bengali (বাংলা)</option>
          </select>
        </div>
      </div>

      <Card className="h-[600px] flex flex-col overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-red-600 to-orange-500 text-white p-4">
          <CardTitle className="text-lg">JAGO Assistant</CardTitle>
        </CardHeader>

        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}>
              <div
                className={`rounded-2xl px-4 py-3 max-w-[85%] text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
                  msg.isBot
                    ? "bg-white/90 border border-gray-200 text-gray-800"
                    : "bg-gradient-to-r from-red-600 to-orange-500 text-white"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl px-4 py-3 text-sm bg-white/90 border border-gray-200 text-gray-500 animate-pulse">
                JAGO is thinking...
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </CardContent>

        <CardFooter className="p-4 bg-white/70 border-t border-white/60">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex w-full gap-2"
          >
            <Input
              placeholder={`Ask JAGO in ${language}...`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-white/90 rounded-xl"
              disabled={loading}
            />
            <Button
              type="submit"
              size="icon"
              disabled={loading}
              className="rounded-xl bg-gradient-to-r from-red-600 to-orange-500"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}