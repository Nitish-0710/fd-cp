import { cn } from "@/lib/utils";

const ScoreCard = ({ title, value, subtitle, icon: Icon, trend, className }) => (
  <div className={cn("bg-card rounded-xl p-6 shadow-card border border-border", className)}>
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <p className="text-3xl font-bold font-display text-foreground mt-1">{value}</p>
        {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
        {trend && (
          <p
            className={cn(
              "text-xs font-medium mt-2",
              trend.positive ? "text-success" : "text-destructive"
            )}
          >
            {trend.positive ? "↑" : "↓"} {trend.value}
          </p>
        )}
      </div>
      <div className="h-10 w-10 rounded-lg gradient-primary flex items-center justify-center">
        {Icon && <Icon className="h-5 w-5 text-primary-foreground" />}
      </div>
    </div>
  </div>
);

export default ScoreCard;