import { Mail as MailIcon, MapPin as MapPinIcon, Phone as PhoneIcon, Monitor as MonitorIcon } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { type Metadata } from "next";

export const metadata: Metadata = {
  title: 'Contact Us',
};

export default function ContactPage() {
  const officeAddress = "No 52, 14th main, SBM colony, srinivas nagar, BSK 1st stage, bangalore-560050";
  const pinnedMapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(officeAddress)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
        <section className="w-full py-20 md:py-32 bg-gradient-to-b from-secondary to-background relative overflow-hidden border-b">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px]"></div>
            <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
                <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6 animate-fade-in-up">
                  <MonitorIcon className="h-3 w-3" />
                  No Offline Support
                </div>
                <h1 className="text-4xl font-extrabold font-headline tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl mb-6 animate-fade-in-up delay-75">
                  Get In Touch
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl leading-relaxed animate-fade-in-up delay-150">
                    Questions about our <strong className="text-foreground border-b-2 border-primary/30 pb-0.5">Online batches</strong>? We&apos;re here to help you on your virtual SAP journey.
                </p>
            </div>
        </section>

        <section id="contact" className="w-full py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-12 md:grid-cols-2">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold font-headline text-primary">Office Information</h3>
                  <p className="text-muted-foreground italic">
                    Note: Our physical presence is for administrative purposes only. All classes and student support are 100% online.
                  </p>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <MapPinIcon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold text-lg">Administrative Office</h4>
                        <p className="text-muted-foreground">{officeAddress}</p>
                        <a 
                          href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(officeAddress)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-primary font-bold hover:underline mt-2 inline-block"
                        >
                          Get Directions
                        </a>
                      </div>
                    </div>
                     <Separator />
                    <div className="flex items-start gap-4">
                      <PhoneIcon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold text-lg">Phone</h4>
                        <a href="tel:+917019893365" className="text-muted-foreground hover:underline">
                            +91 7019893365
                        </a>
                      </div>
                    </div>
                     <Separator />
                    <div className="flex items-start gap-4">
                      <MailIcon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold text-lg">Email Support</h4>
                        <a href="mailto:saptechhub25@gmail.com" className="text-muted-foreground hover:underline">
                            saptechhub25@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-xl overflow-hidden h-[400px] md:h-full shadow-xl border-4 border-white ring-1 ring-primary/10">
                 <iframe
                    title="Google Map of SAP Tech Hub Bangalore Office"
                    src={pinnedMapEmbed}
                    className="absolute inset-0 w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
