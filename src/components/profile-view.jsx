import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Loader2, LogOut, Mail, User, Shield } from "lucide-react"

// I'll need to add Card and Avatar components since they are shadcn components
export function ProfileView({ user, onLogout, isLoading }) {
  if (!user) return null

  const initials = user.username?.substring(0, 2).toUpperCase() || "??"

  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/40 p-4">
      <Card className="w-full max-w-md shadow-lg border-primary/10">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-4">
            <Avatar className="h-24 w-24 border-4 border-background shadow-xl">
              <AvatarFallback className="bg-primary text-primary-foreground text-3xl font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
          </div>
          <CardTitle className="text-2xl">ChaiAuth Profile</CardTitle>
          <CardDescription>Welcome back, {user.username}! Redirecting you to ChaiTube...</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-6 text-center">
          <div className="flex justify-center mb-2">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
          <p className="text-sm text-muted-foreground">You will be redirected to https://chaitube.vercel.app/ in a moment.</p>
          
          <Button 
            variant="outline" 
            className="w-full mt-2" 
            onClick={() => window.location.href = "https://chaitube.vercel.app/"}
          >
            Go to ChaiTube Now
          </Button>

          <div className="grid gap-3 text-left pt-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-background border">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground font-medium uppercase">Email</p>
                <p className="text-sm font-semibold">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-background border">
              <User className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground font-medium uppercase">Username</p>
                <p className="text-sm font-semibold">{user.username}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-background border">
              <Shield className="h-5 w-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground font-medium uppercase">Role</p>
                <p className="text-sm font-semibold">{user.role}</p>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="pt-6">
          <Button 
            variant="destructive" 
            className="w-full" 
            onClick={onLogout}
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <LogOut className="mr-2 h-4 w-4" />}
            Logout
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
