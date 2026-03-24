import {
  ShoppingCart,
  Landmark,
  ClipboardCheck,
  CheckCircle2,
  MonitorPlay,
  ArrowRight
} from "lucide-react";
import { type Metadata } from "next";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Services",
};

const services = [
  {
    icon: <ShoppingCart className="h-12 w-12 text-primary" />,
    title: "SAP SD",
    description: "Complete Sales & Distribution implementation with LIVE practice and parallel student drills.",
    curriculumTitle: "Full SD Implementation Roadmap",
    modules: [
      "Introduction to SAP",
      "Types of projects in SAP",
      "ASAP Methodology",
      "Define & Assign Enterprise structure",
      "Creation of Customer Master data",
      "Partner functions & prerequisites",
      "Creation of Material Master data",
      "Stock updates",
      "Pricing procedure/conditional Techniques",
      "Revenue account Determination",
      "Standard order/O2C flow",
      "Controlling data in sales document",
      "ITEM categories",
      "Schedule Line categories",
      "Free Goods",
      "Material Listing & Exclusion",
      "Cross selling",
      "Item proposal",
      "Customer Material Info Record",
      "Material Determination",
      "Bill of Material",
      "Third party sales process",
      "Intercompany Sales",
      "Credit Management",
      "Consignment Sales Process",
      "Availability Check",
      "Types of Availability Check",
      "Complaints & Returns",
      "Credit Memo & Debit Memo Requests",
      "Special Sales orders (Cash/Rush)",
      "Output Determination",
      "Outline Agreements",
      "IDOCS",
      "Batch processing",
      "Legacy/3PL Integration",
      "Scheduling/Running Jobs",
      "Business blueprinting",
      "RICEF documents",
      "FSD & TSD Preparation"
    ],
  },
  {
    icon: <Landmark className="h-12 w-12 text-primary" />,
    title: "SAP FICO",
    description: "Expertise in Financial Accounting & Controlling (100% Online).",
    curriculumTitle: "Financial Core Curriculum",
    modules: [
      "General Ledger Accounting",
      "Accounts Payable Management",
      "Accounts Receivable Tracking",
      "Fixed Asset Accounting",
      "Cost Center Accounting",
      "Profit Center Accounting",
      "Remote ERP Access Training",
      "Financial Statement Versions",
      "New GL Accounting Concepts",
      "Bank Accounting",
      "Taxation (GST/VAT) Integration",
      "Month-end & Year-end Closing"
    ],
  },
  {
    icon: <ClipboardCheck className="h-12 w-12 text-primary" />,
    title: "Testing (HPALM)",
    description: "Software testing with HP ALM methodology (Online Workshops).",
    curriculumTitle: "ALM Testing Protocols",
    modules: [
      "Test Planning & Strategy",
      "Manual Testing Life Cycle",
      "Automated Testing Overview",
      "Defect Management Life Cycle",
      "Requirement Traceability (RTM)",
      "Regression Testing Protocols",
      "HP ALM Virtual Admin Training",
      "UAT Support & Coordination",
      "Test Execution & Reporting",
      "Risk-based Testing Approach"
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="w-full py-16 md:py-24 lg:py-32 bg-secondary/50 border-b">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            <MonitorPlay className="h-3 w-3" />
            100% Virtual Classroom
          </div>
          <h1 className="text-3xl font-bold font-headline tracking-tight text-primary sm:text-4xl md:text-5xl lg:text-6xl">
            Our Core Specializations
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
            Focused SAP training paths conducted entirely <strong>Online</strong>. 
            Hover over a card to view the detailed module list.
          </p>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-1 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group relative h-[800px] lg:h-[650px] [perspective:2000px]"
              >
                <div className="relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* Front Side */}
                  <div className="absolute inset-0 h-full w-full rounded-2xl border-2 bg-card p-8 shadow-lg [backface-visibility:hidden]">
                    <div className="flex h-full flex-col items-center justify-center text-center space-y-8">
                      <div className="rounded-full bg-primary/10 p-6 ring-8 ring-primary/5">
                        {service.icon}
                      </div>
                      <div className="space-y-4">
                        <h3 className="font-headline text-4xl font-bold text-primary">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground text-xl max-w-lg italic">
                          {service.description}
                        </p>
                      </div>
                      <div className="flex flex-col items-center gap-4">
                        <div className="inline-flex items-center gap-2 text-primary font-bold animate-pulse">
                          <span>Hover to see Full Curriculum</span>
                          <ArrowRight className="h-4 w-4" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground bg-muted px-4 py-1.5 rounded-full">
                          Digital Course Access | Live Batches
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Back Side */}
                  <div className="absolute inset-0 h-full w-full rounded-2xl border-2 border-primary bg-primary p-8 text-primary-foreground shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)] overflow-hidden">
                    <div className="flex h-full flex-col">
                      <div className="flex items-center justify-between mb-8 border-b border-primary-foreground/20 pb-4">
                        <h4 className="font-headline text-2xl font-bold">
                          {service.curriculumTitle}
                        </h4>
                        <span className="text-xs font-bold uppercase tracking-widest bg-white/20 px-3 py-1 rounded-md">
                          {service.modules.length} Modules
                        </span>
                      </div>
                      
                      <div className="flex-1 overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                          {service.modules.map((module, idx) => (
                            <div key={idx} className="flex items-start gap-3 group/item">
                              <div className="mt-1 flex-shrink-0">
                                <CheckCircle2 className="h-4 w-4 text-primary-foreground/70" />
                              </div>
                              <span className="text-sm font-medium leading-tight">
                                {idx + 1}. {module}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 pt-6 border-t border-primary-foreground/20 text-center">
                        <p className="text-sm font-bold uppercase tracking-[0.3em] opacity-80">
                          100% Online Certification Prep
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold font-headline tracking-tight text-primary sm:text-4xl">
              Preview Our Virtual Training
            </h2>
            <p className="text-muted-foreground md:text-lg">
              Watch a sample of our <strong>Live Online</strong> sessions to understand our practical, hands-on teaching methodology.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="aspect-video overflow-hidden rounded-2xl shadow-2xl border-8 border-white">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/J_LGll7KQNk"
                title="SAP Tech Hub Class Demo"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground font-medium">
                *Demo shows real student interaction and live system drill-downs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
