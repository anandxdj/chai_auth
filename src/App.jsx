import { useState, useEffect } from "react"
import { LoginForm } from "@/components/login-form"
import { SignupForm } from "@/components/signup-form"
import { ProfileView } from "@/components/profile-view"
import { api } from "@/api"
import { Loader2 } from "lucide-react"

export default function App() {
  const [user, setUser] = useState(null)
  const [view, setView] = useState("loading") // loading, login, signup, profile
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await api.getCurrentUser()
      if (response.data) {
        setUser(response.data)
        setView("profile")
      } else {
        setView("login")
      }
    } catch (err) {
      setView("login")
    }
  }

  const handleLoginSuccess = (userData) => {
    setUser(userData)
    setView("profile")
    // Redirect to ChaiTube after a short delay to show the profile or immediately
    setTimeout(() => {
      window.location.href = "https://chaitube.vercel.app/"
    }, 1500)
  }

  const handleSignupSuccess = () => {
    setView("login")
  }

  const handleLogout = async () => {
    setIsLoading(true)
    try {
      await api.logout()
      setUser(null)
      setView("login")
    } catch (err) {
      console.error("Logout failed", err)
    } finally {
      setIsLoading(false)
    }
  }

  if (view === "loading") {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse font-medium">Loading your session...</p>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {view === "login" && (
        <div className="flex items-center justify-center min-h-screen p-4">
          <LoginForm 
            className="w-full max-w-sm" 
            onSuccess={handleLoginSuccess}
            onSwitchToSignup={() => setView("signup")}
          />
        </div>
      )}
      
      {view === "signup" && (
        <div className="flex items-center justify-center min-h-screen p-4">
          <SignupForm 
            className="w-full max-w-sm" 
            onSuccess={handleSignupSuccess}
            onSwitchToLogin={() => setView("login")}
          />
        </div>
      )}

      {view === "profile" && (
        <ProfileView 
          user={user} 
          onLogout={handleLogout} 
          isLoading={isLoading}
        />
      )}
    </main>
  )
}
