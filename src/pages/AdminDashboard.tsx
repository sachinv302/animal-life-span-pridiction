import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { SiteHeader } from "@/components/SiteHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Search, Activity, TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface Log {
  id: string; user_id: string; predicted_breed: string | null; species: string | null;
  habitat: string | null; created_at: string;
}
interface Profile { id: string; username: string | null; email: string | null; created_at: string; }

export default function AdminDashboard() {
  const { user, role, loading } = useAuth();
  const [logs, setLogs] = useState<Log[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);

  useEffect(() => {
    if (role !== "admin") return;
    (async () => {
      const [{ data: logsData }, { data: profData }] = await Promise.all([
        supabase.from("prediction_logs").select("*").order("created_at", { ascending: false }).limit(500),
        supabase.from("profiles").select("*").order("created_at", { ascending: false }).limit(500),
      ]);
      setLogs(logsData ?? []);
      setProfiles(profData ?? []);
    })();
  }, [role]);

  if (loading) return <div className="min-h-screen grid place-items-center">Loading...</div>;
  if (!user) return <Navigate to="/admin/login" replace />;
  if (role !== "admin") return <Navigate to="/dashboard" replace />;

  const totalUsers = profiles.length;
  const totalSearches = logs.length;

  // Most searched animals
  const breedCounts: Record<string, number> = {};
  logs.forEach((l) => { if (l.predicted_breed) breedCounts[l.predicted_breed] = (breedCounts[l.predicted_breed] ?? 0) + 1; });
  const topBreeds = Object.entries(breedCounts).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([name,count])=>({name,count}));

  // Activity timeline (last 14 days)
  const days: { date: string; searches: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i); d.setHours(0,0,0,0);
    const key = d.toISOString().slice(0,10);
    const count = logs.filter((l) => l.created_at.slice(0,10) === key).length;
    days.push({ date: d.toLocaleDateString(undefined,{month:"short",day:"numeric"}), searches: count });
  }

  // Per-user activity
  const userMap: Record<string,{username:string;email:string;count:number}> = {};
  profiles.forEach((p) => { userMap[p.id] = { username: p.username ?? "—", email: p.email ?? "—", count: 0 }; });
  logs.forEach((l) => { if (userMap[l.user_id]) userMap[l.user_id].count++; });
  const userRows = Object.values(userMap).sort((a,b)=>b.count-a.count);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="container py-10">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">Admin <span className="text-gradient">Dashboard</span></h1>
          <p className="mt-2 text-muted-foreground">Analytics, monitoring & user activity for Animal AI.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <Stat icon={Users} label="Total Users" value={totalUsers} />
          <Stat icon={Search} label="Total Searches" value={totalSearches} />
          <Stat icon={Activity} label="Active (7d)" value={logs.filter(l => new Date(l.created_at) > new Date(Date.now()-7*864e5)).length} />
          <Stat icon={TrendingUp} label="Top Breed" value={topBreeds[0]?.name ?? "—"} />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="bg-gradient-card shadow-elegant">
            <CardHeader><CardTitle>Search Activity (14 days)</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={days}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} allowDecimals={false} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                  <Line type="monotone" dataKey="searches" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ fill: "hsl(var(--primary))" }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card shadow-elegant">
            <CardHeader><CardTitle>Most Searched Animals</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={topBreeds}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} angle={-15} textAnchor="end" height={60} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} allowDecimals={false} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                  <Bar dataKey="count" fill="hsl(var(--primary))" radius={[8,8,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="bg-gradient-card shadow-elegant">
            <CardHeader><CardTitle>User Activity</CardTitle></CardHeader>
            <CardContent className="p-0">
              <div className="max-h-96 overflow-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-card/95 backdrop-blur">
                    <tr className="text-left text-muted-foreground"><th className="p-3">User</th><th className="p-3">Email</th><th className="p-3 text-right">Searches</th></tr>
                  </thead>
                  <tbody>
                    {userRows.map((u, i) => (
                      <tr key={i} className="border-t border-border/60">
                        <td className="p-3 font-medium">{u.username}</td>
                        <td className="p-3 text-muted-foreground">{u.email}</td>
                        <td className="p-3 text-right font-semibold">{u.count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card shadow-elegant">
            <CardHeader><CardTitle>Recent Searches</CardTitle></CardHeader>
            <CardContent className="p-0">
              <div className="max-h-96 overflow-auto">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-card/95 backdrop-blur">
                    <tr className="text-left text-muted-foreground"><th className="p-3">Breed</th><th className="p-3">Habitat</th><th className="p-3">When</th></tr>
                  </thead>
                  <tbody>
                    {logs.slice(0,30).map((l) => (
                      <tr key={l.id} className="border-t border-border/60">
                        <td className="p-3 font-medium">{l.predicted_breed ?? "—"}</td>
                        <td className="p-3 text-muted-foreground">{l.habitat ?? "—"}</td>
                        <td className="p-3 text-muted-foreground">{new Date(l.created_at).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

const Stat = ({ icon: Icon, label, value }: { icon: any; label: string; value: any }) => (
  <Card className="bg-gradient-card shadow-elegant">
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-muted-foreground">{label}</div>
          <div className="mt-1 text-3xl font-bold">{value}</div>
        </div>
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground"><Icon className="h-6 w-6" /></div>
      </div>
    </CardContent>
  </Card>
);
