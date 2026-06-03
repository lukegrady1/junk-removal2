import { cn } from "@/lib/cn";

const sectionVariants = {
  default: "bg-surface",
  dark: "bg-tertiary text-white",
  accent: "bg-primary text-white",
  muted: "bg-surface-container",
} as const;

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: keyof typeof sectionVariants;
};

export function Section({
  children,
  className,
  id,
  variant = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-24 px-5 md:px-16",
        sectionVariants[variant],
        className
      )}
    >
      <div className="max-w-[1280px] mx-auto">{children}</div>
    </section>
  );
}
