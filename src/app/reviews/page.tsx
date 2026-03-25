import { type Metadata } from "next";
import Reviews from "@/components/reviews";

export const metadata: Metadata = {
  title: 'Reviews',
};

export default function ReviewsPage() {
  return (
    <>
        <section className="w-full py-20 md:py-32 bg-gradient-to-b from-secondary to-background relative overflow-hidden border-b">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px]"></div>
            <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
                <h1 className="text-4xl font-extrabold font-headline tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl mb-6 animate-fade-in-up">
                  Student Testimonials
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl leading-relaxed animate-fade-in-up delay-75">
                    See what our students have to say about their experience with SAP Tech Hub.
                </p>
            </div>
        </section>

        <section id="reviews" className="w-full py-16 md:py-24">
          <Reviews />
        </section>
    </>
  );
}
