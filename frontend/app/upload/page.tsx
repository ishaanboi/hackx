"use client"

import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Navbar } from "@/components/navbar";


interface UploadedFile {
  _id?: string
  name: string
  size: number
  type: string
  uploadedAt: string
  status: "success" | "processing" | "error"
  summarizing?: boolean
  summary?: string
}

interface User {
  name: string
  email: string
  _id?: string
}

export default function UploadPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

  // ✅ Load user + fetch uploaded files
  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/")
      return
    }

    const parsed = JSON.parse(userData)
    setUser(parsed)
    fetchUserFiles(parsed._id)
  }, [router])

  const fetchUserFiles = async (userId: string) => {
    try {
      const res = await fetch(`${API_URL}/api/files/${userId}`)
      if (!res.ok) throw new Error("Failed to fetch files")
      const data = await res.json()
      setFiles(data)
    } catch (err) {
      console.error("Error fetching files:", err)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => setIsDragging(false)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFiles(Array.from(e.dataTransfer.files))
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) handleFiles(Array.from(e.target.files))
  }

  // ✅ Upload to backend + MongoDB
  const handleFiles = async (fileList: File[]) => {
    if (!user) return alert("Please log in first.")
    setUploading(true)
    try {
      const formData = new FormData()
      fileList.forEach((file) => formData.append("files", file))
      formData.append("userId", user._id || "")

      const res = await fetch(`${API_URL}/api/upload`, {
        method: "POST",
        body: formData,
      })

      if (!res.ok) throw new Error("Failed to upload file")

      const data = await res.json()
      setFiles((prev) => [...prev, ...data.savedFiles])
    } catch (err) {
      console.error("Upload error:", err)
      alert("Failed to upload file(s).")
    } finally {
      setUploading(false)
    }
  }

  // ✅ Delete file
  const deleteFile = async (id: string) => {
    try {
      await fetch(`${API_URL}/api/files/${id}`, { method: "DELETE" })
      setFiles((prev) => prev.filter((f) => f._id !== id))
    } catch (err) {
      console.error("Delete failed:", err)
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i]
  }

  const getFileIcon = (type: string) => {
    if (type.includes("pdf")) return "📄"
    if (type.includes("image")) return "🖼️"
    if (type.includes("text")) return "📝"
    return "📎"
  }

  // ✅ Summarize via API (Perplexity or your backend route)
  const summarizeFile = async (file: UploadedFile) => {
    if (!file._id) return
    try {
      setFiles((prev) => prev.map((f) => (f._id === file._id ? { ...f, summarizing: true } : f)))

      const res = await fetch(`${API_URL}/api/summarize`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileId: file._id }),
      })

      if (!res.ok) throw new Error("Failed to summarize")

      const data = await res.json()
      setFiles((prev) =>
        prev.map((f) =>
          f._id === file._id ? { ...f, summarizing: false, summary: data.summary } : f
        )
      )

      alert(`🧠 AI Summary for ${file.name}:\n\n${data.summary}`)
    } catch (err) {
      console.error("Summarize error:", err)
      setFiles((prev) => prev.map((f) => (f._id === file._id ? { ...f, summarizing: false } : f)))
      alert("❌ Failed to summarize file.")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar userName={user?.name} />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Upload Health Records</h1>
          <p className="text-muted-foreground">
            Upload your medical documents, reports, and scans for AI summarization
          </p>
        </div>

        <Card className="border-border/50 mb-8">
          <CardHeader>
            <CardTitle>Add Files</CardTitle>
            <CardDescription>Drag and drop or click to select files (PDF, images, text)</CardDescription>
          </CardHeader>
          <CardContent>
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-lg p-8 text-center ${
                isDragging ? "border-primary bg-primary/5" : "border-border/50 bg-muted/30"
              }`}
            >
              <div className="flex flex-col items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
                <p className="text-foreground font-medium">Drag files here or click to browse</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Supported: PDF, images, text files
                </p>
                <Input
                  type="file"
                  multiple
                  onChange={handleFileInput}
                  className="hidden"
                  id="file-input"
                  accept=".pdf,.txt,.jpg,.jpeg,.png,.gif"
                />
                <Button
                  onClick={() => document.getElementById("file-input")?.click()}
                  disabled={uploading}
                  className="mt-2 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  {uploading ? "Uploading..." : "Select Files"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {files.length > 0 ? (
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Uploaded Records</CardTitle>
              <CardDescription>{files.length} file(s) uploaded</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {files.map((file) => (
                  <div
                    key={file._id}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border border-border/50 rounded-lg hover:bg-muted/30"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="text-2xl">{getFileIcon(file.type)}</div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground truncate">{file.name}</p>
                        <div className="flex gap-2 text-xs text-muted-foreground mt-1">
                          <span>{formatFileSize(file.size)}</span>•<span>{file.uploadedAt}</span>
                        </div>
                        {file.summary && (
                          <div className="mt-2 p-2 bg-blue-50 border border-blue-100 rounded text-sm text-blue-700">
                            <strong>AI Summary:</strong> {file.summary}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mt-3 sm:mt-0">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => summarizeFile(file)}
                        className="text-blue-600 border-blue-600 hover:bg-blue-50"
                        disabled={file.summarizing}
                      >
                        {file.summarizing ? "Summarizing..." : "Summarize"}
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteFile(file._id!)}
                        className="text-destructive hover:bg-destructive/10"
                      >
                        🗑️
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-border/50 border-dashed">
            <CardContent className="py-8 text-center">
              <p className="text-sm text-muted-foreground">No files uploaded yet. Start by uploading your health records.</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
