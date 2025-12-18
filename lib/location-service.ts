export interface LocationData {
  lat: number
  lng: number
  address?: string
  accuracy?: number
  timestamp: number
}

export interface LocationError {
  code: number
  message: string
}

class LocationService {
  private watchId: number | null = null

  async getCurrentLocation(): Promise<LocationData> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation is not supported by this browser"))
        return
      }

      const options: PositionOptions = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000, // 1 minute
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const locationData: LocationData = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: Date.now(),
          }

          // Try to get address from coordinates
          try {
            const address = await this.reverseGeocode(locationData.lat, locationData.lng)
            locationData.address = address
          } catch (error) {
            console.warn("Reverse geocoding failed:", error)
          }

          resolve(locationData)
        },
        (error) => {
          const locationError: LocationError = {
            code: error.code,
            message: this.getErrorMessage(error.code),
          }
          reject(locationError)
        },
        options,
      )
    })
  }

  async reverseGeocode(lat: number, lng: number): Promise<string> {
    try {
      // Using a free geocoding service (in production, use Google Maps API)
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`,
      )

      if (!response.ok) {
        throw new Error("Geocoding service unavailable")
      }

      const data = await response.json()

      if (data.locality && data.principalSubdivision) {
        return `${data.locality}, ${data.principalSubdivision}, ${data.countryName}`
      } else if (data.city && data.principalSubdivision) {
        return `${data.city}, ${data.principalSubdivision}, ${data.countryName}`
      } else {
        return `${lat.toFixed(4)}, ${lng.toFixed(4)}`
      }
    } catch (error) {
      console.error("Reverse geocoding failed:", error)
      return `${lat.toFixed(4)}, ${lng.toFixed(4)}`
    }
  }

  startWatchingLocation(callback: (location: LocationData) => void): void {
    if (!navigator.geolocation) {
      throw new Error("Geolocation is not supported")
    }

    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 30000, // 30 seconds
    }

    this.watchId = navigator.geolocation.watchPosition(
      async (position) => {
        const locationData: LocationData = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: Date.now(),
        }

        try {
          const address = await this.reverseGeocode(locationData.lat, locationData.lng)
          locationData.address = address
        } catch (error) {
          console.warn("Reverse geocoding failed:", error)
        }

        callback(locationData)
      },
      (error) => {
        console.error("Location watching failed:", error)
      },
      options,
    )
  }

  stopWatchingLocation(): void {
    if (this.watchId !== null) {
      navigator.geolocation.clearWatch(this.watchId)
      this.watchId = null
    }
  }

  private getErrorMessage(code: number): string {
    switch (code) {
      case 1:
        return "Location access denied by user"
      case 2:
        return "Location information unavailable"
      case 3:
        return "Location request timeout"
      default:
        return "Unknown location error"
    }
  }

  generateGoogleMapsUrl(lat: number, lng: number): string {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
  }

  generateAppleMapsUrl(lat: number, lng: number): string {
    return `http://maps.apple.com/?q=${lat},${lng}&z=16`
  }

  calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371 // Earth's radius in kilometers
    const dLat = this.toRadians(lat2 - lat1)
    const dLng = this.toRadians(lng2 - lng1)

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) * Math.cos(this.toRadians(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2)

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return R * c
  }

  private toRadians(degrees: number): number {
    return degrees * (Math.PI / 180)
  }
}

export const locationService = new LocationService()
