import { cn } from "@/lib/utils.ts";
import { Check, X } from "lucide-react";

const variantStyles = {
  matched: { icon: Check, badgeBg: "bg-success/10", badgeText: "text-success", iconColor: "text-success" },
  missing: { icon: X, badgeBg: "bg-destructive/10", badgeText: "text-destructive", iconColor: "text-destructive" },
  suggested: { icon: Check, badgeBg: "bg-info/10", badgeText: "text-info", iconColor: "text-info" },
};

const SkillList = ({ title, skills, variant }) => {
  const style = variantStyles[variant];
  return (
    <div className="bg-card rounded-xl p-6 shadow-card border border-border">
      <h3 className="text-base font-semibold text-foreground mb-4">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className={cn("inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium", style.badgeBg, style.badgeText)}
          >
            <style.icon className={cn("h-3 w-3", style.iconColor)} />
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillList;
