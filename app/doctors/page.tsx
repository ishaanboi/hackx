"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { GoogleMap } from "@/components/google-map"

interface Doctor {
  id: string
  name: string
  specialty: string
  rating: number
  reviews: number
  distance: string
  address: string
  phone: string
  hours: string
  saved: boolean
  lat: number
  lng: number
}

interface User {
  name: string
  email: string
}

const mockDoctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    specialty: "General Practitioner",
    rating: 4.8,
    reviews: 156,
    distance: "0.5 km",
    address: "123 Medical Plaza, Downtown",
    phone: "(555) 123-4567",
    hours: "Mon-Fri: 9AM-6PM",
    saved: false,
    lat: 37.7749,
    lng: -122.4194,
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    specialty: "Cardiologist",
    rating: 4.9,
    reviews: 203,
    distance: "1.2 km",
    address: "456 Health Center, Midtown",
    phone: "(555) 234-5678",
    hours: "Mon-Fri: 10AM-5PM",
    saved: false,
    lat: 37.7849,
    lng: -122.4094,
  },
  {
    id: "3",
    name: "Dr. Emily Rodriguez",
    specialty: "Dermatologist",
    rating: 4.7,
    reviews: 128,
    distance: "2.1 km",
    address: "789 Wellness Ave, Uptown",
    phone: "(555) 345-6789",
    hours: "Tue-Sat: 11AM-7PM",
    saved: false,
    lat: 37.7949,
    lng: -122.3994,
  },
  {
    id: "4",
    name: "Dr. James Wilson",
    specialty: "Orthopedic Surgeon",
    rating: 4.6,
    reviews: 89,
    distance: "1.8 km",
    address: "321 Care Boulevard, Westside",
    phone: "(555) 456-7890",
    hours: "Mon-Thu: 8AM-4PM",
    saved: false,
    lat: 37.7649,
    lng: -122.4294,
  },
  {
    id: "5",
    name: "Dr. Lisa Anderson",
    specialty: "Pediatrician",
    rating: 4.9,
    reviews: 267,
    distance: "0.8 km",
    address: "654 Family Health, Downtown",
    phone: "(555) 567-8901",
    hours: "Mon-Fri: 9AM-5PM",
    saved: false,
    lat: 37.7799,
    lng: -122.4144,
  },
  {
    id: "6",
    name: "Dr. Robert Martinez",
    specialty: "Neurologist",
    rating: 4.8,
    reviews: 145,
    distance: "2.5 km",
    address: "987 Brain Center, Eastside",
    phone: "(555) 678-9012",
    hours: "Wed-Fri: 1PM-6PM",
    saved: false,
    lat: 37.7699,
    lng: -122.3994,
  },
]

export default function DoctorsPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [doctors, setDoctors] = useState<Doctor[]>(mockDoctors)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSpecialty, setSelectedSpecialty] = useState("all")
  const [savedDoctors, setSavedDoctors] = useState<string[]>([])
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/")
    } else {
      setUser(JSON.parse(userData))
      const saved = localStorage.getItem("savedDoctors")
      if (saved) {
        setSavedDoctors(JSON.parse(saved))
      }
    }
  }, [router])

  const specialties = [
    "all",
    "General Practitioner",
    "Cardiologist",
    "Dermatologist",
    "Orthopedic Surgeon",
    "Pediatrician",
    "Neurologist",
  ]

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.address.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesSpecialty = selectedSpecialty === "all" || doctor.specialty === selectedSpecialty

    return matchesSearch && matchesSpecialty
  })

  const toggleSaveDoctor = (doctorId: string) => {
    const updated = savedDoctors.includes(doctorId)
      ? savedDoctors.filter((id) => id !== doctorId)
      : [...savedDoctors, doctorId]

    setSavedDoctors(updated)
    localStorage.setItem("savedDoctors", JSON.stringify(updated))
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar userName={user?.name} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Find Doctors</h1>
          <p className="text-muted-foreground">Search for healthcare professionals by specialty and location</p>
        </div>

        {/* Search and Filters */}
        <Card className="border-border/50 mb-8">
          <CardHeader>
            <CardTitle className="text-lg">Search & Filter</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Search Input */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Search by name, specialty, or location
              </label>
              <Input
                type="text"
                placeholder="Search doctors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-input border-border/50"
              />
            </div>

            {/* Specialty Filter */}
            <div>
              <label className="text-sm font-medium text-foreground mb-3 block">Filter by specialty</label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                {specialties.map((specialty) => (
                  <Button
                    key={specialty}
                    variant={selectedSpecialty === specialty ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedSpecialty(specialty)}
                    className={`text-xs ${
                      selectedSpecialty === specialty
                        ? "bg-primary text-primary-foreground"
                        : "border-border/50 bg-transparent"
                    }`}
                  >
                    {specialty === "all" ? "All" : specialty.split(" ")[0]}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Map Section */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <Card className="border-border/50 h-full">
              <CardHeader>
                <CardTitle className="text-lg">Map View</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <GoogleMap doctors={filteredDoctors} selectedDoctorId={selectedDoctorId} />
              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">
                  {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? "s" : ""} found
                </h2>
              </div>

              {filteredDoctors.length > 0 ? (
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                  {filteredDoctors.map((doctor) => (
                    <Card
                      key={doctor.id}
                      className={`border-border/50 hover:border-primary/30 transition-colors cursor-pointer ${
                        selectedDoctorId === doctor.id ? "border-primary bg-primary/5" : ""
                      }`}
                      onMouseEnter={() => setSelectedDoctorId(doctor.id)}
                      onMouseLeave={() => setSelectedDoctorId(undefined)}
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg">{doctor.name}</CardTitle>
                            <CardDescription className="text-primary font-medium">{doctor.specialty}</CardDescription>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => toggleSaveDoctor(doctor.id)}
                            className={`${savedDoctors.includes(doctor.id) ? "text-accent" : "text-muted-foreground"}`}
                          >
                            <svg
                              className="w-5 h-5"
                              fill={savedDoctors.includes(doctor.id) ? "currentColor" : "none"}
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 5a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 19V5z"
                              />
                            </svg>
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {/* Rating */}
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-4 h-4 ${i < Math.floor(doctor.rating) ? "text-yellow-400" : "text-muted-foreground"}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <span className="text-sm font-medium text-foreground">
                            {doctor.rating} ({doctor.reviews} reviews)
                          </span>
                        </div>

                        {/* Info Grid */}
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-muted-foreground text-xs">Distance</p>
                            <p className="font-medium text-foreground">{doctor.distance}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground text-xs">Hours</p>
                            <p className="font-medium text-foreground text-xs">{doctor.hours}</p>
                          </div>
                        </div>

                        {/* Address */}
                        <div className="p-3 bg-muted/30 rounded-lg">
                          <p className="text-xs text-muted-foreground mb-1">Address</p>
                          <p className="text-sm text-foreground">{doctor.address}</p>
                        </div>

                        {/* Contact */}
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 border-border/50 bg-transparent text-xs"
                            onClick={() => window.open(`tel:${doctor.phone}`)}
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                              />
                            </svg>
                            Call
                          </Button>
                          <Button
                            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground text-xs"
                            size="sm"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                              />
                            </svg>
                            Book
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="border-border/50 border-dashed">
                  <CardContent className="pt-8 pb-8 text-center">
                    <svg
                      className="w-12 h-12 mx-auto mb-3 text-muted-foreground opacity-50"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                    </svg>
                    <p className="text-muted-foreground">No doctors found matching your criteria</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>

        {/* Saved Doctors Section */}
        {savedDoctors.length > 0 && (
          <div className="mt-12 pt-8 border-t border-border/50">
            <h2 className="text-2xl font-bold text-foreground mb-4">Saved Doctors</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {doctors
                .filter((d) => savedDoctors.includes(d.id))
                .map((doctor) => (
                  <Card key={doctor.id} className="border-accent/30 bg-accent/5">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">{doctor.name}</CardTitle>
                          <CardDescription className="text-accent font-medium">{doctor.specialty}</CardDescription>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => toggleSaveDoctor(doctor.id)}
                          className="text-accent"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M5 5a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 19V5z" />
                          </svg>
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">{doctor.phone}</p>
                      <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="sm">
                        Contact Doctor
                      </Button>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
