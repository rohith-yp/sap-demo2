import {
  ShoppingCart,
  Landmark,
  ClipboardCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services",
};

const services = [
  {
    icon: <ShoppingCart className="h-10 w-10 text-primary" />,
    title: "SAP SD",
    description: "Master the complete sales and distribution cycle, from order to cash processes.",
  },
  {
    icon: <Landmark className="h-10 w-10 text-primary" />,
    title: "SAP FICO",
    description: "Gain comprehensive expertise in financial accounting and management reporting.",
  },
  {
    icon: <ClipboardCheck className="h-10 w-10 text-primary" />,
    title: "Testing (HPALM)",
    description: "Learn professional software testing methodologies using HP Application Lifecycle Management.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="w-full py-16 md:py-24 lg:py-32 bg-secondary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-3xl font-bold font-headline tracking-tight text-primary sm:text-4xl md:text-5xl">
            Our Services
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
            Specialized training in core SAP modules and testing to accelerate your career growth.
          </p>
        </div>
      </section>

      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {services.map((service) => (
              <Card key={service.title} className="text-center transition-transform hover:scale-105 hover:shadow-lg">
                <CardHeader className="items-center">
                  {service.icon}
                  <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <h2 className="text-3xl font-bold font-headline tracking-tight text-primary sm:text-4xl">
              See Our Classes in Action
            </h2>
            <p className="text-muted-foreground md:text-lg">
              Get a glimpse of our teaching style and the quality of our training sessions.
            </p>
          </div>
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="aspect-video overflow-hidden rounded-xl shadow-xl">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/J_LGll7KQNk"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
