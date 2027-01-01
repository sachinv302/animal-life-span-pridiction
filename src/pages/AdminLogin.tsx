import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Shield, ArrowLeft } from "lucide-react";

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

async function verifyAdminRole(userId: string) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", userId);
    if (!error) return data?.some((r) => r.role === "admin") ?? false;
    if (attempt === 3) throw error;
    await wait(650 * (attempt + 1));
  }
  return false;
}

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setLoading(false); return toast.error(error.message); }

    let isAdmin = false;
    try {
      isAdmin = await verifyAdminRole(data.user.id);
    } catch {
      setLoading(false);
      await supabase.auth.signOut();
      return toast.error("Could not verify admin access. Please try again.");
    }

    setLoading(false);
    if (!isAdmin) {
      await supabase.auth.signOut();
      return toast.error("Not an admin account.");
    }
    toast.success("Welcome, admin.");
    navigate("/admin");
  };

  return (
    <div className="min-h-screen grid place-items-center bg-hero p-6">
      <div className="absolute top-6 left-6">
        <Link to="/" className="text-primary-foreground/90 inline-flex items-center gap-2 hover:text-primary-foreground">
          <ArrowLeft className="h-4 w-4" /> Home
        </Link>
      </div>
      <form onSubmit={onSubmit} className="w-full max-w-md space-y-5 rounded-2xl bg-card p-8 shadow-elegant">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Admin Portal</h1>
            <p className="text-sm text-muted-foreground">Restricted access — admins only.</p>
          </div>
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
          {loading ? "Verifying..." : "Sign in as Admin"}
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Not an admin? <Link to="/login" className="text-primary font-medium">User login</Link>
        </p>
      </form>
    </div>
  );
}
