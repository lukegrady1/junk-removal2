import { cn } from "@/lib/cn";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("max-w-[1280px] mx-auto px-5 md:px-16", className)}>
      {children}
    </div>
  );
}
