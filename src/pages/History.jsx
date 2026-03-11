import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Trash2, Eye } from "lucide-react";

const mockHistory = [
  { id: 1, role: "Senior React Developer", company: "TechCorp", score: 82, date: "2026-03-10" },
  { id: 2, role: "Full Stack Engineer", company: "StartupXYZ", score: 68, date: "2026-03-08" },
  { id: 3, role: "Frontend Lead", company: "BigCo", score: 91, date: "2026-03-05" },
  { id: 4, role: "Software Engineer", company: "InnovateCo", score: 74, date: "2026-03-01" },
  { id: 5, role: "React Native Developer", company: "MobileFirst", score: 56, date: "2026-02-28" },
];

const History = () => {
  const [search, setSearch] = useState("");
  const [reports, setReports] = useState(mockHistory);

  const filtered = reports.filter(
    (r) =>
      r.role.toLowerCase().includes(search.toLowerCase()) ||
      r.company.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Report History</h1>
          <p className="text-sm text-muted-foreground mt-1">View and manage your past analyses.</p>
        </div>
      </div>

      <div className="flex items-center gap-3 bg-card rounded-xl px-4 py-3 shadow-card border border-border">
        <Search className="h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by role or company..."
          className="border-0 bg-transparent shadow-none focus-visible:ring-0 p-0 h-auto"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="bg-card rounded-xl shadow-card border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left text-xs font-medium text-muted-foreground px-6 py-3">Role</th>
              <th className="text-left text-xs font-medium text-muted-foreground px-6 py-3">Company</th>
              <th className="text-left text-xs font-medium text-muted-foreground px-6 py-3">Score</th>
              <th className="text-left text-xs font-medium text-muted-foreground px-6 py-3">Date</th>
              <th className="text-right text-xs font-medium text-muted-foreground px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((r) => (
              <tr key={r.id} className="hover:bg-secondary/50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-foreground">{r.role}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{r.company}</td>
                <td className="px-6 py-4">
                  <span className={`text-sm font-bold ${r.score >= 80 ? "text-success" : r.score >= 60 ? "text-warning" : "text-destructive"}`}>
                    {r.score}%
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{r.date}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link to={`/report/${r.id}`}>
                      <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                    </Link>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(r.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-sm text-muted-foreground">No reports found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default History;
