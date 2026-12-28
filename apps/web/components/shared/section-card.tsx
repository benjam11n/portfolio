import { cn } from "@/lib/utils";

type SectionCardProps = React.HTMLAttributes<HTMLElement> & {
  children: React.ReactNode;
  title?: string;
};

export const SectionCard = ({
  children,
  title,
  className,
  ...props
}: SectionCardProps) => (
  <section
    className={cn(
      "rounded-xl border border-border/40 bg-muted p-4 sm:p-6",
      className
    )}
    {...props}
  >
    {title && (
      <div className="mb-4">
        <h2 className="font-bold font-mono text-foreground uppercase">
          {title}
        </h2>
      </div>
    )}
    {children}
  </section>
);
