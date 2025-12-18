"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { AlertTriangle, Siren, MapPin, Clock, CheckCircle, Loader2, Shield, Building2, Users } from "lucide-react"

interface EmergencySOSButtonProps {
  victimData: {
    id: string
    name: string
    phone: string
    bloodGroup: string
    allergies?: string
    chronicConditions?: string[]
    emergencyContacts: Array<{
      name: string
      phone: string
      relation: string
      is_primary: boolean
    }>
  }
  userHash: string
  currentLocation: { lat: number; lng: number } | null
}

type SOSStatus = "idle" | "confirming" | "sending" | "completed" | "error"

interface SOSResult {
  contact: string
  type: "emergency_contact" | "hospital" | "emergency_service"
  success: boolean
  error?: string
}

export default function EmergencySOSButton({ victimData, userHash, currentLocation }: EmergencySOSButtonProps) {
  const [sosStatus, setSOSStatus] = useState<SOSStatus>("idle")
  const [progress, setProgress] = useState(0)
  const [results, setResults] = useState<SOSResult[]>([])
  const [sosId, setSOSId] = useState<string | null>(null)
  const [lastSOSTime, setLastSOSTime] = useState<number | null>(null)

  // Prevent spam - allow SOS only once per 5 minutes
  const canTriggerSOS = () => {
    if (!lastSOSTime) return true
    const fiveMinutes = 5 * 60 * 1000
    return Date.now() - lastSOSTime > fiveMinutes
  }

  const getTimeUntilNextSOS = () => {
    if (!lastSOSTime) return 0
    const fiveMinutes = 5 * 60 * 1000
    const timeLeft = fiveMinutes - (Date.now() - lastSOSTime)
    return Math.max(0, Math.ceil(timeLeft / 1000))
  }

  const triggerSOS = async () => {
    if (!canTriggerSOS()) {
      alert(`Please wait ${Math.ceil(getTimeUntilNextSOS() / 60)} more minutes before triggering SOS again.`)
      return
    }

    if (!currentLocation) {
      alert("Location is required for emergency alerts. Please enable GPS and try again.")
      return
    }

    // Confirmation dialog
    const confirmed = confirm(
      `🚨 EMERGENCY SOS ALERT 🚨\n\nThis will immediately send emergency alerts to:\n• ${victimData.emergencyContacts.length} emergency contacts\n• Nearby hospitals and ambulances\n• Emergency services (Police, Fire)\n\nIncluding victim's location and medical info.\n\nProceed with SOS?`,
    )

    if (!confirmed) return

    setSOSStatus("sending")
    setProgress(0)
    setResults([])

    try {
      // Prepare SOS data
      const sosData = {
        userHash,
        victimData: {
          id: victimData.id,
          name: victimData.name,
          phone: victimData.phone,
          bloodGroup: victimData.bloodGroup,
          allergies: victimData.allergies,
          chronicConditions: victimData.chronicConditions,
          emergencyContacts: victimData.emergencyContacts,
        },
        location: {
          lat: currentLocation.lat,
          lng: currentLocation.lng,
          timestamp: Date.now(),
        },
        scannerInfo: {
          role: "emergency_responder",
          timestamp: new Date().toISOString(),
        },
      }

      setProgress(20)

      // Call the SOS API
      const response = await fetch("/api/send-sos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sosData),
      })

      setProgress(60)

      if (!response.ok) {
        throw new Error(`SOS API failed: ${response.status}`)
      }

      const result = await response.json()

      setProgress(90)

      if (result.success) {
        setResults(result.results || [])
        setSOSId(result.sosId)
        setSOSStatus("completed")
        setLastSOSTime(Date.now())
        setProgress(100)
      } else {
        throw new Error(result.error || "SOS sending failed")
      }
    } catch (error) {
      console.error("SOS Error:", error)
      setSOSStatus("error")
      setResults([
        {
          contact: "System Error",
          type: "emergency_service",
          success: false,
          error: error instanceof Error ? error.message : "Unknown error",
        },
      ])
    }
  }

  const resetSOS = () => {
    setSOSStatus("idle")
    setProgress(0)
    setResults([])
    setSOSId(null)
  }

  const getStatusMessage = () => {
    switch (sosStatus) {
      case "sending":
        return "Sending emergency alerts..."
      case "completed":
        return "Emergency alerts sent successfully!"
      case "error":
        return "Failed to send emergency alerts"
      default:
        return "Ready to send emergency alerts"
    }
  }

  const getStatusColor = () => {
    switch (sosStatus) {
      case "completed":
        return "text-green-600"
      case "error":
        return "text-red-600"
      case "sending":
        return "text-blue-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <Card className="shadow-lg border-0 border-l-4 border-l-red-600">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-red-600">
          <Siren className="h-5 w-5" />
          Emergency SOS System
        </CardTitle>
        <CardDescription>One-tap emergency alert to all contacts and services</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Status Display */}
        <div className="bg-red-50 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-red-800">SOS Status</span>
            <Badge
              variant={sosStatus === "completed" ? "default" : sosStatus === "error" ? "destructive" : "secondary"}
            >
              {sosStatus === "idle" && "Ready"}
              {sosStatus === "sending" && "Sending..."}
              {sosStatus === "completed" && "Sent"}
              {sosStatus === "error" && "Failed"}
            </Badge>
          </div>

          <p className={`text-sm ${getStatusColor()}`}>{getStatusMessage()}</p>

          {sosStatus === "sending" && (
            <div className="mt-3">
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-gray-600 mt-1">{progress}% complete</p>
            </div>
          )}
        </div>

        {/* Alert Recipients Preview */}
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">Will Alert:</h4>

          {/* Emergency Contacts */}
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Users className="h-4 w-4 text-blue-600" />
              <span className="font-medium text-blue-800">
                Emergency Contacts ({victimData.emergencyContacts.length})
              </span>
            </div>
            <div className="space-y-1">
              {victimData.emergencyContacts.map((contact, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span>
                    {contact.name} ({contact.relation})
                  </span>
                  <span className="font-mono text-xs">{contact.phone}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Emergency Services */}
          <div className="bg-red-50 p-3 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-4 w-4 text-red-600" />
              <span className="font-medium text-red-800">Emergency Services</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="text-center">
                <p className="font-medium">Police</p>
                <p>100</p>
              </div>
              <div className="text-center">
                <p className="font-medium">Ambulance</p>
                <p>108</p>
              </div>
              <div className="text-center">
                <p className="font-medium">Fire</p>
                <p>101</p>
              </div>
            </div>
          </div>

          {/* Hospitals */}
          <div className="bg-purple-50 p-3 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="h-4 w-4 text-purple-600" />
              <span className="font-medium text-purple-800">Nearby Hospitals</span>
            </div>
            <p className="text-sm text-purple-700">Will notify 3-5 nearest hospitals with victim's medical info</p>
          </div>
        </div>

        {/* Location Info */}
        {currentLocation && (
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="h-4 w-4 text-green-600" />
              <span className="font-medium text-green-800">Location to Send</span>
            </div>
            <p className="text-sm text-green-700 font-mono">
              {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
            </p>
            <p className="text-xs text-green-600">Google Maps link will be included in all messages</p>
          </div>
        )}

        {/* Results Display */}
        {results.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium">Alert Results:</h4>
            <div className="space-y-2">
              {results.map((result, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <div>
                    <span className="text-sm font-medium">{result.contact}</span>
                    <Badge variant="outline" className="ml-2 text-xs">
                      {result.type.replace("_", " ")}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    {result.success ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                    )}
                    <Badge variant={result.success ? "default" : "destructive"} className="text-xs">
                      {result.success ? "Sent" : "Failed"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="space-y-2">
          {sosStatus === "idle" || sosStatus === "error" ? (
            <Button
              onClick={triggerSOS}
              disabled={!currentLocation || !canTriggerSOS()}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 text-lg"
              size="lg"
            >
              <Siren className="h-6 w-6 mr-2" />
              {!canTriggerSOS() ? `WAIT ${Math.ceil(getTimeUntilNextSOS() / 60)}min` : "🚨 EMERGENCY SOS 🚨"}
            </Button>
          ) : sosStatus === "completed" ? (
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 p-4 bg-green-50 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <span className="text-green-800 font-bold text-lg">SOS SENT SUCCESSFULLY!</span>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">
                  <Clock className="h-4 w-4 inline mr-1" />
                  Sent at {new Date().toLocaleTimeString()}
                </p>
                {sosId && <p className="text-xs text-gray-500">Alert ID: {sosId}</p>}
              </div>
              <Button onClick={resetSOS} variant="outline" className="w-full bg-transparent">
                Reset SOS System
              </Button>
            </div>
          ) : (
            <Button disabled className="w-full bg-blue-600 text-white font-bold py-4 text-lg" size="lg">
              <Loader2 className="h-6 w-6 mr-2 animate-spin" />
              SENDING EMERGENCY ALERTS...
            </Button>
          )}

          {!currentLocation && (
            <p className="text-center text-sm text-red-600">⚠️ GPS location required for emergency alerts</p>
          )}

          {!canTriggerSOS() && (
            <p className="text-center text-sm text-orange-600">
              ⏱️ SOS cooldown active. Next alert available in {Math.ceil(getTimeUntilNextSOS() / 60)} minutes.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
