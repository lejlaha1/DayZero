import { createContext, useContext } from 'react'

// Shared between AuthProvider (which fills it in) and every component that reads it.
export const AuthContext = createContext(null)

// Who is logged in (if anyone), plus the actions for logging in and out.
export function useAuth() {
  return useContext(AuthContext)
}
