import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { GalleryVerticalEndIcon, Loader2 } from "lucide-react"
import { api } from "@/api"

export function SignupForm({
  className,
  onSuccess,
  onSwitchToLogin,
  ...props
}) {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("USER")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    try {
      await api.register({ username, email, password, role })
      if (onSuccess) onSuccess()
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <form onSubmit={handleSubmit}>
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="flex size-16 items-center justify-center rounded-xl overflow-hidden mb-2">
              <img src="/logo.png" alt="ChaiAuth Logo" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Join ChaiAuth</h1>
            <p className="text-sm text-muted-foreground">
              Join us today and explore all features
            </p>
          </div>
          
          {error && (
            <div className="p-3 text-sm font-medium text-destructive bg-destructive/10 rounded-lg">
              {error}
            </div>
          )}

          <Field>
            <FieldLabel htmlFor="reg-username">Username</FieldLabel>
            <Input 
              id="reg-username" 
              type="text" 
              placeholder="johndoe" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required 
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="reg-email">Email</FieldLabel>
            <Input 
              id="reg-email" 
              type="email" 
              placeholder="john@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </Field>
          
          <Field>
            <FieldLabel htmlFor="reg-password">Password</FieldLabel>
            <Input 
              id="reg-password" 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="reg-role">Role</FieldLabel>
            <select 
              id="reg-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="USER">User</option>
              <option value="ADMIN">Admin</option>
            </select>
          </Field>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Create Account
          </Button>

          <div className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <button 
              type="button"
              onClick={onSwitchToLogin}
              className="text-primary font-semibold hover:underline bg-transparent border-none p-0 cursor-pointer"
            >
              Sign in
            </button>
          </div>
        </FieldGroup>
      </form>
    </div>
  )
}
