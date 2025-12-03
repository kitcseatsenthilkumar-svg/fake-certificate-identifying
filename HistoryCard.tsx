import { CheckCircle2, AlertTriangle, Shield, Clock, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface HistoryCardProps {
  item: {
    id: string;
    fileName: string;
    date: string;
    score: number;
    status: "verified" | "suspicious" | "uncertain";
  };
}

export function HistoryCard({ item }: HistoryCardProps) {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "verified":
        return {
          icon: CheckCircle2,
          label: "Verified",
          bgClass: "bg-success/10",
          textClass: "text-success",
        };
      case "suspicious":
        return {
          icon: AlertTriangle,
          label: "Suspicious",
          bgClass: "bg-destructive/10",
          textClass: "text-destructive",
        };
      default:
        return {
          icon: Shield,
          label: "Uncertain",
          bgClass: "bg-warning/10",
          textClass: "text-warning",
        };
    }
  };

  const statusConfig = getStatusConfig(item.status);
  const StatusIcon = statusConfig.icon;

  return (
    <div className="group bg-card rounded-xl p-4 shadow-soft hover:shadow-medium transition-all duration-300 cursor-pointer hover:-translate-y-0.5">
      <div className="flex items-center gap-4">
        {/* Status icon */}
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0", statusConfig.bgClass)}>
          <StatusIcon className={cn("w-6 h-6", statusConfig.textClass)} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-foreground truncate">{item.fileName}</h4>
          <div className="flex items-center gap-3 mt-1">
            <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", statusConfig.bgClass, statusConfig.textClass)}>
              {statusConfig.label}
            </span>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {item.date}
            </span>
          </div>
        </div>

        {/* Score */}
        <div className="text-right">
          <span className="text-2xl font-bold text-foreground">{item.score}%</span>
        </div>

        {/* Arrow */}
        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
      </div>
    </div>
  );
}
