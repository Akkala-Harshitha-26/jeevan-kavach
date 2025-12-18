import { locationService } from "./location-service"
import { multilingualService, type SupportedLanguage } from "./multilingual-service"

export interface EmergencyProfile {
  id: string
  name: string
  bloodGroup: string
  allergies?: string
  chronicConditions?: string[]
  medications?: string
  emergencyContacts: Array<{
    name: string
    phone: string
    relation: string
    is_primary: boolean
  }>
  criticalFlags: {
    unconscious: boolean
    seizure: boolean
    bleeding: boolean
    breathing_difficulty: boolean
    chest_pain: boolean
  }
  autoSosEnabled: boolean
  silentAlertEnabled: boolean
  policeNotifyEnabled: boolean
}

export interface ScanContext {
  location: {
    lat: number
    lng: number
    address?: string
    accuracy?: number
  }
  timestamp: string
  qrType: "public" | "responder" | "admin"
  language: SupportedLanguage
  scannerInfo?: {
    name: string
    organization?: string
    role?: string
  }
}

export interface EmergencyService {
  id: string
  name: string
  type: "hospital" | "ambulance" | "police" | "fire"
  phone: string
  address: string
  distance: number
  isAvailable: boolean
  specialties?: string[]
}

export interface SOSResult {
  alertId: string
  notificationsSent: Array<{
    recipient: string
    type: "sms" | "call" | "email"
    status: "sent" | "failed"
    timestamp: string
  }>
  nearbyServices: EmergencyService[]
  followUpScheduled: boolean
}

class AutoSOSService {
  private readonly FOLLOW_UP_DELAY = 30 * 60 * 1000 // 30 minutes

  async triggerAutoSOS(profile: EmergencyProfile, context: ScanContext): Promise<SOSResult> {
    console.log("🚨 Auto-SOS triggered for:", profile.name)

    const alertId = this.generateAlertId()
    const notifications: SOSResult["notificationsSent"] = []

    try {
      // 1. Send SMS to emergency contacts
      const contactNotifications = await this.notifyEmergencyContacts(profile, context)
      notifications.push(...contactNotifications)

      // 2. Find and notify nearby emergency services
      const nearbyServices = await this.findNearbyEmergencyServices(context.location)
      const serviceNotifications = await this.notifyEmergencyServices(nearbyServices, profile, context)
      notifications.push(...serviceNotifications)

      // 3. Notify police if enabled and critical
      if (profile.policeNotifyEnabled && this.isCriticalEmergency(profile)) {
        const policeNotifications = await this.notifyPolice(profile, context)
        notifications.push(...policeNotifications)
      }

      // 4. Schedule follow-up check
      const followUpScheduled = await this.scheduleFollowUp(profile, alertId)

      // 5. Log the emergency alert
      await this.logEmergencyAlert(alertId, profile, context, notifications)

      return {
        alertId,
        notificationsSent: notifications,
        nearbyServices,
        followUpScheduled,
      }
    } catch (error) {
      console.error("Auto-SOS failed:", error)
      throw error
    }
  }

  private async notifyEmergencyContacts(
    profile: EmergencyProfile,
    context: ScanContext,
  ): Promise<SOSResult["notificationsSent"]> {
    const notifications: SOSResult["notificationsSent"] = []
    const t = multilingualService.getTranslations(context.language)

    for (const contact of profile.emergencyContacts) {
      try {
        const message = this.createEmergencyMessage(profile, context, "emergency_contact")

        // Send SMS
        const smsResult = await this.sendSMS(contact.phone, message)
        notifications.push({
          recipient: `${contact.name} (${contact.relation})`,
          type: "sms",
          status: smsResult ? "sent" : "failed",
          timestamp: new Date().toISOString(),
        })

        // For primary contacts, also attempt a call
        if (contact.is_primary) {
          const callResult = await this.initiateEmergencyCall(contact.phone, profile, context)
          notifications.push({
            recipient: `${contact.name} (${contact.relation}) - Call`,
            type: "call",
            status: callResult ? "sent" : "failed",
            timestamp: new Date().toISOString(),
          })
        }
      } catch (error) {
        console.error(`Failed to notify ${contact.name}:`, error)
        notifications.push({
          recipient: `${contact.name} (${contact.relation})`,
          type: "sms",
          status: "failed",
          timestamp: new Date().toISOString(),
        })
      }
    }

    return notifications
  }

  private async findNearbyEmergencyServices(location: { lat: number; lng: number }): Promise<EmergencyService[]> {
    try {
      // In production, this would query the emergency_services table
      // For now, return mock data based on location
      const mockServices: EmergencyService[] = [
        {
          id: "1",
          name: "City General Hospital",
          type: "hospital",
          phone: "+91-11-26588500",
          address: "Main Road, City Center",
          distance: 2.5,
          isAvailable: true,
          specialties: ["emergency", "trauma", "cardiology"],
        },
        {
          id: "2",
          name: "Emergency Ambulance Service",
          type: "ambulance",
          phone: "108",
          address: "Emergency Services",
          distance: 1.2,
          isAvailable: true,
          specialties: ["basic_life_support", "advanced_life_support"],
        },
        {
          id: "3",
          name: "Local Police Station",
          type: "police",
          phone: "100",
          address: "Police Station Road",
          distance: 3.1,
          isAvailable: true,
        },
      ]

      return mockServices.sort((a, b) => a.distance - b.distance)
    } catch (error) {
      console.error("Failed to find nearby emergency services:", error)
      return []
    }
  }

  private async notifyEmergencyServices(
    services: EmergencyService[],
    profile: EmergencyProfile,
    context: ScanContext,
  ): Promise<SOSResult["notificationsSent"]> {
    const notifications: SOSResult["notificationsSent"] = []

    for (const service of services.slice(0, 3)) {
      // Notify top 3 closest services
      try {
        const message = this.createEmergencyMessage(profile, context, "emergency_service", service)

        const smsResult = await this.sendSMS(service.phone, message)
        notifications.push({
          recipient: `${service.name} (${service.type})`,
          type: "sms",
          status: smsResult ? "sent" : "failed",
          timestamp: new Date().toISOString(),
        })
      } catch (error) {
        console.error(`Failed to notify ${service.name}:`, error)
        notifications.push({
          recipient: `${service.name} (${service.type})`,
          type: "sms",
          status: "failed",
          timestamp: new Date().toISOString(),
        })
      }
    }

    return notifications
  }

  private async notifyPolice(profile: EmergencyProfile, context: ScanContext): Promise<SOSResult["notificationsSent"]> {
    const notifications: SOSResult["notificationsSent"] = []

    try {
      const policeMessage = this.createPoliceNotificationMessage(profile, context)

      // Send to emergency police number
      const smsResult = await this.sendSMS("100", policeMessage)
      notifications.push({
        recipient: "Police Control Room",
        type: "sms",
        status: smsResult ? "sent" : "failed",
        timestamp: new Date().toISOString(),
      })
    } catch (error) {
      console.error("Failed to notify police:", error)
      notifications.push({
        recipient: "Police Control Room",
        type: "sms",
        status: "failed",
        timestamp: new Date().toISOString(),
      })
    }

    return notifications
  }

  private createEmergencyMessage(
    profile: EmergencyProfile,
    context: ScanContext,
    recipientType: "emergency_contact" | "emergency_service",
    service?: EmergencyService,
  ): string {
    const t = multilingualService.getTranslations(context.language)
    const locationUrl = `https://maps.google.com/maps?q=${context.location.lat},${context.location.lng}`

    const criticalFlags = Object.entries(profile.criticalFlags)
      .filter(([_, value]) => value)
      .map(([key, _]) => key.replace("_", " ").toUpperCase())
      .join(", ")

    let message = `🚨 JEEVAN KAVACH EMERGENCY ALERT 🚨\n\n`
    message += `Patient: ${profile.name}\n`
    message += `Blood Group: ${profile.bloodGroup}\n`

    if (profile.allergies) {
      message += `⚠️ ALLERGIES: ${profile.allergies}\n`
    }

    if (criticalFlags) {
      message += `🚨 CRITICAL: ${criticalFlags}\n`
    }

    message += `\n📍 Location: ${locationUrl}\n`
    message += `🕐 Time: ${new Date(context.timestamp).toLocaleString()}\n`

    if (context.scannerInfo) {
      message += `👤 Scanned by: ${context.scannerInfo.name}\n`
    }

    if (recipientType === "emergency_contact") {
      message += `\nThis is an automated emergency alert from JeevanKavach. Please respond immediately.`
    } else if (recipientType === "emergency_service") {
      message += `\nEmergency medical assistance required. Patient QR code scanned.`
      if (service) {
        message += `\nService: ${service.name} (${service.distance}km away)`
      }
    }

    message += `\n\nReply SAFE if resolved, HELP if assistance needed.`

    return message
  }

  private createPoliceNotificationMessage(profile: EmergencyProfile, context: ScanContext): string {
    const locationUrl = `https://maps.google.com/maps?q=${context.location.lat},${context.location.lng}`

    let message = `🚨 JEEVAN KAVACH - CRITICAL MEDICAL EMERGENCY 🚨\n\n`
    message += `POLICE ASSISTANCE REQUESTED\n\n`
    message += `Patient: ${profile.name}\n`
    message += `Blood Group: ${profile.bloodGroup}\n`
    message += `📍 Location: ${locationUrl}\n`
    message += `🕐 Time: ${new Date(context.timestamp).toLocaleString()}\n`

    const criticalFlags = Object.entries(profile.criticalFlags)
      .filter(([_, value]) => value)
      .map(([key, _]) => key.replace("_", " ").toUpperCase())
      .join(", ")

    if (criticalFlags) {
      message += `🚨 CRITICAL CONDITIONS: ${criticalFlags}\n`
    }

    message += `\nImmediate police response may be required for medical emergency support.`

    return message
  }

  private async scheduleFollowUp(profile: EmergencyProfile, alertId: string): Promise<boolean> {
    try {
      // Schedule "Are you safe?" follow-up
      setTimeout(async () => {
        await this.sendFollowUpCheck(profile, alertId)
      }, this.FOLLOW_UP_DELAY)

      return true
    } catch (error) {
      console.error("Failed to schedule follow-up:", error)
      return false
    }
  }

  private async sendFollowUpCheck(profile: EmergencyProfile, alertId: string): Promise<void> {
    try {
      const primaryContact = profile.emergencyContacts.find((c) => c.is_primary)
      if (!primaryContact) return

      const message =
        `JeevanKavach Follow-up: Are you safe?\n\n` +
        `This is a follow-up to the emergency alert for ${profile.name}.\n\n` +
        `Reply:\n` +
        `SAFE - if the situation is resolved\n` +
        `HELP - if you still need assistance\n\n` +
        `If no response is received, emergency services will be re-contacted.`

      await this.sendSMS(primaryContact.phone, message)

      // Schedule re-escalation if no response
      setTimeout(
        async () => {
          await this.handleFollowUpResponse(profile, alertId, "NO_RESPONSE")
        },
        15 * 60 * 1000,
      ) // 15 minutes to respond
    } catch (error) {
      console.error("Failed to send follow-up check:", error)
    }
  }

  private async handleFollowUpResponse(
    profile: EmergencyProfile,
    alertId: string,
    response: "SAFE" | "HELP" | "NO_RESPONSE",
  ): Promise<void> {
    try {
      if (response === "HELP" || response === "NO_RESPONSE") {
        // Re-trigger emergency alerts
        console.log("Re-escalating emergency due to follow-up response:", response)

        // Send updated alerts to emergency services
        const location = await locationService.getCurrentLocation()
        if (location) {
          const context: ScanContext = {
            location,
            timestamp: new Date().toISOString(),
            qrType: "responder",
            language: "en",
          }

          const nearbyServices = await this.findNearbyEmergencyServices(location)
          await this.notifyEmergencyServices(nearbyServices, profile, context)
        }
      }

      // Log the follow-up response
      await this.logFollowUpResponse(alertId, response)
    } catch (error) {
      console.error("Failed to handle follow-up response:", error)
    }
  }

  private async sendSMS(phoneNumber: string, message: string): Promise<boolean> {
    try {
      // In production, integrate with SMS service (Twilio, AWS SNS, etc.)
      console.log(`📱 SMS to ${phoneNumber}:`, message)

      // Simulate SMS sending
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(Math.random() > 0.1) // 90% success rate simulation
        }, 1000)
      })
    } catch (error) {
      console.error("SMS sending failed:", error)
      return false
    }
  }

  private async initiateEmergencyCall(
    phoneNumber: string,
    profile: EmergencyProfile,
    context: ScanContext,
  ): Promise<boolean> {
    try {
      // In production, integrate with voice calling service
      console.log(`📞 Emergency call to ${phoneNumber} for ${profile.name}`)

      // For web app, we can only open the phone dialer
      if (typeof window !== "undefined") {
        window.open(`tel:${phoneNumber}`)
      }

      return true
    } catch (error) {
      console.error("Emergency call failed:", error)
      return false
    }
  }

  private isCriticalEmergency(profile: EmergencyProfile): boolean {
    const criticalFlags = profile.criticalFlags
    return (
      criticalFlags.unconscious ||
      criticalFlags.seizure ||
      criticalFlags.bleeding ||
      criticalFlags.breathing_difficulty ||
      criticalFlags.chest_pain
    )
  }

  private generateAlertId(): string {
    return `alert_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private async logEmergencyAlert(
    alertId: string,
    profile: EmergencyProfile,
    context: ScanContext,
    notifications: SOSResult["notificationsSent"],
  ): Promise<void> {
    try {
      // In production, save to emergency_alerts table
      const alertData = {
        id: alertId,
        user_id: profile.id,
        victim_name: profile.name,
        blood_group: profile.bloodGroup,
        allergies: profile.allergies,
        chronic_conditions: profile.chronicConditions,
        location_lat: context.location.lat,
        location_lng: context.location.lng,
        location_address: context.location.address,
        scanner_info: context.scannerInfo,
        qr_type: context.qrType,
        language: context.language,
        is_critical: this.isCriticalEmergency(profile),
        is_silent: profile.silentAlertEnabled,
        auto_triggered: true,
        contacts_notified: notifications.map((n) => n.recipient),
        notification_results: notifications,
        created_at: context.timestamp,
      }

      console.log("📝 Emergency alert logged:", alertData)
    } catch (error) {
      console.error("Failed to log emergency alert:", error)
    }
  }

  private async logFollowUpResponse(alertId: string, response: string): Promise<void> {
    try {
      // In production, update follow_up_checks table
      console.log(`📝 Follow-up response logged for ${alertId}:`, response)
    } catch (error) {
      console.error("Failed to log follow-up response:", error)
    }
  }
}

export const autoSOSService = new AutoSOSService()
