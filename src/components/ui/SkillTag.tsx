import { cn } from "@/lib/utils";

interface SkillTagProps {
  children: React.ReactNode;
  className?: string;
}

export function SkillTag({ children, className }: SkillTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-sm font-mono text-secondary transition-colors hover:border-secondary/50",
        className,
      )}
    >
      {children}
    </span>
  );
}
