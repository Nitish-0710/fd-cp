import ScoreCard from "@/components/ScoreCard";
import SkillList from "@/components/SkillList";
import { SkillRadar, SkillBar } from "@/components/Charts";
import { Target, TrendingUp, AlertTriangle, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

const radarData = [
  { skill: "Frontend", score: 90, fullMark: 100 },
  { skill: "Backend", score: 60, fullMark: 100 },
  { skill: "DevOps", score: 45, fullMark: 100 },
  { skill: "Database", score: 75, fullMark: 100 },
  { skill: "Testing", score: 55, fullMark: 100 },
  { skill: "Soft Skills", score: 85, fullMark: 100 },
];

const barData = [
  { name: "React", match: 95 },
  { name: "TypeScript", match: 90 },
  { name: "Node.js", match: 70 },
  { name: "AWS", match: 40 },
  { name: "Docker", match: 35 },
  { name: "GraphQL", match: 80 },
  { name: "CI/CD", match: 25 },
  { name: "Testing", match: 55 },
];

const resources = [
  { skill: "AWS", resource: "AWS Certified Cloud Practitioner – Udemy", url: "#" },
  { skill: "Docker", resource: "Docker Mastery – Stephen Grider", url: "#" },
  { skill: "CI/CD", resource: "GitHub Actions Complete Guide – YouTube", url: "#" },
  { skill: "Testing", resource: "Testing JavaScript with Kent C. Dodds", url: "#" },
];

const ReportPage = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-display font-bold text-foreground">Analysis Report</h1>
      <p className="text-sm text-muted-foreground mt-1">Senior React Developer at TechCorp</p>
    </div>

    {/* Score Hero */}
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-card rounded-xl shadow-elevated border border-border p-8 text-center"
    >
      <p className="text-sm font-medium text-muted-foreground mb-2">Overall Match Score</p>
      <div className="text-7xl font-display font-bold text-gradient">82%</div>
      <p className="text-sm text-muted-foreground mt-2">Strong match — a few skill gaps to address</p>
    </motion.div>

    {/* Stats Row */}
    <div className="grid sm:grid-cols-4 gap-4">
      <ScoreCard title="Match Score" value="82%" icon={Target} />
      <ScoreCard title="Skills Matched" value="12/16" icon={TrendingUp} />
      <ScoreCard title="Missing Skills" value={4} icon={AlertTriangle} />
      <ScoreCard title="Resources" value={4} icon={BookOpen} />
    </div>

    {/* Charts */}
    <div className="grid lg:grid-cols-2 gap-6">
      <SkillRadar data={radarData} />
      <SkillBar data={barData} />
    </div>

    {/* Skill Lists */}
    <div className="grid lg:grid-cols-3 gap-6">
      <SkillList
        title="Matched Skills"
        variant="matched"
        skills={["React", "TypeScript", "Node.js", "GraphQL", "PostgreSQL", "Git", "REST APIs", "Agile", "HTML/CSS", "JavaScript", "Redux", "Webpack"]}
      />
      <SkillList
        title="Missing Skills"
        variant="missing"
        skills={["AWS", "Docker", "CI/CD", "Kubernetes"]}
      />
      <SkillList
        title="Suggested to Learn"
        variant="suggested"
        skills={["Terraform", "Monitoring", "Performance Optimization", "System Design"]}
      />
    </div>

    {/* Resources */}
    <div className="bg-card rounded-xl shadow-card border border-border p-6">
      <h3 className="text-base font-semibold text-foreground mb-4">📚 Recommended Learning Resources</h3>
      <div className="space-y-3">
        {resources.map((r) => (
          <div key={r.skill} className="flex items-center justify-between py-2 border-b border-border last:border-0">
            <div>
              <p className="text-sm font-medium text-foreground">{r.resource}</p>
              <p className="text-xs text-muted-foreground">For: {r.skill}</p>
            </div>
            <a href={r.url} className="text-xs text-primary font-medium hover:underline">View →</a>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default ReportPage;
