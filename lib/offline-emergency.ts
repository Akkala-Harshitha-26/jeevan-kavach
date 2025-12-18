interface CachedEmergencyData {
  id: string
  name: string
  bloodGroup: string
  allergies?: string
  emergencyContacts: Array<{
    name: string
    phone: string
    relation: string
    is_primary: boolean
  }>
  medications?: string
  lastUpdated: string
}

class OfflineEmergencyService {
  private readonly CACHE_KEY = "jeevan_kavach_emergency_cache"
  private readonly SCAN_QUEUE_KEY = "jeevan_kavach_scan_queue"

  async cacheEmergencyData(data: CachedEmergencyData): Promise<void> {
    try {
      const cache = this.getCache()
      cache[data.id] = data
      localStorage.setItem(this.CACHE_KEY, JSON.stringify(cache))
    } catch (error) {
      console.error("Failed to cache emergency data:", error)
    }
  }

  getCachedEmergencyData(userId: string): CachedEmergencyData | null {
    try {
      const cache = this.getCache()
      return cache[userId] || null
    } catch (error) {
      console.error("Failed to get cached emergency data:", error)
      return null
    }
  }

  private getCache(): Record<string, CachedEmergencyData> {
    try {
      const cached = localStorage.getItem(this.CACHE_KEY)
      return cached ? JSON.parse(cached) : {}
    } catch (error) {
      console.error("Failed to parse cache:", error)
      return {}
    }
  }

  queueScanForSync(scanData: any): void {
    try {
      const queue = this.getScanQueue()
      queue.push({
        ...scanData,
        queuedAt: new Date().toISOString(),
      })
      localStorage.setItem(this.SCAN_QUEUE_KEY, JSON.stringify(queue))
    } catch (error) {
      console.error("Failed to queue scan:", error)
    }
  }

  private getScanQueue(): any[] {
    try {
      const queue = localStorage.getItem(this.SCAN_QUEUE_KEY)
      return queue ? JSON.parse(queue) : []
    } catch (error) {
      console.error("Failed to get scan queue:", error)
      return []
    }
  }

  async syncQueuedScans(): Promise<void> {
    if (!navigator.onLine) return

    try {
      const queue = this.getScanQueue()
      if (queue.length === 0) return

      // In production, sync with Supabase
      console.log("Syncing queued scans:", queue)

      // Clear queue after successful sync
      localStorage.removeItem(this.SCAN_QUEUE_KEY)
    } catch (error) {
      console.error("Failed to sync queued scans:", error)
    }
  }

  isOfflineCapable(): boolean {
    return "serviceWorker" in navigator && "localStorage" in window
  }
}

export const offlineEmergencyService = new OfflineEmergencyService()
