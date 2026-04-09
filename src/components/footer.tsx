import Link from 'next/link';
import { Logo } from './logo';
import { Linkedin, Instagram, Youtube, Video } from 'lucide-react';

const socialLinks = [
  { 
    name: 'LinkedIn', 
    href: '#', 
    icon: <Linkedin className="h-6 w-6" /> 
  },
  { 
    name: 'Instagram', 
    href: 'https://www.instagram.com/saptechhub252026?utm_source=qr&igsh=MWN3eG5oODl4YnV3ZQ==', 
    icon: <Instagram className="h-6 w-6" /> 
  },
  { 
    name: 'YouTube', 
    href: '#',
    icon: <Youtube className="h-6 w-6" /> 
  },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t-4 border-white/10">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link href="/">
              <Logo isFooter className="[&_span]:text-primary-foreground" />
            </Link>
            <p className="max-w-xs text-center text-sm text-primary-foreground/70 md:text-left flex items-center gap-2">
              <Video className="h-4 w-4 shrink-0" />
              100% Online Batches Only. Expert-led SAP training delivered globally.
            </p>
          </div>
          
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-6">
              {socialLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-primary-foreground/80 transition-transform hover:scale-110 hover:text-primary-foreground"
                  target={link.href.startsWith('http') || link.href === '#' ? '_blank' : undefined}
                  rel={link.href.startsWith('http') || link.href === '#' ? 'noopener noreferrer' : undefined}
                >
                  {link.icon}
                  <span className="sr-only">{link.name}</span>
                </Link>
              ))}
            </div>
            <p className="text-xs text-primary-foreground/60 text-center">
              &copy; {new Date().getFullYear()} SAP Tech Hub. Registered Virtual Training Center. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
