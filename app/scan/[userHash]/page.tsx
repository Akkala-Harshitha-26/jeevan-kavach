"use client"

import { useState, useEffect } from "react"
import { useParams, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import {
  Phone,
  MapPin,
  AlertTriangle,
  Heart,
  Pill,
  Shield,
  Wifi,
  WifiOff,
  Volume2,
  VolumeX,
  Building2,
  Ambulance,
} from "lucide-react"
import LoadingSpinner from "@/components/loading-spinner"
import { autoSOSService, type EmergencyProfile, type ScanContext } from "@/lib/auto-sos-service"
import { offlineEmergencyService } from "@/lib/offline-emergency"
import { multilingualService, type SupportedLanguage } from "@/lib/multilingual-service"
import { locationService } from "@/lib/location-service"

export default function EmergencyScanPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const userHash = params.userHash as string

  const [profile, setProfile] = useState<EmergencyProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isOnline, setIsOnline] = useState(true)
  const [sosProgress, setSOSProgress] = useState(0)
  const [sosTriggered, setSosTriggered] = useState(false)
  const [language, setLanguage] = useState<SupportedLanguage>("en")
  const [location, setLocation] = useState<any>(null)
  const [nearbyServices, setNearbyServices] = useState<any[]>([])

  // Get QR configuration from URL params
  const qrType = (searchParams.get("type") as "public" | "responder" | "admin") || "public"
  const autoSOS = searchParams.get("autoSOS") === "true"
  const silentAlert = searchParams.get("silent") === "true"
  const policeNotify = searchParams.get("police") === "true"
  const urlLanguage = searchParams.get("lang") as SupportedLanguage

  useEffect(() => {
    const initializePage = async () => {
      setIsLoading(true)
      setIsOnline(navigator.onLine)

      try {
        // Detect language
        let detectedLang = urlLanguage || multilingualService.detectLanguage()

        // Get current location
        const currentLocation = await locationService.getCurrentLocation()
        setLocation(currentLocation)

        // Refine language based on location if not specified
        if (!urlLanguage && currentLocation) {
          detectedLang = await multilingualService.detectLanguageByLocation(currentLocation.lat, currentLocation.lng)
        }
        setLanguage(detectedLang)

        // Load profile data
        if (navigator.onLine) {
          await loadOnlineProfile()
        } else {
          loadOfflineProfile()
        }

        // Auto-trigger SOS if enabled
        if (autoSOS && profile) {
          await triggerAutoSOS()
        }
      } catch (error) {
        console.error("Failed to initialize emergency scan:", error)
      } finally {
        setIsLoading(false)
      }
    }

    initializePage()
  }, [userHash, autoSOS])

  const loadOnlineProfile = async () => {
    try {
      // Simulate API call to load profile
      // In production, this would fetch from Supabase
      const mockProfile: EmergencyProfile = {
        id: userHash,
        name: "John Doe",
        bloodGroup: "O+",
        allergies: "Penicillin, Peanuts",
        chronicConditions: ["Diabetes", "Hypertension"],
        medications: "Metformin 500mg, Lisinopril 10mg",
        emergencyContacts: [
          { name: "Jane Doe", phone: "+91 9876543211", relation: "Spouse", is_primary: true },
          { name: "Dr. Smith", phone: "+91 9876543212", relation: "Doctor", is_primary: false },
        ],
        criticalFlags: {
          unconscious: false,
          seizure: false,
          bleeding: false,
          breathing_difficulty: false,
          chest_pain: false,
        },
        autoSosEnabled: autoSOS,
        silentAlertEnabled: silentAlert,
        policeNotifyEnabled: policeNotify,
      }

      setProfile(mockProfile)

      // Cache for offline use
      await offlineEmergencyService.cacheEmergencyData({
        id: mockProfile.id,
        name: mockProfile.name,
        bloodGroup: mockProfile.bloodGroup,
        allergies: mockProfile.allergies,
        emergencyContacts: mockProfile.emergencyContacts,
        medications: mockProfile.medications,
        lastUpdated: new Date().toISOString(),
      })
    } catch (error) {
      console.error("Failed to load online profile:", error)
      loadOfflineProfile()
    }
  }

  const loadOfflineProfile = () => {
    const cachedData = offlineEmergencyService.getCachedEmergencyData(userHash)
    if (cachedData) {
      const offlineProfile: EmergencyProfile = {
        id: cachedData.id,
        name: cachedData.name,
        bloodGroup: cachedData.bloodGroup,
        allergies: cachedData.allergies,
        chronicConditions: [],
        medications: cachedData.medications,
        emergencyContacts: cachedData.emergencyContacts,
        criticalFlags: {
          unconscious: false,
          seizure: false,
          bleeding: false,
          breathing_difficulty: false,
          chest_pain: false,
        },
        autoSosEnabled: false,
        silentAlertEnabled: false,
        policeNotifyEnabled: false,
      }
      setProfile(offlineProfile)
    }
  }

  const triggerAutoSOS = async () => {
    if (!profile || !location) return

    setSosTriggered(true)
    setSOSProgress(0)

    const context: ScanContext = {
      location,
      timestamp: new Date().toISOString(),
      qrType,
      language,
      scannerInfo: {
        name: "Emergency Responder",
        organization: "Emergency Services",
        role: "First Responder",
      },
    }

    // Simulate SOS progress
    const progressInterval = setInterval(() => {
      setSOSProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 10
      })
    }, 200)

    try {
      const result = await autoSOSService.triggerAutoSOS(profile, context)
      console.log("Auto-SOS result:", result)
    } catch (error) {
      console.error("Auto-SOS failed:", error)
    }
  }

  const handleManualSOS = async () => {
    if (!profile) return
    await triggerAutoSOS()
  }

  const makeCall = (phoneNumber: string) => {
    window.open(`tel:${phoneNumber}`)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Alert className="max-w-md">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            {isOnline
              ? "Emergency profile not found. Please check the QR code."
              : "No cached emergency data available. Internet connection required."}
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  const t = multilingualService.getTranslations(language)

  return (
    <div className="min-h-screen bg-red-50">
      {/* Header */}
      <div className="bg-red-600 text-white p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">{t.emergency_header}</h1>
            <div className="flex items-center gap-2">
              {isOnline ? <Wifi className="h-5 w-5" /> : <WifiOff className="h-5 w-5" />}
              {silentAlert ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </div>
          </div>
          <p className="text-red-100 text-sm mt-1">
            {t.scan_time}: {new Date().toLocaleString()}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-4">
        {/* SOS Progress */}
        {sosTriggered && sosProgress < 100 && (
          <Card className="border-red-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-red-600 animate-pulse" />
                <div className="flex-1">
                  <p className="font-medium text-red-800">Sending Emergency Alerts...</p>
                  <Progress value={sosProgress} className="mt-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Critical Information */}
        <Card className="border-red-200 bg-red-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-red-800 flex items-center gap-2">
              <Heart className="h-5 w-5" />
              {t.critical_info}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-600">{profile.name}</p>
                <p className="text-2xl font-bold text-red-600">{profile.bloodGroup}</p>
                <p className="text-xs text-gray-500">{t.blood_group}</p>
              </div>
              <div className="text-right">
                <Badge className="bg-red-600 text-white text-lg px-3 py-1">EMERGENCY</Badge>
              </div>
            </div>

            {profile.allergies && (
              <Alert className="border-orange-200 bg-orange-50">
                <AlertTriangle className="h-4 w-4 text-orange-600" />
                <AlertDescription className="text-orange-800">
                  <strong>{t.allergies}:</strong> {profile.allergies}
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Emergency Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                {t.emergency_contacts}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {profile.emergencyContacts.map((contact, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{contact.name}</p>
                    <p className="text-sm text-gray-600">{contact.relation}</p>
                  </div>
                  <Button onClick={() => makeCall(contact.phone)} className="bg-green-600 hover:bg-green-700">
                    <Phone className="h-4 w-4 mr-1" />
                    {t.call_now}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Emergency Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                onClick={handleManualSOS}
                disabled={sosTriggered}
                className="w-full bg-red-600 hover:bg-red-700 text-lg py-3"
              >
                <AlertTriangle className="h-5 w-5 mr-2" />
                {t.send_sos}
              </Button>

              <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" size="sm" className="flex flex-col gap-1 h-16 bg-transparent">
                  <Building2 className="h-4 w-4" />
                  <span className="text-xs">{t.hospital_nearby}</span>
                </Button>
                <Button variant="outline" size="sm" className="flex flex-col gap-1 h-16 bg-transparent">
                  <Ambulance className="h-4 w-4" />
                  <span className="text-xs">{t.ambulance_nearby}</span>
                </Button>
                <Button variant="outline" size="sm" className="flex flex-col gap-1 h-16 bg-transparent">
                  <Shield className="h-4 w-4" />
                  <span className="text-xs">{t.police_nearby}</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Medical Information (Responder/Admin only) */}
        {(qrType === "responder" || qrType === "admin") && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Pill className="h-5 w-5" />
                {t.medical_conditions}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {profile.chronicConditions && profile.chronicConditions.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Chronic Conditions</h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.chronicConditions.map((condition, index) => (
                      <Badge key={index} variant="secondary" className="bg-yellow-100 text-yellow-800">
                        {condition}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {profile.medications && (
                <div>
                  <h4 className="font-medium mb-2">{t.medications}</h4>
                  <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">{profile.medications}</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Location Information */}
        {location && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                {t.location}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm">{location.address || "GPS Coordinates"}</p>
                <p className="text-xs text-gray-500">
                  {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                </p>
                <p className="text-xs text-gray-500">Accuracy: ±{location.accuracy || "Unknown"}m</p>
                <Button
                  variant="outline"
                  onClick={() => window.open(`https://maps.google.com/maps?q=${location.lat},${location.lng}`)}
                  className="w-full"
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Open in Maps
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Offline Mode Notice */}
        {!isOnline && (
          <Alert className="border-yellow-200 bg-yellow-50">
            <WifiOff className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              <strong>Offline Mode:</strong> Limited functionality available. Some features may not work until internet
              connection is restored.
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  )
}
