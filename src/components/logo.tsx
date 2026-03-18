
import Image from "next/image";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  const logoImg = PlaceHolderImages.find((img) => img.id === "logo");

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative h-10 w-10 flex-shrink-0 sm:h-12 sm:w-12">
        {logoImg && (
          <Image
            src={logoImg.imageUrl}
            alt="SAP Tech Hub Logo"
            fill
            className="object-contain"
            data-ai-hint={logoImg.imageHint}
          />
        )}
      </div>
      
      <div className="flex flex-col justify-center">
        <span className="text-xl font-bold font-headline text-primary leading-none tracking-tight sm:text-2xl">
            SAP TECH HUB
        </span>
        <div className="hidden mt-1 sm:block">
            <span className="text-[10px] font-semibold tracking-[0.2em] text-muted-foreground uppercase leading-none">
                SAP TRAINING CENTER
            </span>
        </div>
      </div>
    </div>
  );
}
