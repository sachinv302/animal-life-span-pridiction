import { useEffect, useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, Loader2, Dna, Clock, Globe, HeartPulse, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";

interface Prediction {
  species: string;
  predicted_breed: string;
  age: string;
  habitat: string;
  lifespan: string;
  details: string;
  confidence: number;
}

interface LogRow {
  id: string;
  predicted_breed: string | null;
  species: string | null;
  age: string | null;
  habitat: string | null;
  lifespan: string | null;
  image_url: string | null;
  created_at: string;
}

const fileToBase64 = (file: File) => new Promise<string>((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(r.result as string);
  r.onerror = reject;
  r.readAsDataURL(file);
});

export default function Dashboard() {
  const { user, loading } = useAuth();
  const [preview, setPreview] = useState<string | null>(null);
  const [predicting, setPredicting] = useState(false);
  const [result, setResult] = useState<Prediction | null>(null);
  const [history, setHistory] = useState<LogRow[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const loadHistory = async () => {
    const { data } = await supabase
      .from("prediction_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20);
    setHistory(data ?? []);
  };

  useEffect(() => { if (user) loadHistory(); }, [user]);

  if (loading) return <div className="min-h-screen grid place-items-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;

  const handleFile = async (file: File) => {
    if (file.size > 10 * 1024 * 1024) return toast.error("Max 10MB");
    const base64 = await fileToBase64(file);
    setPreview(base64);
    setResult(null);
    setPredicting(true);
    try {
      const { data, error } = await supabase.functions.invoke("predict-animal", {
        body: { imageBase64: base64 },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setResult(data);
      await supabase.from("prediction_logs").insert({
        user_id: user.id,
        image_url: base64.length < 500000 ? base64 : null,
        predicted_breed: data.predicted_breed,
        species: data.species,
        age: data.age,
        habitat: data.habitat,
        lifespan: data.lifespan,
        details: data.details,
        confidence: data.confidence,
      });
      toast.success("Prediction complete!");
      loadHistory();
    } catch (e: any) {
      toast.error(e.message || "Prediction failed");
    } finally {
      setPredicting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="container py-10">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">Predict an Animal</h1>
          <p className="mt-2 text-muted-foreground">Upload a photo. AI returns breed, age, habitat & lifespan.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Upload */}
          <Card className="bg-gradient-card shadow-elegant">
            <CardHeader><CardTitle>Image Upload</CardTitle></CardHeader>
            <CardContent>
              <input ref={inputRef} type="file" accept="image/*" hidden
                onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
              <div
                onClick={() => inputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) handleFile(f); }}
                className="cursor-pointer rounded-2xl border-2 border-dashed border-border bg-muted/30 p-10 text-center transition hover:border-primary hover:bg-muted/60"
              >
                {preview ? (
                  <img src={preview} alt="upload preview" className="mx-auto max-h-72 rounded-xl" />
                ) : (
                  <div className="space-y-3">
                    <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gradient-primary text-primary-foreground">
                      <Upload className="h-6 w-6" />
                    </div>
                    <p className="font-medium">Click or drag an image here</p>
                    <p className="text-sm text-muted-foreground">JPG, PNG · up to 10MB</p>
                  </div>
                )}
              </div>
              <Button className="mt-4 w-full bg-gradient-primary" disabled={predicting} onClick={() => inputRef.current?.click()}>
                {predicting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</> : "Choose Image"}
              </Button>
            </CardContent>
          </Card>

          {/* Result */}
          <Card className="bg-gradient-card shadow-elegant">
            <CardHeader><CardTitle>Prediction Result</CardTitle></CardHeader>
            <CardContent>
              {!result && !predicting && (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-muted-foreground">
                  <ImageIcon className="h-12 w-12 opacity-40" />
                  <p className="mt-3">Upload an image to see results.</p>
                </div>
              )}
              {predicting && (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center">
                  <Loader2 className="h-10 w-10 animate-spin text-primary" />
                  <p className="mt-3 text-muted-foreground">Running CNN prediction...</p>
                </div>
              )}
              {result && (
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <h3 className="text-2xl font-bold">{result.predicted_breed}</h3>
                    <Badge className="bg-gradient-primary">{Math.round((result.confidence ?? 0) * 100)}%</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{result.species}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <Stat icon={Clock} label="Age" value={result.age} />
                    <Stat icon={HeartPulse} label="Lifespan" value={result.lifespan} />
                    <Stat icon={Globe} label="Habitat" value={result.habitat} />
                    <Stat icon={Dna} label="Species" value={result.species} />
                  </div>
                  <div className="rounded-xl bg-muted/40 p-4 text-sm leading-relaxed">{result.details}</div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* History */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Recent Searches</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {history.length === 0 && <p className="text-muted-foreground">No predictions yet.</p>}
            {history.map((h) => (
              <Card key={h.id} className="bg-gradient-card">
                <CardContent className="p-5">
                  <div className="text-xs text-muted-foreground">{new Date(h.created_at).toLocaleString()}</div>
                  <div className="mt-2 text-lg font-semibold">{h.predicted_breed ?? "Unknown"}</div>
                  <div className="text-sm text-muted-foreground">{h.species}</div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <div><span className="font-medium">Age:</span> {h.age}</div>
                    <div><span className="font-medium">Lifespan:</span> {h.lifespan}</div>
                    <div className="col-span-2"><span className="font-medium">Habitat:</span> {h.habitat}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

const Stat = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="rounded-xl border border-border bg-background/60 p-3">
    <div className="flex items-center gap-2 text-xs text-muted-foreground"><Icon className="h-3.5 w-3.5" /> {label}</div>
    <div className="mt-1 text-sm font-medium">{value}</div>
  </div>
);
