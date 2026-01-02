import { useState } from "react"
import { Menu, X, Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"
import { useNavigate } from "react-router-dom"
import { useAuth } from "@/hooks/useAuth"
import { signOut } from "firebase/auth"
import { auth } from "@/services/firebase"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const { user } = useAuth()
  const navigate = useNavigate()

  const preloadLogin = () => import("../pages/Login")
  const preloadRegister = () => import("../pages/Register")
  const preloadDashboard = () => import("../pages/Dashboard")

  function go(to) {
    setOpen(false)
    navigate(to)
  }

  async function handleLogout() {
    if (!auth) {
      go("/")
      return
    }
    await signOut(auth)
    go("/")
  }

  return (
    <nav className="border-b bg-background/80 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <button
            type="button"
            className="flex items-center gap-2 font-semibold"
            onClick={() => navigate("/")}
          >
            <img
              src="/logo.png"
              alt="Smart Incident logo"
              className="h-8 w-auto"
              loading="eager"
              decoding="async"
            />
            <span>Smart Incident</span>
          </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <Button
                variant="ghost"
                onMouseEnter={preloadDashboard}
                onFocus={preloadDashboard}
                onPointerDown={preloadDashboard}
                onClick={() => go("/dashboard")}
              >
                Dashboard
              </Button>
              <Button variant="ghost" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                onMouseEnter={preloadLogin}
                onFocus={preloadLogin}
                onPointerDown={preloadLogin}
                onClick={() => go("/login")}
              >
                Login
              </Button>
              <Button
                onMouseEnter={preloadRegister}
                onFocus={preloadRegister}
                onPointerDown={preloadRegister}
                onClick={() => go("/register")}
              >
                Sign Up
              </Button>
            </>
          )}

          <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun /> : <Moon />}
          </Button>
        </div>

        {/* Mobile toggle */}
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t px-6 py-4 space-y-3">
          {user ? (
            <>
              <Button
                variant="ghost"
                className="w-full"
                onMouseEnter={preloadDashboard}
                onFocus={preloadDashboard}
                onPointerDown={preloadDashboard}
                onClick={() => go("/dashboard")}
              >
                Dashboard
              </Button>
              <Button variant="ghost" className="w-full" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                className="w-full"
                onMouseEnter={preloadLogin}
                onFocus={preloadLogin}
                onPointerDown={preloadLogin}
                onClick={() => go("/login")}
              >
                Login
              </Button>
              <Button
                className="w-full"
                onMouseEnter={preloadRegister}
                onFocus={preloadRegister}
                onPointerDown={preloadRegister}
                onClick={() => go("/register")}
              >
                Sign Up
              </Button>
            </>
          )}

          <Button variant="ghost" className="w-full" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            Toggle Theme
          </Button>
        </div>
      )}
    </nav>
  )
}
