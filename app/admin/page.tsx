"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Scan, AlertTriangle, Activity, TrendingUp, MapPin, Phone, Shield } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

// Mock data for dashboard
const stats = {
  totalUsers: 10247,
  activeUsers: 8934,
  totalScans: 1523,
  emergencyAlerts: 89,
  responseTime: "2.3 min",
  successRate: "98.7%",
}

// Add new stats for comprehensive tracking
const detailedStats = {
  ...stats,
  newRegistrationsToday: 47,
  activeScansLast24h: 156,
  averageResponseTime: "2.3 min",
  systemUptime: "99.97%",
  partneredHospitals: 247,
  verifiedResponders: 1834,
}

// Add real-time activity feed
const recentActivity = [
  {
    id: 1,
    type: "registration",
    message: "New user registered: Anita Sharma",
    time: "2 min ago",
    location: "Mumbai, MH",
  },
  {
    id: 2,
    type: "scan",
    message: "QR scanned by Dr. Rajesh (AIIMS Delhi)",
    time: "5 min ago",
    location: "New Delhi, DL",
  },
  {
    id: 3,
    type: "sos",
    message: "SOS Alert triggered - Victim: Rohit Kumar",
    time: "12 min ago",
    location: "Bangalore, KA",
  },
  {
    id: 4,
    type: "responder",
    message: "New responder verified: Fortis Hospital Gurgaon",
    time: "18 min ago",
    location: "Gurgaon, HR",
  },
]

const scanData = [
  { name: "Mon", scans: 45, alerts: 3 },
  { name: "Tue", scans: 52, alerts: 5 },
  { name: "Wed", scans: 38, alerts: 2 },
  { name: "Thu", scans: 61, alerts: 7 },
  { name: "Fri", scans: 73, alerts: 4 },
  { name: "Sat", scans: 89, alerts: 8 },
  { name: "Sun", scans: 67, alerts: 6 },
]

const bloodGroupData = [
  { name: "O+", value: 35, color: "#ef4444" },
  { name: "A+", value: 28, color: "#f97316" },
  { name: "B+", value: 18, color: "#eab308" },
  { name: "AB+", value: 12, color: "#22c55e" },
  { name: "Others", value: 7, color: "#6366f1" },
]

const recentAlerts = [
  {
    id: 1,
    name: "Rahul Sharma",
    location: "Connaught Place, Delhi",
    time: "2 min ago",
    status: "Active",
    bloodGroup: "O+",
  },
  {
    id: 2,
    name: "Priya Singh",
    location: "MG Road, Bangalore",
    time: "15 min ago",
    status: "Resolved",
    bloodGroup: "A+",
  },
  {
    id: 3,
    name: "Amit Kumar",
    location: "Marine Drive, Mumbai",
    time: "32 min ago",
    status: "In Progress",
    bloodGroup: "B+",
  },
]

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">JeevanKavach Admin Dashboard</h1>
            <p className="text-gray-600">Real-time emergency response monitoring</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-green-800 font-medium">System Online</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
          <Card className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.totalUsers.toLocaleString()}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Users</p>
                  <p className="text-2xl font-bold text-green-600">{stats.activeUsers.toLocaleString()}</p>
                </div>
                <Activity className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Scans</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.totalScans.toLocaleString()}</p>
                </div>
                <Scan className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Emergency Alerts</p>
                  <p className="text-2xl font-bold text-red-600">{stats.emergencyAlerts}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Response</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.responseTime}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Success Rate</p>
                  <p className="text-2xl font-bold text-green-600">{stats.successRate}</p>
                </div>
                <Shield className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Charts Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Scan Activity Chart */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle>Weekly Scan Activity</CardTitle>
                <CardDescription>QR code scans and emergency alerts over the past week</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={scanData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="scans" stroke="#8884d8" strokeWidth={2} />
                    <Line type="monotone" dataKey="alerts" stroke="#ef4444" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Blood Group Distribution */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle>Blood Group Distribution</CardTitle>
                <CardDescription>Distribution of registered users by blood group</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={bloodGroupData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {bloodGroupData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>

                  <div className="space-y-4">
                    {bloodGroupData.map((group, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: group.color }} />
                          <span className="font-medium">{group.name}</span>
                        </div>
                        <span className="text-gray-600">{group.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Alerts */}
          <div className="space-y-8">
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  Recent Emergency Alerts
                </CardTitle>
                <CardDescription>Latest emergency responses and their status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentAlerts.map((alert) => (
                  <div key={alert.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold">{alert.name}</p>
                        <p className="text-sm text-gray-600 flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {alert.location}
                        </p>
                      </div>
                      <Badge
                        variant={
                          alert.status === "Active"
                            ? "destructive"
                            : alert.status === "In Progress"
                              ? "default"
                              : "secondary"
                        }
                      >
                        {alert.status}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{alert.bloodGroup}</Badge>
                        <span className="text-xs text-gray-500">{alert.time}</span>
                      </div>
                      <Button size="sm" variant="outline">
                        <Phone className="h-3 w-3 mr-1" />
                        Contact
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* System Status */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Database</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-green-600">Online</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>SMS Gateway</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-green-600">Active</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>Maps API</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-green-600">Connected</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span>Health API</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm text-yellow-600">Limited</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Export User Data
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Generate Reports
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  System Maintenance
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Send Broadcast Alert
                </Button>
              </CardContent>
            </Card>

            {/* Real-time Activity Feed */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-green-600" />
                  Live Activity Feed
                </CardTitle>
                <CardDescription>Real-time system activity and alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div
                      className={`h-2 w-2 rounded-full mt-2 ${
                        activity.type === "sos"
                          ? "bg-red-500"
                          : activity.type === "scan"
                            ? "bg-blue-500"
                            : activity.type === "registration"
                              ? "bg-green-500"
                              : "bg-purple-500"
                      }`}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.message}</p>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs text-gray-500">{activity.location}</span>
                        <span className="text-xs text-gray-400">{activity.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* System Health */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle>System Health Monitor</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">API Response Time</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: "85%" }} />
                      </div>
                      <span className="text-xs text-green-600">85ms</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Database Load</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "60%" }} />
                      </div>
                      <span className="text-xs text-yellow-600">60%</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">SMS Gateway</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: "95%" }} />
                      </div>
                      <span className="text-xs text-green-600">95%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
