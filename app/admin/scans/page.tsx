"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, Scan, AlertTriangle, MapPin, Clock, Search, Filter, Download, Eye, Phone } from "lucide-react"
import { createClient } from "@supabase/supabase-js"

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "your-supabase-url",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "your-supabase-anon-key",
)

interface ScanLog {
  id: string
  user_id: string
  scanned_by: string
  responder_organization?: string
  responder_role: string
  location_lat?: number
  location_lng?: number
  scan_timestamp: string
  user: {
    full_name: string
    phone: string
    blood_group: string
  }
}

export default function AdminScansPage() {
  const [scanLogs, setScanLogs] = useState<ScanLog[]>([])
  const [filteredLogs, setFilteredLogs] = useState<ScanLog[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("all")

  // Mock data for demo - in real app, this would come from Supabase
  const mockScanLogs: ScanLog[] = [
    {
      id: "1",
      user_id: "user_123",
      scanned_by: "Dr. Rajesh Gupta",
      responder_organization: "AIIMS Delhi",
      responder_role: "hospital",
      location_lat: 28.6139,
      location_lng: 77.209,
      scan_timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      user: {
        full_name: "Rahul Sharma",
        phone: "+91 9876543210",
        blood_group: "O+",
      },
    },
    {
      id: "2",
      user_id: "user_456",
      scanned_by: "Officer Kumar",
      responder_organization: "Delhi Traffic Police",
      responder_role: "police",
      location_lat: 28.5355,
      location_lng: 77.391,
      scan_timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      user: {
        full_name: "Priya Singh",
        phone: "+91 9876543211",
        blood_group: "A+",
      },
    },
    {
      id: "3",
      user_id: "user_789",
      scanned_by: "Ambulance Team Alpha",
      responder_organization: "Delhi Ambulance Service",
      responder_role: "ambulance",
      location_lat: 28.7041,
      location_lng: 77.1025,
      scan_timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      user: {
        full_name: "Amit Kumar",
        phone: "+91 9876543212",
        blood_group: "B+",
      },
    },
    {
      id: "4",
      user_id: "user_101",
      scanned_by: "Dr. Meera Patel",
      responder_organization: "Fortis Hospital",
      responder_role: "hospital",
      location_lat: 28.4595,
      location_lng: 77.0266,
      scan_timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      user: {
        full_name: "Sunita Reddy",
        phone: "+91 9876543213",
        blood_group: "AB+",
      },
    },
  ]

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setScanLogs(mockScanLogs)
      setFilteredLogs(mockScanLogs)
      setIsLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = scanLogs

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (log) =>
          log.user.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          log.scanned_by.toLowerCase().includes(searchTerm.toLowerCase()) ||
          log.responder_organization?.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Apply role filter
    if (roleFilter !== "all") {
      filtered = filtered.filter((log) => log.responder_role === roleFilter)
    }

    // Apply date filter
    if (dateFilter !== "all") {
      const now = new Date()
      const filterDate = new Date()

      switch (dateFilter) {
        case "today":
          filterDate.setHours(0, 0, 0, 0)
          break
        case "week":
          filterDate.setDate(now.getDate() - 7)
          break
        case "month":
          filterDate.setMonth(now.getMonth() - 1)
          break
      }

      filtered = filtered.filter((log) => new Date(log.scan_timestamp) >= filterDate)
    }

    setFilteredLogs(filtered)
  }, [scanLogs, searchTerm, roleFilter, dateFilter])

  const getRoleColor = (role: string) => {
    switch (role) {
      case "hospital":
        return "bg-blue-100 text-blue-800"
      case "ambulance":
        return "bg-green-100 text-green-800"
      case "police":
        return "bg-red-100 text-red-800"
      case "fire":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date()
    const scanTime = new Date(timestamp)
    const diffInMinutes = Math.floor((now.getTime() - scanTime.getTime()) / (1000 * 60))

    if (diffInMinutes < 60) {
      return `${diffInMinutes} min ago`
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)} hours ago`
    } else {
      return `${Math.floor(diffInMinutes / 1440)} days ago`
    }
  }

  const exportData = () => {
    const csvContent = [
      ["Timestamp", "Victim Name", "Blood Group", "Scanned By", "Organization", "Role", "Location"],
      ...filteredLogs.map((log) => [
        new Date(log.scan_timestamp).toLocaleString(),
        log.user.full_name,
        log.user.blood_group,
        log.scanned_by,
        log.responder_organization || "",
        log.responder_role,
        log.location_lat && log.location_lng
          ? `${log.location_lat.toFixed(4)}, ${log.location_lng.toFixed(4)}`
          : "Not available",
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `scan-logs-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading scan logs...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Scan Logs Management</h1>
            <p className="text-gray-600">Monitor and analyze emergency QR code scans</p>
          </div>
          <Button onClick={exportData} className="gap-2">
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Scans</p>
                  <p className="text-2xl font-bold text-blue-600">{scanLogs.length}</p>
                </div>
                <Scan className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Today's Scans</p>
                  <p className="text-2xl font-bold text-green-600">
                    {
                      scanLogs.filter(
                        (log) => new Date(log.scan_timestamp).toDateString() === new Date().toDateString(),
                      ).length
                    }
                  </p>
                </div>
                <Clock className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Unique Victims</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {new Set(scanLogs.map((log) => log.user_id)).size}
                  </p>
                </div>
                <Users className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Responders</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {new Set(scanLogs.map((log) => log.scanned_by)).size}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters & Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by name, responder, or organization..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Responder Role</label>
                <Select value={roleFilter} onValueChange={setRoleFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="hospital">Hospital Staff</SelectItem>
                    <SelectItem value="ambulance">Ambulance Service</SelectItem>
                    <SelectItem value="police">Police Officer</SelectItem>
                    <SelectItem value="fire">Fire Department</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Time Period</label>
                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">Last 7 Days</SelectItem>
                    <SelectItem value="month">Last 30 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Scan Logs Table */}
        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle>Recent Scan Activity</CardTitle>
            <CardDescription>
              Showing {filteredLogs.length} of {scanLogs.length} scan logs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredLogs.length === 0 ? (
                <div className="text-center py-8">
                  <Scan className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No scan logs found matching your criteria</p>
                </div>
              ) : (
                filteredLogs.map((log) => (
                  <div key={log.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="flex-shrink-0">
                          <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Users className="h-5 w-5 text-blue-600" />
                          </div>
                        </div>
                        <div>
                          <p className="font-semibold text-lg">{log.user.full_name}</p>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{log.user.blood_group}</Badge>
                            <span className="text-sm text-gray-600">{log.user.phone}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getRoleColor(log.responder_role)}>
                          {log.responder_role.charAt(0).toUpperCase() + log.responder_role.slice(1)}
                        </Badge>
                        <p className="text-sm text-gray-500 mt-1">{formatTimeAgo(log.scan_timestamp)}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">Scanned By</p>
                        <p className="font-medium">{log.scanned_by}</p>
                        {log.responder_organization && <p className="text-gray-600">{log.responder_organization}</p>}
                      </div>

                      <div>
                        <p className="text-gray-500">Location</p>
                        {log.location_lat && log.location_lng ? (
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-gray-400" />
                            <span>
                              {log.location_lat.toFixed(4)}, {log.location_lng.toFixed(4)}
                            </span>
                          </div>
                        ) : (
                          <span className="text-gray-400">Not available</span>
                        )}
                      </div>

                      <div>
                        <p className="text-gray-500">Timestamp</p>
                        <p className="font-medium">{new Date(log.scan_timestamp).toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 mt-4">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3 mr-1" />
                        View Details
                      </Button>
                      <Button size="sm" variant="outline">
                        <Phone className="h-3 w-3 mr-1" />
                        Contact Victim
                      </Button>
                      <Button size="sm" variant="outline">
                        <MapPin className="h-3 w-3 mr-1" />
                        View on Map
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
