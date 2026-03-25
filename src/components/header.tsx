"use client";

import Link from "next/link";
import { Menu, Globe, ArrowRight } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/methodology", label: "Our Services" },
  { href: "/contact", label: "Contact" },
];

const NavLink = ({
  href,
  label,
  onClick,
  className,
  isActive,
}: {
  href: string;
  label: string;
  onClick?: () => void;
  className?: string;
  isActive: boolean;
}) => (
  <Link
    href={href}
    onClick={onClick}
    className={cn(
      "relative text-sm font-semibold transition-all duration-200 py-2 group",
      isActive 
        ? "text-primary" 
        : "text-foreground/70 hover:text-primary",
      className
    )}
  >
    {label}
    <span className={cn(
      "absolute bottom-0 left-0 h-[2px] bg-primary transition-all duration-300",
      isActive ? "w-full" : "w-0 group-hover:w-full"
    )} />
  </Link>
);

export default function Header() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div className="flex flex-col w-full sticky top-0 z-50">
      {/* Online Only Banner */}
      <div className="w-full bg-primary py-2 px-4 text-center text-primary-foreground text-[10px] font-bold tracking-[0.2em] flex items-center justify-center gap-2 uppercase shadow-sm">
        <Globe className="h-3 w-3 animate-pulse" />
        <span>100% Online Classes | World-Class SAP Training</span>
      </div>
      
      <header className="w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <Link href="/" className="hover:opacity-90 transition-opacity">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                {...link}
                isActive={pathname === link.href}
              />
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Button 
              className="hidden md:flex group gap-2 rounded-full font-bold px-6 shadow-md hover:shadow-lg transition-all"
              asChild
            >
              <Link href="/contact">
                Enroll Now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>

            <div className="md:hidden">
              <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle navigation menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                  <SheetHeader className="text-left">
                    <SheetTitle>
                      <Logo className="mt-4" />
                    </SheetTitle>
                    <SheetDescription>
                      Empowering your SAP career with flexible online learning.
                    </SheetDescription>
                  </SheetHeader>
                  <div className="flex flex-col gap-8 mt-12">
                    <nav className="flex flex-col gap-4">
                      {navLinks.map((link) => (
                        <NavLink
                          key={link.href}
                          {...link}
                          isActive={pathname === link.href}
                          onClick={closeMenu}
                          className="text-xl py-4 border-b border-muted last:border-0"
                        />
                      ))}
                    </nav>
                    <Button 
                      className="w-full rounded-xl py-6 font-bold text-lg" 
                      onClick={closeMenu}
                      asChild
                    >
                      <Link href="/contact">Get Started Today</Link>
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
