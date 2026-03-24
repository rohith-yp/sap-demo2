import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  isFooter?: boolean;
};

export function Logo({ className, isFooter = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex-shrink-0">
        <svg
          width="45"
          height="52"
          viewBox="0 0 100 115"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-auto"
        >
          {/* Official Isometric Logo Branding */}
          {/* Top Face */}
          <path
            d="M50 5L90 28.5L50 52L10 28.5L50 5Z"
            fill="#5BB7E5"
          />
          <path
            d="M50 15L75 29.5L50 44L25 29.5L50 15Z"
            fill="#1E40AF"
          />
          {/* Right Face */}
          <path
            d="M50 52L90 28.5V75.5L50 99V52Z"
            fill="#2563EB"
          />
          {/* Left Face */}
          <path
            d="M10 28.5L50 52V99L10 75.5V28.5Z"
            fill="#3B82F6"
          />
          {/* Isometric shadows/details */}
          <path
            d="M30 40V65L50 76V52L30 40Z"
            fill="#1E3A8A"
            opacity="0.3"
          />
          <path
            d="M70 40V65L50 76V52L70 40Z"
            fill="#1D4ED8"
            opacity="0.3"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-headline font-bold text-xl tracking-tight",
            isFooter ? "text-primary-foreground" : "text-foreground"
          )}
        >
          SAP TECH HUB
        </span>
        <span
          className={cn(
            "font-body text-[10px] font-bold tracking-[0.25em] uppercase mt-1",
            isFooter ? "text-primary-foreground/80" : "text-muted-foreground",
            "hidden sm:block"
          )}
        >
          SAP TRAINING CENTER
        </span>
      </div>
    </div>
  );
}
