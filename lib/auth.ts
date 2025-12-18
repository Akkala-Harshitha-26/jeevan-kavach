import { createClient } from "@supabase/supabase-js"
import type { User } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "your-supabase-url",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "your-supabase-anon-key",
)

export type UserRole = "victim" | "responder" | "admin" | "hospital"

export interface AuthUser extends User {
  role?: UserRole
  organization?: string
  verified?: boolean
}

export const auth = {
  // Sign up with role
  async signUp(email: string, password: string, role: UserRole, additionalData?: any) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role,
          organization: additionalData?.organization,
          verified: role === "victim" ? true : false, // Victims auto-verified, responders need approval
          ...additionalData,
        },
      },
    })
    return { data, error }
  },

  // Sign in
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { data, error }
  },

  // Sign out
  async signOut() {
    const { error } = await supabase.auth.signOut()
    return { error }
  },

  // Get current user with role
  async getCurrentUser(): Promise<AuthUser | null> {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) return null

    return {
      ...user,
      role: user.user_metadata?.role as UserRole,
      organization: user.user_metadata?.organization,
      verified: user.user_metadata?.verified,
    }
  },

  // Update user role (admin only)
  async updateUserRole(userId: string, role: UserRole, verified = false) {
    const { data, error } = await supabase.auth.admin.updateUserById(userId, {
      user_metadata: { role, verified },
    })
    return { data, error }
  },

  // Check if user has required role
  hasRole(user: AuthUser | null, allowedRoles: UserRole[]): boolean {
    if (!user || !user.role) return false
    return allowedRoles.includes(user.role)
  },

  // Check if responder is verified
  isVerified(user: AuthUser | null): boolean {
    if (!user) return false
    return user.role === "victim" || user.user_metadata?.verified === true
  },
}

export { supabase }
