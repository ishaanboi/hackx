"use client";

import React, { useEffect, useRef } from "react";
import { Navbar } from "@/components/navbar";

export default function ChatbotPage() {
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadBotpress = async () => {
      // Load Botpress script dynamically
      const script = document.createElement("script");
      script.src = "https://cdn.botpress.cloud/webchat/v3.3/inject.js";
      script.async = true;

      script.onload = () => {
        console.log("✅ Botpress WebChat loaded successfully");

        // Initialize inline chat container
        if (window.botpressWebChat) {
          window.botpressWebChat.init({
            hostUrl: "https://cdn.botpress.cloud/webchat/v3.3",
            messagingUrl: "https://messaging.botpress.cloud",
            clientId: "YOUR_CLIENT_ID_HERE", // 🔹 Replace this with your actual client ID
            lazySocket: true,
            container: chatContainerRef.current, // 👈 embeds inside the div
            theme: "light",
            layoutWidth: "100%",
            hideWidget: true,
            showCloseButton: false,
            enableConversationDeletion: false,
            botName: "HealthAssist AI",
            stylesheet:
              "https://cdn.botpress.cloud/webchat/v3.3/themes/default.theme.css",
          });
        } else {
          console.error("❌ Botpress WebChat not available on window.");
        }
      };

      document.body.appendChild(script);
    };

    loadBotpress();
  }, []);

  return (
    =
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-blue-100 text-gray-800 flex flex-col">
      {/* ✅ Navbar at top */}
      <Navbar userName="Ishaan" />

      {/* Hero / Intro Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4 drop-shadow-sm">
          Chat with <span className="text-blue-600">HealthAssist AI</span>
        </h1>
        <p className="max-w-2xl text-gray-600 mb-8 text-base md:text-lg">
          Your personal AI-powered medical assistant — helping you find doctors,
          book appointments, and get trusted health insights instantly.
        </p>
      </section>

      {/* 💬 Inline Chatbot Section */}
      <div className="flex justify-center items-center flex-grow pb-12">
        <div
          ref={chatContainerRef}
          id="botpress-chat"
          className="w-full max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-4 md:p-6 h-[650px] border border-gray-200 relative overflow-hidden"
        >
          {/* Chatbot top bar */}
          <div className="absolute top-0 left-0 right-0 bg-blue-600 text-white py-3 px-5 rounded-t-2xl flex items-center justify-between shadow">
            <h3 className="font-semibold text-lg">HealthAssist AI</h3>
            <span className="text-sm text-blue-100">Online</span>
          </div>

          {/* Bot will mount here */}
          <div className="mt-12 h-[580px] overflow-hidden">
            <p className="text-center text-gray-400 mt-10">Loading chatbot...</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-4 border-t border-gray-200 text-center text-sm text-gray-600 bg-white">
        © {new Date().getFullYear()} HealthAssist — Smart Healthcare AI 💙
      </footer>
    </div>
  );
}
