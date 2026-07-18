import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string;
  change?: number;
  icon?: React.ElementType;
  accent?: "primary" | "success" | "warning" | "error";
}

const accentStyles = {
  primary: "from-[#0f4c81] to-[#1a6fb0]",
  success: "from-[#059669] to-[#10b981]",
  warning: "from-[#d97706] to-[#f59e0b]",
  error: "from-[#dc2626] to-[#ef4444]",
};

export function KpiCard({ label, value, change, icon: Icon, accent = "primary" }: KpiCardProps) {
  const positive = (change ?? 0) >= 0;

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#e2e8f0] card-glow-hover">
      <div className="flex items-center justify-between mb-3">
        {Icon && (
          <div className={cn("w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center", accentStyles[accent])}>
            <Icon className="w-5 h-5 text-white" />
          </div>
        )}
        {change !== undefined && (
          <span
            className={cn(
              "text-xs font-semibold flex items-center gap-0.5 px-2 py-1 rounded-lg",
              positive ? "text-[#059669] bg-[#d1fae5]" : "text-[#dc2626] bg-[#fee2e2]"
            )}
          >
            {positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {Math.abs(change)}%
          </span>
        )}
      </div>
      <div className="text-xs text-[#64748b] mb-1">{label}</div>
      <div className="text-xl md:text-2xl font-bold text-[#0a2d4d]">{value}</div>
    </div>
  );
}
