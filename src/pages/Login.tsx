import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { PawPrint, ArrowLeft } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Welcome back!");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:block bg-hero relative">
        <Link to="/" className="absolute top-6 left-6 text-primary-foreground/90 inline-flex items-center gap-2 hover:text-primary-foreground">
          <ArrowLeft className="h-4 w-4" /> Home
        </Link>
        <div className="absolute inset-0 grid place-items-center p-12">
          <div className="text-primary-foreground max-w-md">
            <PawPrint className="h-12 w-12" />
            <h2 className="mt-6 text-4xl font-bold leading-tight">Welcome back to Animal AI</h2>
            <p className="mt-4 text-primary-foreground/80">Sign in to upload images and view your prediction history.</p>
          </div>
        </div>
      </div>
      <div className="grid place-items-center p-6">
        <form onSubmit={onSubmit} className="w-full max-w-md space-y-5">
          <div>
            <h1 className="text-3xl font-bold">User Login</h1>
            <p className="mt-1 text-sm text-muted-foreground">Sign in to your Animal AI account.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <Button type="submit" className="w-full bg-gradient-primary" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            No account? <Link to="/register" className="text-primary font-medium">Register</Link>
            <span className="mx-2">·</span>
            <Link to="/admin/login" className="text-primary font-medium">Admin login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
