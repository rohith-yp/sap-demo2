import Image from "next/image";
import Link from "next/link";
import { GraduationCap, Users, Briefcase } from "lucide-react";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Reviews from "@/components/reviews";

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
              className="object-cover animate-bg-zoom"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Empowerment Through SAP Education
            </h1>
            <p className="max-w-3xl text-lg text-white/90 md:text-xl">
              Master the world&apos;s leading enterprise software with SAP Tech Hub. Our expert-led courses pave your way to a successful career in the SAP ecosystem.
            </p>
            <div className="flex flex-col gap-4 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href="/about">Discover Our Mission</Link>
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
              Our courses are designed for a diverse range of learners looking to excel in the SAP ecosystem.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {whoCanJoin.map((value) => (
              <Card key={value.title} className="text-center transition-transform hover:scale-105 hover:shadow-lg">
                <CardHeader className="items-center">
                  {value.icon}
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

      {/* Testimonials Section */}
      <section id="testimonials" className="w-full py-16 md:py-24 bg-secondary">
        <Reviews />
      </section>
    </>
  );
}
