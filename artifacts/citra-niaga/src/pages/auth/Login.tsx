import { useState } from "react";
import { useLocation } from "wouter";
import { useLogin } from "@workspace/api-client-react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [, setLocation] = useLocation();
  const { refetch } = useAuth();
  const loginMutation = useLogin();
  const { toast } = useToast();
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await loginMutation.mutateAsync({ data: { username, password } });
      toast({ title: "Welcome back", description: "Logged in successfully." });
      // Force auth context to refresh and catch the new cookie
      window.location.href = "/admin"; 
    } catch (error) {
      toast({ 
        title: "Login Failed", 
        description: "Invalid credentials. Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side visual */}
      <div className="hidden lg:flex w-1/2 bg-primary relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-pattern mix-blend-overlay opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-banner.png`}
          alt="Citra Niaga"
          className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-50"
        />
        <div className="relative z-10 text-center text-white px-12">
          <div className="bg-white/20 p-4 rounded-2xl inline-block mb-6 backdrop-blur-md">
            <MapPin className="w-12 h-12" />
          </div>
          <h1 className="text-5xl font-serif font-bold mb-4">Citra Niaga</h1>
          <p className="text-xl text-white/80">Management Portal</p>
        </div>
      </div>

      {/* Right side form */}
      <div className="flex-1 flex items-center justify-center bg-background p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <div className="lg:hidden bg-primary text-primary-foreground p-3 rounded-xl inline-block mb-4">
              <MapPin className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Welcome Back</h2>
            <p className="text-muted-foreground mt-2">Enter your credentials to access the admin portal.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 rounded-3xl border border-border shadow-xl">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input 
                id="username" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="h-12 bg-background rounded-xl"
                placeholder="admin"
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
              </div>
              <div className="relative">
                <Input 
                  id="password" 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-12 bg-background rounded-xl pl-10"
                  placeholder="••••••••"
                />
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 rounded-xl text-base font-semibold shadow-lg hover:-translate-y-0.5 transition-all"
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? "Authenticating..." : "Sign In"}
            </Button>
          </form>
          
          <p className="text-center text-sm text-muted-foreground">
            &larr; <a href="/" className="hover:text-primary hover:underline">Return to public website</a>
          </p>
        </div>
      </div>
    </div>
  );
}
