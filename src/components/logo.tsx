import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  isFooter?: boolean;
};

export function Logo({ className, isFooter = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex-shrink-0 relative h-10 w-10">
        <Image
          src="/logo.png"
          alt="SAP Tech Hub Logo"
          fill
          className="object-contain"
          priority
        />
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
