import Image from "next/image";
import Link from "next/link";
import { GraduationCap, Users, Briefcase, Video } from "lucide-react";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Simple SVG Logo Components for Companies
const AccentureLogo = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8 fill-primary" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2l10 10-10 10-2-2 8-8-8-8z"/>
  </svg>
);

const DeloitteLogo = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8 fill-primary" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="4" className="fill-white"/>
  </svg>
);

const IBMLogo = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8 fill-primary" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 4h20v2H2zm0 4h20v2H2zm0 4h20v2H2zm0 4h20v2H2z"/>
  </svg>
);

const CapgeminiLogo = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8 fill-primary" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
    <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6z"/>
  </svg>
);

const TCSLogo = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8 fill-primary" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
  </svg>
);

const InfosysLogo = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8 fill-primary" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="M7 8l3 4-3 4M17 16h-4" stroke="white" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const WiproLogo = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8 fill-primary" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
    <circle cx="12" cy="12" r="4"/>
  </svg>
);

const CognizantLogo = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8 fill-primary" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
  </svg>
);

const PwCLogo = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8 fill-primary" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="7" height="7"/>
    <rect x="13" y="4" width="7" height="7"/>
    <rect x="4" y="13" width="7" height="7"/>
    <rect x="13" y="13" width="7" height="7" className="fill-primary/40"/>
  </svg>
);

const KPMGLogo = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8 fill-primary" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 3h4v18H3zm14 0h4v18h-4zM10 3h4v18h-4z" opacity="0.6"/>
  </svg>
);

const whoCanJoin = [
  {
    icon: <GraduationCap className="h-10 w-10 text-primary" />,
    title: "Freshers",
    description: "Start your career with a strong foundation in SAP.",
  },
  {
    icon: <Briefcase className="h-10 w-10 text-primary" />,
    title: "Working Professionals",
    description: "Upskill and advance your career with specialized SAP knowledge.",
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: "IT and Non-IT Graduates",
    description: "Transition into a high-demand tech career, regardless of your background.",
  },
];

const companies = [
  { name: "Accenture", icon: <AccentureLogo /> },
  { name: "Deloitte", icon: <DeloitteLogo /> },
  { name: "IBM", icon: <IBMLogo /> },
  { name: "Capgemini", icon: <CapgeminiLogo /> },
  { name: "TCS", icon: <TCSLogo /> },
  { name: "Infosys", icon: <InfosysLogo /> },
  { name: "Wipro", icon: <WiproLogo /> },
  { name: "Cognizant", icon: <CognizantLogo /> },
  { name: "PwC", icon: <PwCLogo /> },
  { name: "KPMG", icon: <KPMGLogo /> },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero");

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] md:h-[85vh] flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover animate-bg-zoom opacity-20"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-background" />
        </div>

        {/* Large Bold Animated Background Text - Corrected Size & Enhanced Visibility */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span className="text-[12rem] md:text-[25rem] font-black text-primary/25 animate-float leading-none tracking-tighter uppercase font-headline">
            SAP
          </span>
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-md px-4 py-2 rounded-full border border-primary/30 text-primary-foreground text-sm font-bold uppercase tracking-widest">
              <Video className="h-4 w-4" />
              100% Online Batches Only
            </div>
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl drop-shadow-sm">
              Empowerment Through SAP Education
            </h1>
            <p className="max-w-3xl text-lg text-white/90 md:text-xl drop-shadow-sm">
              Master the world&apos;s leading enterprise software with SAP Tech Hub. Our expert-led <strong>Online courses</strong> pave your way to a successful career from the comfort of your home.
            </p>
            <div className="flex flex-col gap-4 min-[400px]:flex-row pt-4">
              <Button size="lg" className="text-lg px-10 py-7 rounded-full shadow-2xl hover:scale-105 hover:-translate-y-1 active:scale-95 transition-all duration-300" asChild>
                <Link href="/contact">Book an Appointment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Who Can Join Us Section */}
      <section id="who-can-join" className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <h2 className="text-3xl font-bold font-headline tracking-tight text-primary sm:text-4xl">Who Can Join Us</h2>
            <p className="text-muted-foreground md:text-lg">
              Our <strong>Online-only</strong> sessions are designed for a diverse range of learners looking to excel in the SAP ecosystem without geographical constraints.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {whoCanJoin.map((value) => (
              <Card key={value.title} className="text-center transition-transform hover:scale-105 hover:shadow-lg border-2 hover:border-primary/50">
                <CardHeader className="items-center">
                  <div className="rounded-full bg-primary/10 p-4 mb-2">
                    {value.icon}
                  </div>
                  <CardTitle className="font-headline text-2xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Companies Tied With Us Section */}
      <section id="companies" className="w-full py-16 md:py-24 bg-secondary overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 mb-12 text-center">
          <h2 className="text-3xl font-bold font-headline tracking-tight text-primary sm:text-4xl">Companies Tied With Us</h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Our graduates have successfully secured positions in these globally recognized organizations.
          </p>
        </div>
        <div className="relative flex w-full">
          <div className="flex animate-scroll whitespace-nowrap py-4">
            {/* Double set for seamless loop */}
            {[...companies, ...companies].map((company, index) => (
              <div key={`${company.name}-${index}`} className="flex items-center gap-4 px-12">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white shadow-sm transition-transform hover:scale-110">
                  {company.icon}
                </div>
                <span className="text-xl font-bold font-headline text-muted-foreground/80">{company.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
