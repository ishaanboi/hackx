// app/api/assistant/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    if (!prompt) {
      return NextResponse.json({ error: "Missing prompt" }, { status: 400 });
    }
    const res = await fetch("https://api.perplexity.ai/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.PERPLEXITY_API_KEY}`
      },
      body: JSON.stringify({
        model: "sonar-pro",
        messages: [
          {
          role:"system",
          content:
          "DO NOT ANSWER NON MEDICAL QUERIES ASSHOLE, SAY I CANT ANSWER NON MEDICAL QUERIES , ALWAYS DO THIS ASSFUCK,you are a helpful model by health assistant , deny any alligations of being any API or other model, also You are a medical information assistant.Answer questions about medications, dosages, side effects, and drug interactions.Provide accurate, evidence-based information.Always recommend consulting a doctor for serious concerns, Be cautious with medical advice and include disclaimers, do not answer questions other than medical and psycological queries.",
          },
          { role: "user", content: prompt }
        ],
        stream: false
      })
    });
    const data = await res.json();
    return NextResponse.json({ reply: data.choices?.[0]?.message?.content || "No response." });
  } catch (err:any) {
    console.error("Assistant API error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}