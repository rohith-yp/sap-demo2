import { Mail as MailIcon, MapPin as MapPinIcon, Phone as PhoneIcon, Monitor as MonitorIcon } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { type Metadata } from "next";

export const metadata: Metadata = {
  title: 'Contact Us',
};

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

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
                        <h4 className="font-semibold text-lg">Phone / WhatsApp</h4>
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
                    <Separator />
                    <div className="flex items-start gap-4">
                      <WhatsAppIcon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold text-lg">WhatsApp Channel</h4>
                        <a
                          href="https://whatsapp.com/channel/example-link"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:underline font-bold"
                        >
                          Join for Batch Updates & Free Resources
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
