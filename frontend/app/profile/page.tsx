"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface UserProfile {
  name: string
  email: string
  phone?: string
  dateOfBirth?: string
  bloodType?: string
  allergies?: string
  emergencyContact?: string
  emergencyPhone?: string
}

interface User {
  name: string
  email: string
}

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/")
    } else {
      const parsedUser = JSON.parse(userData)
      setUser(parsedUser)

      // Load profile from localStorage
      const savedProfile = localStorage.getItem("userProfile")
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile))
      } else {
        setProfile({
          name: parsedUser.name,
          email: parsedUser.email,
          phone: "",
          dateOfBirth: "",
          bloodType: "",
          allergies: "",
          emergencyContact: "",
          emergencyPhone: "",
        })
      }
    }
  }, [router])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    if (profile) {
      setProfile({ ...profile, [name]: value })
    }
  }

  const handleSaveProfile = async () => {
    setIsSaving(true)
    // Simulate API call
    setTimeout(() => {
      if (profile) {
        localStorage.setItem("userProfile", JSON.stringify(profile))
        setIsSaving(false)
        setIsEditing(false)
        setSuccessMessage("Profile updated successfully!")
        setTimeout(() => setSuccessMessage(""), 3000)
      }
    }, 500)
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary mb-4 animate-pulse">
            <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar userName={user?.name} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Profile Settings</h1>
          <p className="text-muted-foreground">Manage your personal and health information</p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
            {successMessage}
          </div>
        )}

        {/* Profile Card */}
        <Card className="border-border/50 mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your basic profile details</CardDescription>
            </div>
            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant={isEditing ? "destructive" : "default"}
              className={isEditing ? "bg-destructive hover:bg-destructive/90" : "bg-primary hover:bg-primary/90"}
            >
              {isEditing ? "Cancel" : "Edit"}
            </Button>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Full Name</label>
                <Input
                  name="name"
                  value={profile.name}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className="bg-input border-border/50 disabled:opacity-50"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
                <Input
                  name="email"
                  type="email"
                  value={profile.email}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className="bg-input border-border/50 disabled:opacity-50"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Phone Number</label>
              <Input
                name="phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={profile.phone}
                onChange={handleInputChange}
                disabled={!isEditing}
                className="bg-input border-border/50 disabled:opacity-50"
              />
            </div>

            {/* Date of Birth */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Date of Birth</label>
                <Input
                  name="dateOfBirth"
                  type="date"
                  value={profile.dateOfBirth}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className="bg-input border-border/50 disabled:opacity-50"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Blood Type</label>
                <Input
                  name="bloodType"
                  placeholder="e.g., O+, A-, B+"
                  value={profile.bloodType}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className="bg-input border-border/50 disabled:opacity-50"
                />
              </div>
            </div>

            {/* Allergies */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Known Allergies</label>
              <textarea
                name="allergies"
                placeholder="List any known allergies (e.g., Penicillin, Peanuts)"
                value={profile.allergies}
                onChange={handleInputChange}
                disabled={!isEditing}
                className="w-full px-3 py-2 border border-border/50 rounded-md bg-input text-foreground placeholder-muted-foreground disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-primary"
                rows={3}
              />
            </div>

            {/* Emergency Contact */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Emergency Contact Name</label>
                <Input
                  name="emergencyContact"
                  placeholder="Contact name"
                  value={profile.emergencyContact}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className="bg-input border-border/50 disabled:opacity-50"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Emergency Contact Phone</label>
                <Input
                  name="emergencyPhone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={profile.emergencyPhone}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className="bg-input border-border/50 disabled:opacity-50"
                />
              </div>
            </div>

            {/* Save Button */}
            {isEditing && (
              <Button
                onClick={handleSaveProfile}
                disabled={isSaving}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Health Information Card */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Health Summary</CardTitle>
            <CardDescription>Your health profile at a glance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Blood Type</p>
                <p className="text-lg font-semibold text-foreground">{profile.bloodType || "Not set"}</p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Allergies</p>
                <p className="text-sm text-foreground">{profile.allergies || "None recorded"}</p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Records Uploaded</p>
                <p className="text-lg font-semibold text-foreground">
                  {localStorage.getItem("uploadedFiles")
                    ? JSON.parse(localStorage.getItem("uploadedFiles") || "[]").length
                    : 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
