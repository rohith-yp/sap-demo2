import {
  ShoppingCart,
  Landmark,
  ClipboardCheck,
  CheckCircle2,
  MonitorPlay
} from "lucide-react";
import { type Metadata } from "next";
import { ScrollArea } from "@/components/ui/scroll-area";

export const metadata: Metadata = {
  title: "Our Services",
};

const services = [
  {
    icon: <ShoppingCart className="h-12 w-12 text-primary" />,
    title: "SAP SD",
    description: "Complete Sales & Distribution implementation with LIVE practice and parallel student drills.",
    modules: [
      "1. Introduction to SAP",
      "2. Types of projects in SAP",
      "3. ASAP Methodology",
      "4. Define & Assign Enterprise structure",
      "5. Creation of Customer Master data/Partner functions & prerequisites",
      "6. Creation of Material Master data",
      "7. Stock updates",
      "8. Pricing procedure/conditional Techniques",
      "9. Revenue account Determination",
      "10. Standard order/O2C flow/Cash to sales process",
      "11. Controlling data in sales document",
      "12. ITEM categories",
      "13. Schedule Line categories",
      "14. Free Goods",
      "15. Material Listing & Exclusion",
      "16. Cross selling",
      "17. Item proposal",
      "18. Customer Material Info Record",
      "19. Material Determination",
      "20. Bill of Material",
      "21. Third party sales process",
      "22. Intercompany Sales",
      "23. Credit Management",
      "24. Consignment Sales Process",
      "25. Availability Check",
      "26. Types of Availability Check",
      "27. Complaints & Returns",
      "28. Credit Memo Request & Debit memorequest",
      "29. Special Sales orders-Cash sales/Rush order",
      "30. Output Determination",
      "31. Outline Agreements",
      "32. IDOCS",
      "33. Batch processing",
      "34. Legacy/3PL",
      "35. Scheduling/Running Jobs",
      "36. Business blueprint",
      "37. RICEF documents",
      "38. FSD",
      "39. TSD"
    ],
  },
  {
    icon: <Landmark className="h-12 w-12 text-primary" />,
    title: "SAP FICO",
    description: "Expertise in Financial Accounting & Controlling (100% Online).",
    modules: [
      "General Ledger Accounting",
      "Accounts Payable & Receivable",
      "Asset Accounting",
      "Cost Center Accounting",
      "Profit Center Accounting",
      "Remote ERP Access & Training",
      "Financial Statement Versions",
      "New GL Accounting Concepts",
    ],
  },
  {
    icon: <ClipboardCheck className="h-12 w-12 text-primary" />,
    title: "Testing (HPALM)",
    description: "Software testing with HP ALM methodology (Online Workshops).",
    modules: [
      "Test Planning & Strategy",
      "Manual & Automated Testing",
      "Defect Management Life Cycle",
      "Requirement Traceability Matrix",
      "Regression Testing Protocols",
      "HP ALM Virtual Admin Training",
      "UAT Support & Coordination",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="w-full py-16 md:py-24 lg:py-32 bg-secondary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            <MonitorPlay className="h-3 w-3" />
            100% Virtual Classroom
          </div>
          <h1 className="text-3xl font-bold font-headline tracking-tight text-primary sm:text-4xl md:text-5xl">
            Our Core Specializations
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
            All training sessions are conducted <strong>Online</strong>. Hover or tap on the modules below to see the curriculum details.
          </p>
        </div>
      </section>

      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
            {services.map((service) => (
              <div
                key={service.title}
                className="group h-[550px] [perspective:1000px]"
              >
                <div className="relative h-full w-full transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* Front Side */}
                  <div className="absolute inset-0 h-full w-full rounded-xl border bg-card p-8 shadow-sm [backface-visibility:hidden]">
                    <div className="flex h-full flex-col items-center justify-center text-center space-y-6">
                      <div className="rounded-full bg-primary/10 p-4">
                        {service.icon}
                      </div>
                      <h3 className="font-headline text-3xl font-bold text-primary">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-lg italic">
                        {service.description}
                      </p>
                      <div className="pt-4">
                        <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                          Hover for Online Modules
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Back Side */}
                  <div className="absolute inset-0 h-full w-full rounded-xl border bg-primary p-6 text-primary-foreground shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)] overflow-hidden">
                    <div className="flex h-full flex-col">
                      <h4 className="font-headline text-xl font-bold mb-4 border-b border-primary-foreground/20 pb-2">
                        {service.title} Curriculum
                      </h4>
                      <ScrollArea className="flex-1 pr-4">
                        <ul className="space-y-3 pb-4">
                          {service.modules.map((module, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <CheckCircle2 className="h-4 w-4 mt-0.5 text-primary-foreground/80 shrink-0" />
                              <span className="text-sm font-medium leading-tight">
                                {module}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </ScrollArea>
                      <div className="mt-4 text-center border-t border-primary-foreground/10 pt-4">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-primary-foreground/70">
                          Digital Course Access | Live Demos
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

      <section className="w-full py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <h2 className="text-3xl font-bold font-headline tracking-tight text-primary sm:text-4xl">
              See Our Online Classes in Action
            </h2>
            <p className="text-muted-foreground md:text-lg">
              Get a glimpse of our teaching style and the quality of our <strong>virtual</strong> training sessions.
            </p>
          </div>
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="aspect-video overflow-hidden rounded-xl shadow-xl border-4 border-white">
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
