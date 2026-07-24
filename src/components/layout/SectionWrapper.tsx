import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export function SectionWrapper({
  id,
  title,
  subtitle,
  children,
  className,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 py-24", className)}
      aria-labelledby={`${id}-heading`}
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12">
          <h2
            id={`${id}-heading`}
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-lg text-muted">{subtitle}</p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
