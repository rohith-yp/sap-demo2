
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
          height="45"
          viewBox="0 0 100 115"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-auto"
        >
          {/* Hexagon Base - Solid Blue as per brand image */}
          <path
            d="M50 0L93.3013 25V75L50 100L6.69873 75V25L50 0Z"
            fill="#3B82F6"
          />
          {/* Globe Element - White lines as per brand image */}
          <circle cx="50" cy="50" r="22" stroke="white" strokeWidth="2.5" />
          <path
            d="M50 28V72M28 50H72"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <ellipse
            cx="50"
            cy="50"
            rx="10"
            ry="22"
            stroke="white"
            strokeWidth="2.5"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-headline font-bold text-xl tracking-tight",
            isFooter ? "text-primary-foreground" : "text-primary"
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
