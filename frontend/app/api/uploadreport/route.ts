import { NextResponse } from "next/server"
import formidable from "formidable"
import fs from "fs"
import path from "path"
import pkg from "perplexityai"

const { Perplexity } = pkg
export const config = { api: { bodyParser: false } }

export async function POST(req: Request) {
  try {
    // Create a folder for uploads if it doesn't exist
    const uploadDir = path.join(process.cwd(), "uploads")
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir)

    // Parse the uploaded file using formidable
    const form = formidable({
      multiples: false,
      uploadDir,
      keepExtensions: true,
    })

    const formData = await new Promise<{ filePath: string }>((resolve, reject) => {
      form.parse(req as any, (err, fields, files) => {
        if (err) return reject(err)
        const file = files.file?.[0]
        if (!file) return reject(new Error("No file uploaded"))
        resolve({ filePath: file.filepath })
      })
    })

    // Read the uploaded file
    const fileData = fs.readFileSync(formData.filePath)

    // Extract text if possible (for simplicity, treat as plain text)
    // In production, you’d use pdf-parse or OCR for images
    const fileText = fileData.toString("utf8").slice(0, 4000) // truncate to 4k chars

    // Initialize Perplexity client
    const client = new Perplexity({
      apiKey: process.env.PERPLEXITY_API_KEY!,
    })

    // Send AI request with a structured system + user prompt
    const aiPrompt = `
You are a medical report summarizer.
Read the following report text and summarize it in simple language.
Then identify any potential medical concerns or keywords a doctor might note.

Report:
${fileText}
`

    const response = await client.chat.completions.create({
      model: "sonar-small-online",
      messages: [
        { role: "system", content: "You are an AI medical assistant helping summarize patient reports." },
        { role: "user", content: aiPrompt },
      ],
    })

    const summary = response.choices?.[0]?.message?.content || "No response received."

    // Return summarized report
    return NextResponse.json({
      success: true,
      summary,
    })
  } catch (err: any) {
    console.error("Error in uploadReport API:", err)
    return NextResponse.json({ success: false, error: err.message }, { status: 500 })
  }
}
