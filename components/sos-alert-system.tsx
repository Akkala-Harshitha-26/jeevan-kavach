"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Phone, MapPin, Clock, CheckCircle, Loader2 } from "lucide-react"

interface SOSAlertProps {
  userData: {
    fullName: string
    phone: string
    emergencyContact1: { name: string; phone: string; relation: string }
    emergencyContact2: { name: string; phone: string; relation: string }
    location?: { lat: number; lng: number; address: string }
  }
  onAlertSent?: () => void
}

export default function SOSAlertSystem({ userData, onAlertSent }: SOSAlertProps) {
  const [alertStatus, setAlertStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [sentContacts, setSentContacts] = useState<string[]>([])

  const triggerSOS = async () => {
    setAlertStatus("sending")
    setSentContacts([])

    try {
      // Simulate sending SMS to emergency contacts
      const contacts = [userData.emergencyContact1, userData.emergencyContact2].filter((c) => c.phone)

      for (let i = 0; i < contacts.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate API delay
        setSentContacts((prev) => [...prev, contacts[i].phone])
      }

      // Simulate sending to nearest hospitals
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setSentContacts((prev) => [...prev, "Nearest Hospitals"])

      setAlertStatus("sent")
      onAlertSent?.()
    } catch (error) {
      setAlertStatus("error")
    }
  }

  const getLocationString = () => {
    if (userData.location) {
      return userData.location.address
    }
    return "Location being determined..."
  }

  return (
    <Card className="shadow-lg border-0 border-l-4 border-l-red-600">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-red-600">
          <AlertTriangle className="h-5 w-5" />
          Emergency SOS System
        </CardTitle>
        <CardDescription>Instantly notify emergency contacts and nearby hospitals</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Current Status */}
        <div className="bg-red-50 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-red-800">Emergency Alert Status</span>
            <Badge variant={alertStatus === "sent" ? "default" : alertStatus === "error" ? "destructive" : "secondary"}>
              {alertStatus === "idle" && "Ready"}
              {alertStatus === "sending" && "Sending..."}
              {alertStatus === "sent" && "Sent Successfully"}
              {alertStatus === "error" && "Failed"}
            </Badge>
          </div>

          {alertStatus === "sending" && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-red-700">
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending emergency alerts...
              </div>
              <div className="space-y-1">
                {sentContacts.map((contact, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs text-green-700">
                    <CheckCircle className="h-3 w-3" />
                    Alert sent to: {contact}
                  </div>
                ))}
              </div>
            </div>
          )}

          {alertStatus === "sent" && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-green-700">
                <CheckCircle className="h-4 w-4" />
                All emergency alerts sent successfully
              </div>
              <div className="text-xs text-gray-600">
                <Clock className="h-3 w-3 inline mr-1" />
                Sent at {new Date().toLocaleTimeString()}
              </div>
            </div>
          )}
        </div>

        {/* Alert Details */}
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-gray-600">Victim</label>
            <p className="font-semibold">{userData.fullName}</p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Location</label>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gray-500" />
              <p className="text-sm">{getLocationString()}</p>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Emergency Contacts to Notify</label>
            <div className="space-y-2 mt-1">
              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <div>
                  <p className="font-medium text-sm">{userData.emergencyContact1.name}</p>
                  <p className="text-xs text-gray-600">{userData.emergencyContact1.relation}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3 w-3 text-gray-500" />
                  <span className="text-sm font-mono">{userData.emergencyContact1.phone}</span>
                  {sentContacts.includes(userData.emergencyContact1.phone) && (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  )}
                </div>
              </div>

              {userData.emergencyContact2.phone && (
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium text-sm">{userData.emergencyContact2.name}</p>
                    <p className="text-xs text-gray-600">{userData.emergencyContact2.relation}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-3 w-3 text-gray-500" />
                    <span className="text-sm font-mono">{userData.emergencyContact2.phone}</span>
                    {sentContacts.includes(userData.emergencyContact2.phone) && (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* SOS Button */}
        <Button
          onClick={triggerSOS}
          disabled={alertStatus === "sending"}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3"
          size="lg"
        >
          {alertStatus === "sending" ? (
            <div className="flex items-center gap-2">
              <Loader2 className="h-5 w-5 animate-spin" />
              Sending Emergency Alerts...
            </div>
          ) : alertStatus === "sent" ? (
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Emergency Alerts Sent
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              TRIGGER SOS ALERT
            </div>
          )}
        </Button>

        {alertStatus === "sent" && (
          <div className="text-center">
            <Button
              variant="outline"
              onClick={() => {
                setAlertStatus("idle")
                setSentContacts([])
              }}
              className="text-sm"
            >
              Reset Alert System
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
