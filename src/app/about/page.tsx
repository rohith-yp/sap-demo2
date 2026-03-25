import Image from "next/image";
import { Target, Users, Briefcase, Video } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type Metadata } from "next";

export const metadata: Metadata = {
  title: 'About Us',
};

const aims = [
  {
    icon: <Target className="h-10 w-10 text-primary" />,
    title: "Practical Skills",
    description: "Focus on hands-on, real-world SAP scenarios to build job-ready competence through our live online portal.",
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: "Expert Mentorship",
    description: "Learn from industry veterans through interactive video sessions and real-time guidance.",
  },
  {
    icon: <Briefcase className="h-10 w-10 text-primary" />,
    title: "Career Advancement",
    description: "Equip yourself with in-demand skills to unlock new career opportunities globally.",
  },
];

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === "about");

  return (
    <>
      <section className="w-full py-20 md:py-32 bg-gradient-to-b from-secondary to-background relative overflow-hidden border-b">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6 animate-fade-in-up">
              <Video className="h-3 w-3" />
              Global Online Learning
            </div>
            <h1 className="text-4xl font-extrabold font-headline tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl mb-6 animate-fade-in-up delay-75">
              About SAP Tech Hub
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl leading-relaxed animate-fade-in-up delay-150">
                Your partner in professional SAP development through flexible <strong className="text-foreground border-b-2 border-primary/30 pb-0.5">100% Online</strong> training modules.
            </p>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold font-headline tracking-tight text-primary sm:text-4xl">Our Mission & Vision</h2>
              <div className="space-y-4 text-muted-foreground text-lg">
                <p>
                  <strong className="text-foreground">Our mission</strong> is to bridge the gap between academic knowledge and industry demands by providing accessible, high-quality SAP training. We exclusively provide <strong className="text-primary underline decoration-2 underline-offset-4">online sessions</strong> to ensure students from all over the world can achieve their career goals.
                </p>
                <p>
                  <strong className="text-foreground">Our vision</strong> is to be a leading global platform for SAP education, recognized for our commitment to excellence and digital-first learning. We believe that professional growth shouldn't be limited by physical location.
                </p>
              </div>
            </div>
             <div className="relative">
              {aboutImage && (
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  width={600}
                  height={400}
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-cover shadow-xl"
                  data-ai-hint={aboutImage.imageHint}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Our Core Aims Section */}
      <section className="w-full py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <h2 className="text-3xl font-bold font-headline tracking-tight text-primary sm:text-4xl">Our Core Aims</h2>
            <p className="text-muted-foreground md:text-lg">
              We are dedicated to providing education that is practical, relevant, and accessible via <strong>live online classes</strong>.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {aims.map((aim) => (
              <Card key={aim.title} className="text-center transition-transform hover:scale-105 hover:shadow-lg">
                <CardHeader className="items-center">
                  {aim.icon}
                  <CardTitle className="font-headline text-2xl">{aim.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{aim.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
