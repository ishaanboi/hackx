"use client";
import { Navbar } from "@/components/navbar";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const [user] = useState({ name: "Ishaan", email: "ishaan@example.com" });

  return (
    <div className="font-sans bg-gradient-to-b from-white via-blue-50 to-blue-100 min-h-screen overflow-x-hidden">
      <Navbar />
      {/* Hero Banner */}
      <section className="relative w-full h-[600px] overflow-hidden flex items-center">
        <Image
          src="/unnamed.jpg"
          alt="Healthcare Banner"
          fill
          className="object-cover brightness-95"
          priority
        />

        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute left-16 bg-white/90 backdrop-blur-md p-10 rounded-2xl shadow-2xl w-[420px] sm:w-[460px] border border-gray-200"
        >
          <h2 className="text-3xl font-semibold text-blue-900 mb-4 leading-snug">
            Empowering Your Health with <span className="text-blue-600">AI Innovation</span>
          </h2>
          <p className="text-gray-700 text-base mb-6 leading-relaxed">
            HealthAssist brings together AI and healthcare to simplify your medical journey.
            Upload records, talk to our AI assistant, find doctors, and manage appointments — all in one place.
          </p>
          <div className="flex gap-3">
            <Link href="/assistant">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 hover:bg-blue-800 text-white px-5 py-2.5 rounded-md text-sm font-medium transition"
              >
                Talk to Health Assistant
              </motion.button>
            </Link>
            <Link href="/doctors">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-blue-600 text-blue-700 hover:bg-blue-100 px-5 py-2.5 rounded-md text-sm font-medium transition"
              >
                Find Doctors
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Introduction Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-5xl mx-auto px-6 py-20 text-center"
      >
        <h2 className="text-3xl font-bold text-blue-900 mb-6">
          Welcome to HealthAssist, {user.name}
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed mb-10">
          We’re building a smart healthcare platform that connects patients, doctors, and AI to make health management effortless.  
          HealthAssist is designed to be your all-in-one healthcare companion — intelligent, secure, and personalized.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {[
            {
              title: "Upload Health Records",
              desc: "Safely upload and organize your medical documents for instant access anywhere.",
            },
            {
              title: "AI Health Assistant",
              desc: "Chat with our AI assistant for guidance, symptom checks, and medical suggestions.",
            },
            {
              title: "Find Doctors Near You",
              desc: "Discover and connect with trusted doctors based on specialty and location.",
            },
            {
              title: "Schedule Appointments",
              desc: "Book doctor appointments instantly through our integrated chatbot.",
            },
            {
              title: "Manage Your Profile",
              desc: "Keep your personal and health details secure and easily accessible.",
            },
            {
              title: "Smart Health Insights",
              desc: "Get AI-generated reports and predictions to understand your health better.",
            },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg border border-gray-200 transition"
            >
              <h3 className="text-xl font-semibold text-blue-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* How Can We Help Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="bg-blue-700 text-blue-100 text-center py-16"
      >
        <h3 className="text-3xl font-semibold mb-8 drop-shadow-sm">
          How Can We Help You Today?
        </h3>
        <div className="flex flex-wrap justify-center gap-6 text-base">
          {[
            { href: "/upload", label: "Upload Health Records" },
            { href: "/assistant", label: "Talk to AI Assistant" },
            { href: "/doctors", label: "Find a Doctor Near You" },
            { href: "/chatbot", label: "Book Appointments" },
          ].map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="bg-blue-100 text-blue-800 px-6 py-3 rounded-lg shadow hover:bg-blue-200 hover:scale-105 transition cursor-pointer font-medium"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-200 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} HealthAssist — Empowering Smarter Healthcare 💙
      </footer>
    </div>
  );
}
