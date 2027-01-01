import { Link, useNavigate } from "react-router-dom";
import { PawPrint, LogOut, LayoutDashboard, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

export const SiteHeader = () => {
  const { user, role, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary shadow-glow group-hover:scale-105 transition-transform">
            <PawPrint className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight">Animal<span className="text-gradient">AI</span></span>
        </Link>

        <nav className="flex items-center gap-2">
          {!user && (
            <>
              <Button variant="ghost" onClick={() => navigate("/login")}>User Login</Button>
              <Button variant="outline" onClick={() => navigate("/admin/login")} className="gap-2">
                <Shield className="h-4 w-4" /> Admin
              </Button>
              <Button onClick={() => navigate("/register")} className="bg-gradient-primary shadow-elegant">Get Started</Button>
            </>
          )}
          {user && (
            <>
              <Button variant="ghost" onClick={() => navigate("/dashboard")} className="gap-2">
                <LayoutDashboard className="h-4 w-4" /> Dashboard
              </Button>
              {role === "admin" && (
                <Button variant="outline" onClick={() => navigate("/admin")} className="gap-2">
                  <Shield className="h-4 w-4" /> Admin
                </Button>
              )}
              <Button variant="ghost" onClick={async () => { await signOut(); navigate("/"); }} className="gap-2">
                <LogOut className="h-4 w-4" /> Sign Out
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
