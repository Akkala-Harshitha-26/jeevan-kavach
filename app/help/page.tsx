import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { HelpCircle, Phone, Mail, MessageCircle, QrCode, Shield, AlertTriangle, FileText, Search } from "lucide-react"

const faqs = [
  {
    category: "Getting Started",
    questions: [
      {
        q: "How do I create my JeevanKavach profile?",
        a: "Visit our registration page, fill in your personal and medical information, add emergency contacts, and generate your QR code. The process takes about 5 minutes.",
      },
      {
        q: "What information should I include in my profile?",
        a: "Include your blood group, known allergies, chronic medical conditions, current medications, emergency contacts, and insurance information. The more accurate information you provide, the better emergency responders can help you.",
      },
      {
        q: "How do I get my QR code?",
        a: "After completing your profile, your unique QR code is automatically generated. You can download it from your dashboard and print it or save it to your phone's lock screen.",
      },
    ],
  },
  {
    category: "Emergency Use",
    questions: [
      {
        q: "How does the QR code work in emergencies?",
        a: "Emergency responders scan your QR code with any smartphone camera. This instantly opens your emergency medical profile showing critical information like blood group, allergies, and emergency contacts.",
      },
      {
        q: "What happens when someone scans my QR code?",
        a: "The scan is logged with timestamp and location. Emergency responders see your critical medical information and can immediately contact your emergency contacts or access your health records.",
      },
      {
        q: "Can the SOS system work without internet?",
        a: "The SOS system requires internet connectivity to send alerts. However, your QR code contains basic information that can be accessed offline through cached data.",
      },
    ],
  },
  {
    category: "Privacy & Security",
    questions: [
      {
        q: "Who can access my medical information?",
        a: "Only verified emergency responders, medical personnel, and people you've designated as emergency contacts can access your information. All access is logged and monitored.",
      },
      {
        q: "How is my data protected?",
        a: "Your data is encrypted using industry-standard AES-256 encryption, stored on HIPAA-compliant servers, and protected by multiple layers of security. We follow strict medical data protection protocols.",
      },
      {
        q: "Can I control what information is shared?",
        a: "Yes, you can mark certain records as 'critical' for emergency access, while keeping other information private. You have full control over your data sharing preferences.",
      },
    ],
  },
  {
    category: "Health Records",
    questions: [
      {
        q: "What types of health records can I upload?",
        a: "You can upload prescriptions, lab reports, imaging scans, allergy reports, discharge summaries, vaccination records, and other medical documents in PDF, JPG, PNG, or DOC formats.",
      },
      {
        q: "Is there a limit to how many files I can upload?",
        a: "Each file must be under 10MB, and you can upload unlimited files. We recommend keeping your most critical and recent medical information updated.",
      },
      {
        q: "How do I organize my health records?",
        a: "Use our categorization system to tag records as prescriptions, lab reports, imaging, etc. Add notes and dates to make them easily searchable for emergency responders.",
      },
    ],
  },
]

const emergencyNumbers = [
  { service: "Police", number: "100", description: "For crime, accidents, and general emergencies" },
  { service: "Ambulance", number: "108", description: "For medical emergencies and patient transport" },
  { service: "Fire Department", number: "101", description: "For fire emergencies and rescue operations" },
  { service: "Disaster Management", number: "1078", description: "For natural disasters and major incidents" },
]

export default function HelpCenterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-100 p-4 rounded-full">
                <HelpCircle className="h-12 w-12 text-blue-600" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Help Center</h1>
            <p className="text-xl text-gray-600">Get help with JeevanKavach emergency services</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Search */}
              <Card className="shadow-lg border-0">
                <CardContent className="pt-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input placeholder="Search for help topics..." className="pl-10" />
                  </div>
                </CardContent>
              </Card>

              {/* FAQ Sections */}
              {faqs.map((section, sectionIndex) => (
                <Card key={sectionIndex} className="shadow-lg border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {section.category === "Getting Started" && <QrCode className="h-5 w-5 text-blue-600" />}
                      {section.category === "Emergency Use" && <AlertTriangle className="h-5 w-5 text-red-600" />}
                      {section.category === "Privacy & Security" && <Shield className="h-5 w-5 text-green-600" />}
                      {section.category === "Health Records" && <FileText className="h-5 w-5 text-purple-600" />}
                      {section.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {section.questions.map((faq, faqIndex) => (
                      <div key={faqIndex} className="border-b border-gray-100 pb-4 last:border-b-0">
                        <h4 className="font-semibold text-gray-900 mb-2">{faq.q}</h4>
                        <p className="text-gray-700 text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}

              {/* Contact Form */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5 text-blue-600" />
                    Still Need Help?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">Name</label>
                      <Input placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
                      <Input type="email" placeholder="your.email@example.com" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Subject</label>
                    <Input placeholder="Brief description of your issue" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Message</label>
                    <Textarea placeholder="Describe your issue in detail..." rows={4} />
                  </div>
                  <Button className="w-full">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Emergency Contact */}
              <Card className="shadow-lg border-0 bg-red-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-700">
                    <Phone className="h-5 w-5" />
                    Emergency Support
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-red-800 mb-2">24/7 Emergency Helpline</h4>
                    <a href="tel:+919876543210" className="text-red-600 font-mono text-lg hover:underline">
                      +91 98765 43210
                    </a>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-800 mb-2">Emergency Email</h4>
                    <a
                      href="mailto:emergency@jeevankavach.com"
                      className="text-red-600 hover:underline"
                    >
                      emergency@jeevankavach.com
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
