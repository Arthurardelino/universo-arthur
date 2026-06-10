import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  variant?: "success" | "warning" | "error" | "info" | "muted";
  size?: "sm" | "md";
}

const variantStyles = {
  success: "bg-success/15 text-success border-success/20",
  warning: "bg-warning/15 text-warning border-warning/20",
  error: "bg-error/15 text-error border-error/20",
  info: "bg-info/15 text-info border-info/20",
  muted: "bg-text-muted/15 text-text-muted border-text-muted/20",
};

export function StatusBadge({ status, variant = "info", size = "sm" }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium",
        variantStyles[variant],
        size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm"
      )}
    >
      <span
        className={cn(
          "rounded-full",
          size === "sm" ? "h-1.5 w-1.5" : "h-2 w-2",
          variant === "success" && "bg-success animate-pulse",
          variant === "warning" && "bg-warning",
          variant === "error" && "bg-error",
          variant === "info" && "bg-info",
          variant === "muted" && "bg-text-muted"
        )}
      />
      {status}
    </span>
  );
}
