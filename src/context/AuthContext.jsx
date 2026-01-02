import { useEffect, useState } from "react"
import { auth } from '../services/firebase'
import { AuthContext } from "./auth-context"

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    if (!auth) {
      return
    }

    const unsub = auth.onAuthStateChanged(user => {
      setUser(user)
    })
    return unsub
  }, [])

  return <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>
}
