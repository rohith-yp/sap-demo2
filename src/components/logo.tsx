
import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  isFooter?: boolean;
};

export function Logo({ className, isFooter = false }: LogoProps) {
  return (
    <div className={cn("flex items-center", className)}>
      <div className="relative h-12 w-48 flex-shrink-0">
        <Image
          src="/logo.png"
          alt="SAP Tech Hub Logo"
          fill
          className="object-contain"
          priority
        />
      </div>
    </div>
  );
}
