import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

const AnalyzeJob = () => {
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError("");
    if (!description.trim()) { setError("Job description is required"); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    navigate("/report/1");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Analyze Job Description</h1>
        <p className="text-sm text-muted-foreground mt-1">Paste a job description to compare against your resume.</p>
      </div>

      <form onSubmit={handleAnalyze} className="bg-card rounded-xl shadow-card border border-border p-6 space-y-4">
        {error && <p className="text-sm text-destructive bg-destructive/10 rounded-lg px-3 py-2">{error}</p>}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="title">Job Title (optional)</Label>
            <Input id="title" placeholder="e.g. Senior React Developer" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company">Company Name (optional)</Label>
            <Input id="company" placeholder="e.g. TechCorp" value={company} onChange={(e) => setCompany(e.target.value)} />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="desc">Job Description *</Label>
          <Textarea
            id="desc"
            placeholder="Paste the full job description here..."
            rows={12}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="resize-none"
          />
        </div>
        <Button type="submit" className="w-full gradient-primary border-0 text-primary-foreground" disabled={loading}>
          {loading ? <><Loader2 className="h-4 w-4 animate-spin mr-2" /> Analyzing...</> : "Analyze Resume Against Job"}
        </Button>
      </form>
    </div>
  );
};

export default AnalyzeJob;
