import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Lock, Eye, FileText, Users, AlertTriangle } from "lucide-react"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-100 p-4 rounded-full">
                <Shield className="h-12 w-12 text-blue-600" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
            <p className="text-xl text-gray-600">Your medical privacy and data security are our highest priorities</p>
            <p className="text-sm text-gray-500 mt-2">Last updated: January 15, 2024</p>
          </div>

          <div className="space-y-8">
            {/* Data Collection */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  Information We Collect
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Personal Information</h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Full name, phone number, and emergency contacts</li>
                    <li>Medical information (blood group, allergies, conditions)</li>
                    <li>Insurance details and policy information</li>
                    <li>Location data during emergency situations</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Health Records</h4>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Medical documents uploaded by you</li>
                    <li>Prescription records and lab reports</li>
                    <li>Imaging scans and discharge summaries</li>
                    <li>Vaccination records and allergy reports</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Data Usage */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5 text-green-600" />
                  How We Use Your Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Emergency Response</h4>
                  <p className="text-gray-700">
                    Your information is primarily used to provide critical medical data to emergency responders,
                    hospitals, and authorized medical personnel during emergencies.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">SOS Alerts</h4>
                  <p className="text-gray-700">
                    We use your emergency contacts and location data to send immediate alerts during SOS situations,
                    ensuring rapid response and assistance.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Data Security */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5 text-red-600" />
                  Data Security & Encryption
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">Encryption</h4>
                    <p className="text-green-700 text-sm">
                      All data is encrypted at rest and in transit using industry-standard AES-256 encryption.
                    </p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">Access Control</h4>
                    <p className="text-blue-700 text-sm">
                      Strict role-based access ensures only authorized emergency personnel can view your data.
                    </p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-purple-800 mb-2">Audit Logs</h4>
                    <p className="text-purple-700 text-sm">
                      Every access to your data is logged and monitored for security and compliance.
                    </p>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-800 mb-2">HIPAA Compliance</h4>
                    <p className="text-orange-700 text-sm">
                      Our infrastructure meets HIPAA standards for medical data protection and privacy.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Sharing */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-600" />
                  Who Can Access Your Data
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="bg-red-100 p-2 rounded-full">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Emergency Responders</h4>
                      <p className="text-gray-700 text-sm">
                        Paramedics, doctors, and hospital staff can access critical medical information during
                        emergencies.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <Shield className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Verified Medical Personnel</h4>
                      <p className="text-gray-700 text-sm">
                        Only verified and authorized medical professionals with proper credentials.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-green-100 p-2 rounded-full">
                      <Users className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Your Emergency Contacts</h4>
                      <p className="text-gray-700 text-sm">
                        People you've designated as emergency contacts receive alerts but not full medical details.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Your Rights */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-indigo-600" />
                  Your Privacy Rights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span>
                      <strong>Access:</strong> You can view and download all your stored data at any time
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span>
                      <strong>Update:</strong> You can modify or update your information through your dashboard
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span>
                      <strong>Delete:</strong> You can request deletion of your account and all associated data
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span>
                      <strong>Audit:</strong> You can request access logs showing who viewed your data and when
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card className="shadow-lg border-0 bg-red-50">
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="font-semibold text-red-800 mb-2">Questions About Your Privacy?</h3>
                  <p className="text-red-700 mb-4">
                    Contact our privacy team for any questions or concerns about your data protection.
                  </p>
                  <div className="flex justify-center gap-4 text-sm">
                    <a href="mailto:privacy@jeevankavach.in" className="text-red-600 hover:underline">
                      privacy@jeevankavach.in
                    </a>
                    <span className="text-red-400">|</span>
                    <a href="tel:+919876543210" className="text-red-600 hover:underline">
                      +91 98765 43210
                    </a>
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
