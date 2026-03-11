import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, FileSearch, Target, BookOpen, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: FileSearch, title: "Resume Analysis", desc: "AI-powered parsing extracts skills, experience, and qualifications from your resume." },
  { icon: Target, title: "Skill Gap Detection", desc: "Compare your profile against job requirements to find exactly what's missing." },
  { icon: BookOpen, title: "Learning Paths", desc: "Get personalized resource recommendations to close skill gaps fast." },
];

const steps = [
  { num: "01", title: "Upload Resume", desc: "Drop your PDF resume and we extract key information instantly." },
  { num: "02", title: "Paste Job Description", desc: "Add the target job description you want to match against." },
  { num: "03", title: "Get Results", desc: "Receive a detailed analysis with match scores, gaps, and recommendations." },
];

const Home = () => (
  <div className="min-h-screen">
    {/* Navbar */}
    <nav className="fixed top-0 w-full z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="font-display text-xl font-bold text-foreground">CareerLens</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm">Log In</Button>
          </Link>
          <Link to="/register">
            <Button size="sm" className="gradient-primary border-0 text-primary-foreground">Get Started</Button>
          </Link>
        </div>
      </div>
    </nav>

    {/* Hero */}
    <section className="gradient-hero pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" /> AI-Powered Resume Intelligence
          </span>
          <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight mb-6" style={{ color: "hsl(0 0% 100%)" }}>
            Know exactly where you
            <span className="text-gradient block mt-1">stand for any job</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto mb-8" style={{ color: "hsl(220 14% 70%)" }}>
            Upload your resume and a job description. CareerLens analyzes the gap between your skills and what's needed — then shows you how to close it.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/register">
              <Button size="lg" className="gradient-primary border-0 text-primary-foreground gap-2 px-8">
                Get Started <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
                Analyze Resume
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Features */}
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-display font-bold text-center text-foreground mb-12">
          Everything you need to land your dream job
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-card rounded-xl p-6 shadow-card border border-border hover:shadow-elevated transition-shadow"
            >
              <div className="h-12 w-12 rounded-lg gradient-primary flex items-center justify-center mb-4">
                <f.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* How it works */}
    <section className="py-20 px-6 bg-secondary">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-display font-bold text-center text-foreground mb-12">How it works</h2>
        <div className="space-y-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="flex gap-6 items-start"
            >
              <div className="text-3xl font-display font-bold text-primary">{s.num}</div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 px-6 gradient-hero">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-display font-bold mb-4" style={{ color: "hsl(0 0% 100%)" }}>Ready to discover your career potential?</h2>
        <p className="text-muted-foreground mb-8" style={{ color: "hsl(220 14% 70%)" }}>Join thousands of professionals using CareerLens to advance their careers.</p>
        <Link to="/register">
          <Button size="lg" className="gradient-primary border-0 text-primary-foreground gap-2 px-8">
            Start Free Analysis <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>

    {/* Footer */}
    <footer className="border-t border-border bg-card py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <span className="font-display font-bold text-foreground">CareerLens</span>
        </div>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">About</a>
          <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
          <a href="#" className="hover:text-foreground transition-colors">Terms</a>
          <a href="#" className="hover:text-foreground transition-colors">Contact</a>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 CareerLens. All rights reserved.</p>
      </div>
    </footer>
  </div>
);

export default Home;
