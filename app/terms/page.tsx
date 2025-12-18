import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, AlertTriangle, Shield, Users, Gavel } from "lucide-react"

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-100 p-4 rounded-full">
                <Gavel className="h-12 w-12 text-blue-600" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
            <p className="text-xl text-gray-600">
              Important terms and conditions for using JeevanKavach emergency services
            </p>
            <p className="text-sm text-gray-500 mt-2">Last updated: January 15, 2024</p>
          </div>

          <div className="space-y-8">
            {/* Service Description */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-blue-600" />
                  Service Description
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700">
                  JeevanKavach is an emergency medical identity system that provides critical health information to
                  emergency responders during medical emergencies. Our service includes:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>QR code-based emergency medical identity</li>
                  <li>Secure storage of medical records and health information</li>
                  <li>SOS alert system for emergency contacts</li>
                  <li>GPS location sharing during emergencies</li>
                  <li>Access portal for verified emergency responders</li>
                </ul>
              </CardContent>
            </Card>

            {/* User Responsibilities */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-green-600" />
                  User Responsibilities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Accurate Information</h4>
                  <p className="text-gray-700 mb-3">
                    You are responsible for providing accurate, complete, and up-to-date medical information. Inaccurate
                    information could compromise emergency medical care.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Account Security</h4>
                  <p className="text-gray-700 mb-3">
                    You must maintain the confidentiality of your account credentials and notify us immediately of any
                    unauthorized access.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">QR Code Management</h4>
                  <p className="text-gray-700">
                    You are responsible for keeping your QR code accessible and ensuring it's visible to emergency
                    responders when needed.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Use */}
            <Card className="shadow-lg border-0 border-l-4 border-l-red-500">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  Emergency Use Disclaimer
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-red-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-2">Important Notice</h4>
                  <p className="text-red-700 text-sm">
                    JeevanKavach is a supplementary emergency tool and should not replace standard emergency procedures.
                    Always call emergency services (100, 108, 101) first in case of emergencies.
                  </p>
                </div>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Our service depends on internet connectivity and device functionality</li>
                  <li>We cannot guarantee 100% system availability during emergencies</li>
                  <li>Emergency responders may not always have access to our system</li>
                  <li>Traditional medical identification methods should also be maintained</li>
                </ul>
              </CardContent>
            </Card>

            {/* Data Usage */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-purple-600" />
                  Data Usage and Sharing
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Emergency Access</h4>
                  <p className="text-gray-700 mb-3">
                    By using our service, you consent to authorized emergency responders accessing your medical
                    information during emergencies.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Responder Verification</h4>
                  <p className="text-gray-700 mb-3">
                    We verify emergency responders through institutional credentials, but cannot guarantee the identity
                    of every individual accessing your data.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Data Retention</h4>
                  <p className="text-gray-700">
                    Your data is retained as long as your account is active. You may request deletion at any time,
                    subject to legal and emergency access requirements.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Limitations */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-600" />
                  Service Limitations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-800 mb-2">Technical Limitations</h4>
                    <ul className="text-orange-700 text-sm space-y-1">
                      <li>• Internet connectivity required</li>
                      <li>• Device compatibility issues</li>
                      <li>• Server maintenance downtime</li>
                      <li>• QR code scanning failures</li>
                    </ul>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-yellow-800 mb-2">Medical Limitations</h4>
                    <ul className="text-yellow-700 text-sm space-y-1">
                      <li>• Not a substitute for medical care</li>
                      <li>• Information may be outdated</li>
                      <li>• Responder training variations</li>
                      <li>• Emergency situation constraints</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Liability */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gavel className="h-5 w-5 text-indigo-600" />
                  Liability and Indemnification
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Limitation of Liability</h4>
                  <p className="text-gray-700 mb-3">
                    JeevanKavach provides this service "as is" and cannot be held liable for medical decisions made
                    based on the information provided through our platform.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">User Indemnification</h4>
                  <p className="text-gray-700 mb-3">
                    Users agree to indemnify JeevanKavach against any claims arising from inaccurate information
                    provided or misuse of the service.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Emergency Services</h4>
                  <p className="text-gray-700">
                    We are not responsible for the actions or decisions of emergency responders, hospitals, or medical
                    personnel who access your information.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card className="shadow-lg border-0 bg-blue-50">
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="font-semibold text-blue-800 mb-2">Questions About These Terms?</h3>
                  <p className="text-blue-700 mb-4">
                    Contact our legal team for clarification on any terms or conditions.
                  </p>
                  <div className="flex justify-center gap-4 text-sm">
                    <a href="mailto:legal@jeevankavach.in" className="text-blue-600 hover:underline">
                      legal@jeevankavach.in
                    </a>
                    <span className="text-blue-400">|</span>
                    <a href="tel:+919876543210" className="text-blue-600 hover:underline">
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
