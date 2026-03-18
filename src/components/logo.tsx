
import Image from "next/image";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";

type LogoProps = {
  className?: string;
  isFooter?: boolean;
};

export function Logo({ className, isFooter = false }: LogoProps) {
  const logoImg = PlaceHolderImages.find((img) => img.id === "logo");

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-md sm:h-12 sm:w-12 bg-white flex items-center justify-center">
        {logoImg && (
          <Image
            src={logoImg.imageUrl}
            alt="SAP Tech Hub Logo"
            fill
            className="object-contain p-0.5"
            data-ai-hint={logoImg.imageHint}
            priority
          />
        )}
      </div>
      
      <div className="flex flex-col justify-center">
        <span className={cn(
          "text-xl font-bold font-headline leading-none tracking-tight sm:text-2xl",
          isFooter ? "text-primary-foreground" : "text-primary"
        )}>
            SAP TECH HUB
        </span>
        <div className="mt-1 hidden sm:block">
            <span className={cn(
              "text-[10px] font-semibold tracking-[0.1em] uppercase leading-none sm:tracking-[0.2em]",
              isFooter ? "text-primary-foreground/80" : "text-muted-foreground"
            )}>
                SAP TRAINING CENTER
            </span>
        </div>
      </div>
    </div>
  );
}
