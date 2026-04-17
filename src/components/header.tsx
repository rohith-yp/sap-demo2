"use client";

import Link from "next/link";
import { Menu, Globe, ArrowRight } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeoEqk6CgtoNzifMrjPxZUb-zDsbK4JYgbVEbgKlqQt5bI7YA/viewform?usp=publish-editor";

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
      "relative text-sm font-semibold transition-all duration-300 py-2 group flex items-center justify-center hover:scale-105 active:scale-95",
      isActive 
        ? "text-primary" 
        : "text-foreground/70 hover:text-primary",
      className
    )}
  >
    {label}
    <span className={cn(
      "absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-primary transition-all duration-500 ease-out",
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

          {/* Nav visible on tablets/laptops and up */}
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
              className="hidden md:flex group gap-2 rounded-full font-bold px-8 shadow-md hover:shadow-xl hover:-translate-y-1 active:scale-95 transition-all duration-300 bg-primary text-primary-foreground border-none"
              asChild
            >
              <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer">
                Enroll Now
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
            </Button>

            {/* Mobile menu trigger */}
            <div className="md:hidden">
              <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary transition-colors duration-200">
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
                          className="text-xl py-4 border-b border-muted last:border-0 justify-start"
                        />
                      ))}
                    </nav>
                    <Button 
                      className="w-full rounded-xl py-7 font-bold text-lg shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-300" 
                      onClick={closeMenu}
                      asChild
                    >
                      <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer">Get Started Today</a>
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
