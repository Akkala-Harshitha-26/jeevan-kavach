import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "your-supabase-url",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "your-supabase-anon-key",
)

export interface LocationData {
  lat: number
  lng: number
  address?: string
  accuracy?: number
}

export interface EmergencyContact {
  name: string
  phone: string
  relation: string
  is_primary: boolean
}

export interface SOSAlertData {
  victimName: string
  bloodGroup: string
  allergies?: string
  chronicConditions?: string[]
  emergencyContacts: EmergencyContact[]
  location: LocationData
  scannerInfo?: {
    name?: string
    organization?: string
    role?: string
  }
}

class SMSService {
  private async sendSMSViaEdgeFunction(to: string, message: string) {
    try {
      const { data, error } = await supabase.functions.invoke("send-sms", {
        body: {
          to,
          message,
          priority: "high",
        },
      })

      if (error) throw error
      return { success: true, data }
    } catch (error) {
      console.error("SMS sending failed:", error)
      return { success: false, error }
    }
  }

  private generateGoogleMapsLink(location: LocationData): string {
    return `https://maps.google.com/maps?q=${location.lat},${location.lng}&z=16`
  }

  private generateEmergencyMessage(alertData: SOSAlertData): string {
    const { victimName, bloodGroup, allergies, location, scannerInfo } = alertData
    const mapsLink = this.generateGoogleMapsLink(location)

    return `🚨 JEEVAN KAVACH EMERGENCY ALERT 🚨

VICTIM: ${victimName}
BLOOD GROUP: ${bloodGroup}
${allergies ? `ALLERGIES: ${allergies}` : ""}

📍 LOCATION: ${location.address || "GPS Coordinates"}
🗺️ MAPS: ${mapsLink}

${scannerInfo?.name ? `RESPONDER: ${scannerInfo.name}` : ""}
${scannerInfo?.organization ? `ORG: ${scannerInfo.organization}` : ""}

⏰ TIME: ${new Date().toLocaleString()}

This is an automated emergency alert. Please respond immediately.`
  }

  private generateHospitalMessage(alertData: SOSAlertData): string {
    const { victimName, bloodGroup, allergies, chronicConditions, location } = alertData
    const mapsLink = this.generateGoogleMapsLink(location)

    return `🏥 HOSPITAL EMERGENCY DISPATCH 🏥

PATIENT: ${victimName}
BLOOD TYPE: ${bloodGroup}
${allergies ? `ALLERGIES: ${allergies}` : ""}
${chronicConditions?.length ? `CONDITIONS: ${chronicConditions.join(", ")}` : ""}

📍 LOCATION: ${location.address || `${location.lat}, ${location.lng}`}
🗺️ NAVIGATE: ${mapsLink}

ACCURACY: ±${location.accuracy || "Unknown"}m
TIME: ${new Date().toLocaleString()}

IMMEDIATE MEDICAL ATTENTION REQUIRED`
  }

  async sendSOSAlert(alertData: SOSAlertData): Promise<{
    success: boolean
    results: Array<{ contact: string; success: boolean; error?: string }>
    alertId?: string
  }> {
    const results: Array<{ contact: string; success: boolean; error?: string }> = []

    try {
      // Create emergency alert record
      const { data: alertRecord, error: alertError } = await supabase
        .from("emergency_alerts")
        .insert([
          {
            victim_name: alertData.victimName,
            blood_group: alertData.bloodGroup,
            allergies: alertData.allergies,
            chronic_conditions: alertData.chronicConditions,
            location_lat: alertData.location.lat,
            location_lng: alertData.location.lng,
            location_address: alertData.location.address,
            scanner_info: alertData.scannerInfo,
            status: "active",
            created_at: new Date().toISOString(),
          },
        ])
        .select()
        .single()

      if (alertError) {
        console.error("Failed to create alert record:", alertError)
      }

      const emergencyMessage = this.generateEmergencyMessage(alertData)
      const hospitalMessage = this.generateHospitalMessage(alertData)

      // Send to emergency contacts
      for (const contact of alertData.emergencyContacts) {
        const result = await this.sendSMSViaEdgeFunction(contact.phone, emergencyMessage)
        results.push({
          contact: `${contact.name} (${contact.phone})`,
          success: result.success,
          error: result.error?.message,
        })

        // Add small delay to prevent rate limiting
        await new Promise((resolve) => setTimeout(resolve, 500))
      }

      // Send to pre-configured emergency services
      const emergencyServices = [
        { name: "Emergency Ambulance", phone: "+91-108" },
        { name: "Police Emergency", phone: "+91-100" },
        { name: "Fire Emergency", phone: "+91-101" },
      ]

      for (const service of emergencyServices) {
        const result = await this.sendSMSViaEdgeFunction(service.phone, hospitalMessage)
        results.push({
          contact: service.name,
          success: result.success,
          error: result.error?.message,
        })

        await new Promise((resolve) => setTimeout(resolve, 500))
      }

      // Update alert record with results
      if (alertRecord) {
        await supabase
          .from("emergency_alerts")
          .update({
            contacts_notified: results.filter((r) => r.success).map((r) => r.contact),
            notification_results: results,
          })
          .eq("id", alertRecord.id)
      }

      return {
        success: results.some((r) => r.success),
        results,
        alertId: alertRecord?.id,
      }
    } catch (error) {
      console.error("SOS Alert failed:", error)
      return {
        success: false,
        results: [
          {
            contact: "System Error",
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
          },
        ],
      }
    }
  }

  async getNearbyHospitals(location: LocationData): Promise<
    Array<{
      name: string
      phone: string
      address: string
      distance: number
    }>
  > {
    // In a real implementation, this would query a hospitals database
    // For demo, return mock nearby hospitals
    return [
      {
        name: "AIIMS Emergency",
        phone: "+91-11-26588500",
        address: "Ansari Nagar, New Delhi",
        distance: 2.5,
      },
      {
        name: "Fortis Hospital",
        phone: "+91-11-47135000",
        address: "Sector 62, Noida",
        distance: 5.2,
      },
      {
        name: "Max Hospital",
        phone: "+91-11-26925858",
        address: "Saket, New Delhi",
        distance: 7.8,
      },
    ]
  }
}

export const smsService = new SMSService()
