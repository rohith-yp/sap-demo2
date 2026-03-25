import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  isFooter?: boolean;
};

export function Logo({ className, isFooter = false }: LogoProps) {
  return (
    <div className={cn("flex flex-col leading-none group cursor-pointer", className)}>
      <div className="flex items-baseline gap-1">
        <span
          className={cn(
            "font-headline font-extrabold text-2xl tracking-tighter transition-colors duration-300",
            isFooter ? "text-primary-foreground" : "text-foreground group-hover:text-primary"
          )}
        >
          SAP
        </span>
        <span
          className={cn(
            "font-headline font-light text-2xl tracking-tighter transition-colors duration-300",
            isFooter ? "text-primary-foreground/90" : "text-primary"
          )}
        >
          TECH HUB
        </span>
      </div>
      <div className="flex flex-col gap-1 mt-1">
        <div className={cn(
          "h-[3px] w-12 rounded-full transition-all duration-500 ease-in-out group-hover:w-full",
          isFooter ? "bg-primary-foreground" : "bg-primary"
        )} />
        <span
          className={cn(
            "font-body text-[9px] font-bold tracking-[0.3em] uppercase transition-all duration-300",
            isFooter ? "text-primary-foreground/70" : "text-muted-foreground group-hover:text-foreground"
          )}
        >
          Training Center
        </span>
      </div>
    </div>
  );
}
