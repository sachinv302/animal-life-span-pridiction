import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/SiteHeader";
import { ArrowRight, Camera, Brain, BarChart3, Shield, Dna, Globe, Clock, Search } from "lucide-react";
import heroImg from "@/assets/hero-animals.jpg";

const features = [
  { icon: Dna, title: "Breed Classification", desc: "CNN-powered identification across hundreds of species and breeds." },
  { icon: Clock, title: "Age & Lifespan", desc: "Estimate the animal's age and typical lifespan range." },
  { icon: Globe, title: "Habitat Insights", desc: "Native habitat, diet and behavioral context retrieved instantly." },
  { icon: Search, title: "Search History", desc: "Every prediction is logged to your personal history." },
  { icon: BarChart3, title: "Admin Analytics", desc: "Professional dashboard with charts and user activity." },
  { icon: Shield, title: "Secure Auth", desc: "JWT-backed login with role-based access control." },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(35_95%_60%/0.25),transparent_60%)]" />
        <div className="container relative grid gap-10 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
          <div className="animate-fade-up text-primary-foreground">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-medium backdrop-blur">
              <Brain className="h-3.5 w-3.5" /> AI-powered animal recognition
            </span>
            <h1 className="mt-6 text-5xl font-black leading-[1.05] md:text-6xl lg:text-7xl">
              Predict any animal's<br />
              <span className="bg-gradient-to-r from-secondary to-primary-foreground bg-clip-text text-transparent">breed, age & lifespan</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-primary-foreground/85">
              Upload a photo. Animal AI analyzes the image and returns breed, estimated age, habitat, and lifespan — instantly. Sign in as a user to start predicting, or as an admin to view analytics.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-elegant">
                <Link to="/login">User Login <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/40 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20">
                <Link to="/register">Create Account</Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10 gap-2">
                <Link to="/admin/login"><Shield className="h-4 w-4" /> Admin Login</Link>
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              <div><div className="text-3xl font-bold">CNN</div><div className="text-sm text-primary-foreground/70">Vision Model</div></div>
              <div><div className="text-3xl font-bold">7</div><div className="text-sm text-primary-foreground/70">Modules</div></div>
              <div><div className="text-3xl font-bold">JWT</div><div className="text-sm text-primary-foreground/70">Secure Auth</div></div>
            </div>
          </div>

          <div className="relative animate-float">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-primary opacity-40 blur-3xl" />
            <img src={heroImg} alt="Golden retriever and tiger portrait — Animal AI" width={1536} height={1024} className="relative rounded-[2rem] border border-primary-foreground/10 shadow-elegant" />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold md:text-5xl">A complete prediction <span className="text-gradient">system</span></h2>
          <p className="mt-4 text-muted-foreground">Image processing, ML inference, search logging and analytics — all built in.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group rounded-2xl border border-border bg-gradient-card p-6 shadow-sm transition hover:shadow-elegant hover:-translate-y-1">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-t border-border bg-muted/30 py-20">
        <div className="container">
          <h2 className="text-center text-4xl font-bold md:text-5xl">How it works</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              { n: "01", t: "Sign In", d: "Register or log in securely." },
              { n: "02", t: "Upload Image", d: "Drop in any animal photo." },
              { n: "03", t: "AI Analyzes", d: "Vision model extracts features." },
              { n: "04", t: "Get Results", d: "Breed, age, habitat, lifespan." },
            ].map((s) => (
              <div key={s.n} className="rounded-2xl border border-border bg-card p-6">
                <div className="text-sm font-mono text-primary">{s.n}</div>
                <div className="mt-2 text-lg font-semibold">{s.t}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20">
        <div className="relative overflow-hidden rounded-3xl bg-hero p-10 md:p-16 text-center text-primary-foreground shadow-elegant">
          <Camera className="mx-auto h-12 w-12" />
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">Ready to identify your first animal?</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">Create a free account and start predicting in seconds.</p>
          <Button asChild size="lg" className="mt-8 bg-secondary text-secondary-foreground hover:bg-secondary/90">
            <Link to="/register">Get Started Free <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Animal AI · Image-Based Lifespan & Breed Prediction System
      </footer>
    </div>
  );
};

export default Index;
