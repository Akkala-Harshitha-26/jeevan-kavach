"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  AlertTriangle,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
  Loader2,
  Navigation,
  Hospital,
  Shield,
  Siren,
} from "lucide-react"
import { smsService, type SOSAlertData } from "@/lib/sms-service"
import { locationService, type LocationData } from "@/lib/location-service"

interface SOSAlertSystemProps {
  victimData: {
    name: string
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
  scannerInfo?: {
    name?: string
    organization?: string
    role?: string
  }
  onAlertComplete?: (alertId?: string) => void
}

type AlertStatus = "idle" | "getting-location" | "sending-alerts" | "completed" | "error"

export default function SOSAlertSystem({ victimData, scannerInfo, onAlertComplete }: SOSAlertSystemProps) {
  const [alertStatus, setAlertStatus] = useState<AlertStatus>("idle")
  const [location, setLocation] = useState<LocationData | null>(null)
  const [progress, setProgress] = useState(0)
  const [results, setResults] = useState<Array<{ contact: string; success: boolean; error?: string }>>([])
  const [alertId, setAlertId] = useState<string | undefined>()
  const [error, setError] = useState<string | null>(null)

  // Get location on component mount
  useEffect(() => {
    getCurrentLocation()
  }, [])

  const getCurrentLocation = async () => {
    try {
      const currentLocation = await locationService.getCurrentLocation()
      setLocation(currentLocation)
    } catch (error) {
      console.error("Failed to get location:", error)
      // Continue without precise location
      setLocation({
        lat: 28.6139, // Default to Delhi coordinates
        lng: 77.209,
        address: "Location unavailable - using approximate coordinates",
        accuracy: 0,
        timestamp: Date.now(),
      })
    }
  }

  const triggerSOS = async () => {
    if (!location) {
      setError("Location is required for emergency alerts")
      return
    }

    setAlertStatus("getting-location")
    setProgress(10)
    setError(null)

    try {
      // Update location one more time for accuracy
      const currentLocation = await locationService.getCurrentLocation()
      setLocation(currentLocation)
      setProgress(25)

      setAlertStatus("sending-alerts")

      const alertData: SOSAlertData = {
        victimName: victimData.name,
        bloodGroup: victimData.bloodGroup,
        allergies: victimData.allergies,
        chronicConditions: victimData.chronicConditions,
        emergencyContacts: victimData.emergencyContacts,
        location: currentLocation,
        scannerInfo,
      }

      setProgress(50)

      // Send SOS alerts
      const response = await smsService.sendSOSAlert(alertData)

      setProgress(90)
      setResults(response.results)
      setAlertId(response.alertId)

      if (response.success) {
        setAlertStatus("completed")
        setProgress(100)
        onAlertComplete?.(response.alertId)
      } else {
        setAlertStatus("error")
        setError("Failed to send some or all emergency alerts")
      }
    } catch (err) {
      setAlertStatus("error")
      setError(err instanceof Error ? err.message : "Failed to send emergency alerts")
    }
  }

  const resetAlert = () => {
    setAlertStatus("idle")
    setProgress(0)
    setResults([])
    setAlertId(undefined)
    setError(null)
  }

  const getStatusMessage = () => {
    switch (alertStatus) {
      case "getting-location":
        return "Getting precise location..."
      case "sending-alerts":
        return "Sending emergency alerts..."
      case "completed":
        return "Emergency alerts sent successfully"
      case "error":
        return "Alert sending failed"
      default:
        return "Ready to send emergency alerts"
    }
  }

  const getStatusColor = () => {
    switch (alertStatus) {
      case "completed":
        return "text-green-600"
      case "error":
        return "text-red-600"
      case "getting-location":
      case "sending-alerts":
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
        <CardDescription>Instantly notify emergency contacts and dispatch services with live location</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Status Display */}
        <div className="bg-red-50 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-red-800">Alert Status</span>
            <Badge
              variant={alertStatus === "completed" ? "default" : alertStatus === "error" ? "destructive" : "secondary"}
            >
              {alertStatus === "idle" && "Ready"}
              {alertStatus === "getting-location" && "Locating..."}
              {alertStatus === "sending-alerts" && "Sending..."}
              {alertStatus === "completed" && "Sent Successfully"}
              {alertStatus === "error" && "Failed"}
            </Badge>
          </div>

          <p className={`text-sm ${getStatusColor()}`}>{getStatusMessage()}</p>

          {(alertStatus === "getting-location" || alertStatus === "sending-alerts") && (
            <div className="mt-3">
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-gray-600 mt-1">{progress}% complete</p>
            </div>
          )}
        </div>

        {/* Location Display */}
        {location && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-green-600" />
              <span className="font-medium">Current Location</span>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <p className="text-sm font-medium">{location.address}</p>
              <p className="text-xs text-gray-600">
                Coordinates: {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
              </p>
              {location.accuracy && (
                <p className="text-xs text-gray-600">Accuracy: ±{Math.round(location.accuracy)}m</p>
              )}
              <div className="flex gap-2 mt-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.open(locationService.generateGoogleMapsUrl(location.lat, location.lng))}
                >
                  <Navigation className="h-3 w-3 mr-1" />
                  Google Maps
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.open(locationService.generateAppleMapsUrl(location.lat, location.lng))}
                >
                  <MapPin className="h-3 w-3 mr-1" />
                  Apple Maps
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Emergency Contacts Preview */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-blue-600" />
            <span className="font-medium">Will Notify ({victimData.emergencyContacts.length} contacts)</span>
          </div>
          <div className="space-y-2">
            {victimData.emergencyContacts.map((contact, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <div>
                  <p className="font-medium text-sm">{contact.name}</p>
                  <p className="text-xs text-gray-600">{contact.relation}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono">{contact.phone}</span>
                  {contact.is_primary && (
                    <Badge variant="outline" className="text-xs">
                      Primary
                    </Badge>
                  )}
                  {results.find((r) => r.contact.includes(contact.phone))?.success && (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Services */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Hospital className="h-4 w-4 text-purple-600" />
            <span className="font-medium">Emergency Services</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="text-center p-2 bg-red-50 rounded">
              <Shield className="h-4 w-4 mx-auto text-red-600 mb-1" />
              <p className="text-xs font-medium">Police</p>
              <p className="text-xs text-gray-600">100</p>
            </div>
            <div className="text-center p-2 bg-blue-50 rounded">
              <Hospital className="h-4 w-4 mx-auto text-blue-600 mb-1" />
              <p className="text-xs font-medium">Ambulance</p>
              <p className="text-xs text-gray-600">108</p>
            </div>
            <div className="text-center p-2 bg-orange-50 rounded">
              <AlertTriangle className="h-4 w-4 mx-auto text-orange-600 mb-1" />
              <p className="text-xs font-medium">Fire</p>
              <p className="text-xs text-gray-600">101</p>
            </div>
          </div>
        </div>

        {/* Results Display */}
        {results.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium">Alert Results</h4>
            <div className="space-y-2">
              {results.map((result, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm">{result.contact}</span>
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

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <span className="text-red-800 font-medium">Alert Error</span>
            </div>
            <p className="text-red-700 text-sm mt-1">{error}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-2">
          {alertStatus === "idle" || alertStatus === "error" ? (
            <Button
              onClick={triggerSOS}
              disabled={!location}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3"
              size="lg"
            >
              <Siren className="h-5 w-5 mr-2" />
              TRIGGER EMERGENCY SOS
            </Button>
          ) : alertStatus === "completed" ? (
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-green-800 font-medium">Emergency alerts sent successfully!</span>
              </div>
              <Button onClick={resetAlert} variant="outline" className="w-full bg-transparent">
                Reset Alert System
              </Button>
            </div>
          ) : (
            <Button disabled className="w-full bg-blue-600 text-white font-bold py-3" size="lg">
              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              {alertStatus === "getting-location" ? "Getting Location..." : "Sending Alerts..."}
            </Button>
          )}

          {alertId && <p className="text-center text-xs text-gray-500">Alert ID: {alertId}</p>}
        </div>

        {/* Timestamp */}
        {alertStatus === "completed" && (
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
              <Clock className="h-4 w-4" />
              <span>Sent at {new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
