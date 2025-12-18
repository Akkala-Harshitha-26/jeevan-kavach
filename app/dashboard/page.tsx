"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  User,
  QrCode,
  Shield,
  Heart,
  Phone,
  FileText,
  Settings,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  Activity,
} from "lucide-react"
import Link from "next/link"
import LoadingSpinner from "@/components/loading-spinner"

interface UserData {
  id: string
  name: string
  email: string
  phone: string
  bloodGroup: string
  emergencyContacts: Array<{
    name: string
    phone: string
    relationship: string
  }>
  medicalConditions: string[]
  allergies: string[]
  medications: string[]
  profileComplete: number
  qrGenerated: boolean
  lastUpdated: string
}

export default function DashboardPage() {
  const [userData, setUserData] = useState<UserData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [recentActivity, setRecentActivity] = useState([
    { id: 1, action: "Profile Updated", time: "2 hours ago", type: "update" },
    { id: 2, action: "QR Code Generated", time: "1 day ago", type: "qr" },
    { id: 3, action: "Emergency Contact Added", time: "3 days ago", type: "contact" },
  ])

  useEffect(() => {
    // Simulate loading user data
    const loadUserData = async () => {
      setIsLoading(true)

      // Simulate API call
      setTimeout(() => {
        const mockUserData: UserData = {
          id: "user_123",
          name: "John Doe",
          email: "john.doe@example.com",
          phone: "+91 9876543210",
          bloodGroup: "O+",
          emergencyContacts: [
            { name: "Jane Doe", phone: "+91 9876543211", relationship: "Spouse" },
            { name: "Dr. Smith", phone: "+91 9876543212", relationship: "Doctor" },
          ],
          medicalConditions: ["Diabetes", "Hypertension"],
          allergies: ["Penicillin", "Peanuts"],
          medications: ["Metformin", "Lisinopril"],
          profileComplete: 85,
          qrGenerated: true,
          lastUpdated: "2024-01-15",
        }

        setUserData(mockUserData)
        setIsLoading(false)
      }, 1000)
    }

    loadUserData()
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  if (!userData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Alert className="max-w-md">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>Unable to load user data. Please try refreshing the page.</AlertDescription>
        </Alert>
      </div>
    )
  }

  const getProfileCompletionColor = (percentage: number) => {
    if (percentage >= 80) return "bg-green-500"
    if (percentage >= 60) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "update":
        return <Settings className="h-4 w-4" />
      case "qr":
        return <QrCode className="h-4 w-4" />
      case "contact":
        return <Users className="h-4 w-4" />
      default:
        return <Activity className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {userData.name}</p>
        </div>

        {/* Profile Completion Alert */}
        {userData.profileComplete < 100 && (
          <Alert className="mb-6 border-yellow-200 bg-yellow-50">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              Your profile is {userData.profileComplete}% complete.
              <Link href="/register" className="font-medium underline ml-1">
                Complete your profile
              </Link>{" "}
              to ensure emergency responders have all necessary information.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Profile Overview
                </CardTitle>
                <CardDescription>Your emergency profile information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Profile Completion</span>
                  <span className="text-sm text-gray-600">{userData.profileComplete}%</span>
                </div>
                <Progress value={userData.profileComplete} className="h-2" />

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Blood Group</p>
                    <p className="text-lg font-semibold text-red-600">{userData.bloodGroup}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Emergency Contacts</p>
                    <p className="text-lg font-semibold">{userData.emergencyContacts.length}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Medical Conditions</p>
                    <p className="text-lg font-semibold">{userData.medicalConditions.length}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Known Allergies</p>
                    <p className="text-lg font-semibold">{userData.allergies.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Manage your emergency profile</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Link href="/register">
                    <Button variant="outline" className="w-full h-20 flex flex-col gap-2 bg-transparent">
                      <User className="h-6 w-6" />
                      <span className="text-xs">Update Profile</span>
                    </Button>
                  </Link>

                  <Link href="/qr-generator">
                    <Button variant="outline" className="w-full h-20 flex flex-col gap-2 bg-transparent">
                      <QrCode className="h-6 w-6" />
                      <span className="text-xs">Generate QR</span>
                    </Button>
                  </Link>

                  <Link href="/health-records">
                    <Button variant="outline" className="w-full h-20 flex flex-col gap-2 bg-transparent">
                      <FileText className="h-6 w-6" />
                      <span className="text-xs">Health Records</span>
                    </Button>
                  </Link>

                  <Button variant="outline" className="w-full h-20 flex flex-col gap-2 bg-transparent">
                    <Shield className="h-6 w-6" />
                    <span className="text-xs">Privacy Settings</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Medical Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  Medical Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Medical Conditions</h4>
                  <div className="flex flex-wrap gap-2">
                    {userData.medicalConditions.map((condition, index) => (
                      <Badge key={index} variant="secondary" className="bg-red-100 text-red-800">
                        {condition}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Allergies</h4>
                  <div className="flex flex-wrap gap-2">
                    {userData.allergies.map((allergy, index) => (
                      <Badge key={index} variant="secondary" className="bg-orange-100 text-orange-800">
                        {allergy}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Current Medications</h4>
                  <div className="flex flex-wrap gap-2">
                    {userData.medications.map((medication, index) => (
                      <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800">
                        {medication}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* QR Code Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="h-5 w-5" />
                  QR Code Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-4">
                  {userData.qrGenerated ? (
                    <>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-green-700 font-medium">Active</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-5 w-5 text-yellow-500" />
                      <span className="text-yellow-700 font-medium">Not Generated</span>
                    </>
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  {userData.qrGenerated
                    ? "Your QR code is active and ready for emergency use."
                    : "Generate your QR code to enable emergency access to your profile."}
                </p>
                <Link href="/qr-generator">
                  <Button className="w-full" variant={userData.qrGenerated ? "outline" : "default"}>
                    {userData.qrGenerated ? "View QR Code" : "Generate QR Code"}
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Emergency Contacts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Emergency Contacts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {userData.emergencyContacts.map((contact, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-sm">{contact.name}</p>
                        <p className="text-xs text-gray-600">{contact.relationship}</p>
                      </div>
                      <p className="text-sm font-mono">{contact.phone}</p>
                    </div>
                  ))}
                </div>
                <Link href="/register">
                  <Button variant="outline" className="w-full mt-4 bg-transparent">
                    Manage Contacts
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-3">
                      <div className="p-2 bg-gray-100 rounded-full">{getActivityIcon(activity.type)}</div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-gray-600">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
