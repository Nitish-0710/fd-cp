import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import ScoreCard from "@/components/ScoreCard";
import { FileText, Target, TrendingUp, Lightbulb, Upload, FileSearch, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const recentReports = [
  { id: 1, role: "Senior React Developer", company: "TechCorp", score: 82, date: "2026-03-10" },
  { id: 2, role: "Full Stack Engineer", company: "StartupXYZ", score: 68, date: "2026-03-08" },
  { id: 3, role: "Frontend Lead", company: "BigCo", score: 91, date: "2026-03-05" },
];

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Welcome back, {user?.name}!</h1>
        <p className="text-muted-foreground text-sm mt-1">Here's your career analysis overview.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ScoreCard title="Resumes Analyzed" value={12} icon={FileText} trend={{ value: "+3 this month", positive: true }} />
        <ScoreCard title="Avg Match Score" value="78%" icon={Target} trend={{ value: "+5% improvement", positive: true }} />
        <ScoreCard title="Skills Improved" value={24} icon={TrendingUp} subtitle="Across all analyses" />
        <ScoreCard title="Suggestions" value={8} icon={Lightbulb} subtitle="Pending to learn" />
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-4">
        <Link to="/upload" className="bg-card rounded-xl p-6 shadow-card border border-border hover:shadow-elevated transition-shadow group">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-lg gradient-primary flex items-center justify-center">
              <Upload className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Upload Resume</h3>
              <p className="text-sm text-muted-foreground">Upload a new resume for analysis</p>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </Link>
        <Link to="/analyze" className="bg-card rounded-xl p-6 shadow-card border border-border hover:shadow-elevated transition-shadow group">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-lg bg-info/10 flex items-center justify-center">
              <FileSearch className="h-6 w-6 text-info" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Analyze Job Description</h3>
              <p className="text-sm text-muted-foreground">Match your resume against a job</p>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </Link>
      </div>

      {/* Recent Reports */}
      <div className="bg-card rounded-xl shadow-card border border-border">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Recent Reports</h2>
          <Link to="/history">
            <Button variant="ghost" size="sm" className="text-primary">View All</Button>
          </Link>
        </div>
        <div className="divide-y divide-border">
          {recentReports.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between px-6 py-4 hover:bg-secondary/50 transition-colors"
            >
              <div>
                <p className="font-medium text-foreground text-sm">{r.role}</p>
                <p className="text-xs text-muted-foreground">{r.company} · {r.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-sm font-bold ${r.score >= 80 ? "text-success" : r.score >= 60 ? "text-warning" : "text-destructive"}`}>
                  {r.score}%
                </span>
                <Link to={`/report/${r.id}`}>
                  <Button  variant="outline" size="sm">View</Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
