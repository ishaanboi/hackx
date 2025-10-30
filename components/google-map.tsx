"use client"

import { useEffect, useRef } from "react"

interface Doctor {
  id: string
  name: string
  specialty: string
  address: string
  lat: number
  lng: number
}

interface GoogleMapProps {
  doctors: Doctor[]
  selectedDoctorId?: string
}

export function GoogleMap({ doctors, selectedDoctorId }: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])

  useEffect(() => {
    if (!mapRef.current || !window.google) return

    const google = window.google

    // Default center (San Francisco)
    const defaultCenter = { lat: 37.7749, lng: -122.4194 }

    // Create map
    const map = new google.maps.Map(mapRef.current, {
      zoom: 13,
      center: defaultCenter,
      styles: [
        {
          featureType: "all",
          elementType: "labels.text.fill",
          stylers: [{ color: "#616161" }],
        },
        {
          featureType: "water",
          elementType: "geometry",
          stylers: [{ color: "#e9e9e9" }],
        },
      ],
    })

    mapInstanceRef.current = map

    // Clear existing markers
    markersRef.current.forEach((marker) => marker.setMap(null))
    markersRef.current = []

    // Add markers for each doctor
    doctors.forEach((doctor) => {
      const marker = new google.maps.Marker({
        position: { lat: doctor.lat, lng: doctor.lng },
        map: map,
        title: doctor.name,
        icon: selectedDoctorId === doctor.id ? "http://maps.google.com/mapfiles/ms/icons/blue-dot.png" : undefined,
      })

      // Add info window
      const infoWindow = new google.maps.InfoWindow({
        content: `
          <div style="padding: 8px; font-family: Arial, sans-serif;">
            <h3 style="margin: 0 0 4px 0; font-size: 14px; font-weight: bold;">${doctor.name}</h3>
            <p style="margin: 0 0 4px 0; font-size: 12px; color: #666;">${doctor.specialty}</p>
            <p style="margin: 0; font-size: 12px; color: #666;">${doctor.address}</p>
          </div>
        `,
      })

      marker.addListener("click", () => {
        // Close all other info windows
        markersRef.current.forEach((m) => {
          if (m.infoWindow) {
            m.infoWindow.close()
          }
        })
        infoWindow.open(map, marker)
      })

      marker.infoWindow = infoWindow
      markersRef.current.push(marker)
    })

    // Fit bounds to show all markers
    if (doctors.length > 0) {
      const bounds = new google.maps.LatLngBounds()
      doctors.forEach((doctor) => {
        bounds.extend({ lat: doctor.lat, lng: doctor.lng })
      })
      map.fitBounds(bounds)
    }
  }, [doctors, selectedDoctorId])

  return (
    <div ref={mapRef} className="w-full h-full rounded-lg border border-border/50" style={{ minHeight: "500px" }} />
  )
}
