import Image from "next/image";
import { GraduationCap, Users, Briefcase, Video } from "lucide-react";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeoEqk6CgtoNzifMrjPxZUb-zDsbK4JYgbVEbgKlqQt5bI7YA/viewform?usp=publish-editor";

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

        {/* Large Bold Animated Background Text - Optimized Responsiveness */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span className="text-[8rem] sm:text-[12rem] md:text-[20rem] lg:text-[25rem] font-black text-primary/25 animate-float leading-none tracking-tighter uppercase font-headline">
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
                <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer">Book an Appointment</a>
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
    </>
  );
}
