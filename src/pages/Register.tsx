import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { z } from "zod";
import { PawPrint, ArrowLeft } from "lucide-react";

const schema = z.object({
  username: z.string().trim().min(2).max(40),
  email: z.string().trim().email().max(255),
  password: z.string().min(6).max(72),
});

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ username, email, password });
    if (!parsed.success) return toast.error(parsed.error.issues[0].message);
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email, password,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
        data: { username },
      },
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Account created! Signing you in...");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="grid place-items-center p-6 order-2 lg:order-1">
        <form onSubmit={onSubmit} className="w-full max-w-md space-y-5">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Create Account</h1>
            <p className="mt-1 text-sm text-muted-foreground">Join Animal AI and start predicting.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input id="username" required value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <Button type="submit" className="w-full bg-gradient-primary" disabled={loading}>
            {loading ? "Creating..." : "Create Account"}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account? <Link to="/login" className="text-primary font-medium">Sign in</Link>
          </p>
        </form>
      </div>
      <div className="hidden lg:block bg-hero relative order-1 lg:order-2">
        <div className="absolute inset-0 grid place-items-center p-12">
          <div className="text-primary-foreground max-w-md">
            <PawPrint className="h-12 w-12" />
            <h2 className="mt-6 text-4xl font-bold leading-tight">Identify any animal in seconds</h2>
            <p className="mt-4 text-primary-foreground/80">Breed, age, habitat & lifespan — powered by AI vision.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
