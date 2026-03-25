import {
  ShoppingCart,
  Landmark,
  ClipboardCheck,
  CheckCircle2,
  MonitorPlay,
  ArrowRight
} from "lucide-react";
import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services",
};

const services = [
  {
    icon: <ShoppingCart className="h-10 w-10 text-primary" />,
    title: "SAP SD",
    description: "SAP SD implementation (LIVE Practice/demo will be shown & even students should practice parallelly).",
    curriculumTitle: "SD Implementation Curriculum",
    modules: [
      "Introduction to SAP",
      "Types of projects in SAP",
      "ASAP Methodology",
      "Define & Assign Enterprise structure",
      "Creation of Customer Master data/Partner functions & prerequisites",
      "Creation of Material Master data",
      "Stock updates",
      "Pricing procedure/conditional Techniques",
      "Revenue account Determination",
      "standard order/O2C flow/Cash to sales process",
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
      "Credit Memo Request & Debit memorequest",
      "Special Sales orders-Cash sales/Rush order",
      "Output Determination",
      "Outline Agreements",
      "IDOCS",
      "Batch processing",
      "Legacay/3PL",
      "Scheduling/Running Jobs",
      "Buisness blueprint",
      "RICEF documents",
      "FSD",
      "TSD"
    ],
  },
  {
    icon: <Landmark className="h-10 w-10 text-primary" />,
    title: "SAP FICO",
    description: "Expertise in Financial Accounting & Controlling (100% Online LIVE training).",
    curriculumTitle: "Financial Core Curriculum",
    modules: [
      "Creation of Company",
      "Define Company Code",
      "Assign Company Code to Company",
      "Define Business Area",
      "Fiscal Year Variant",
      "Charts of Accounts",
      "Account Groups",
      "Posting Period Variant",
      "Retained Earnings Account",
      "Document Type and Number Range",
      "Field Status Variant",
      "Tolerance Groups",
      "General Ledger Accounting",
      "Posting Transaction",
      "Parking the Document",
      "Holding the Document",
      "Sample Document.",
      "Recurring Document",
      "Foreign Currency Posting",
      "Interest Calculations",
      "Reversals",
      "Accounts Payable",
      "Creation of Vendor Account Groups",
      "Posting of Purchase Invoice",
      "Check Vendor Line-Item Display",
      "Display Vendor Account Balance",
      "Posting of Outgoing Payment",
      "Part Payments",
      "House Bank",
      "Correspondence / Party Statement of Account",
      "Advance Payments (Down Payments)",
      "Automatic Payment Program",
      "Purchase Returns (Vendor Credit Memo).",
      "Withholding Tax",
      "Accounts Receivable",
      "Posting of Sale Invoice",
      "Display Customer Account Balance",
      "Posting of Incoming Payment",
      "Part Payments",
      "Correspondence / Party Statement of Account",
      "Advance Payments (Down Payments)",
      "Dunning.",
      "Asset Accounting",
      "Copy Reference Chart of Depreciation / Depreciation Areas .",
      "Creation of 0% Tax Codes for Sales and Purchase",
      "GST Configuration",
      "Assign Tax Procedure to Country",
      "Assign Tax Codes for Non-Taxable Transactions",
      "Assign Chart of Depreciation to Company Code",
      "Specify Account Determination",
      "Define Number Range Intervals for Asset Master Records",
      "Define Screen Layout for Asset Master Data",
      "Define Asset Classes",
      "Define Number Ranges for Asset Master Records",
      "CREATION OF ASSET CLASSES",
      "CREATION OF GL ACCOUNTS",
      "ASSIGNMENT OF ACCOUNTS FOR AUTOMATIC POSTINGS",
      "DEFINE MULTILEVEL METHODS",
      "MAINTAIN PERIOD CONTROL METHOD",
      "MAINTAIN DEPRECIATION KEY",
      "DETERMINE THE DEPRECIATION AREAS IN THE ASSET CLASS",
      "SPECIFY DOCUMENT TYPE FOR POSTING DEPRECIATION",
      "NUMBER RANGES FOR DOCUMENT TYPE",
      "SPECIFY INTERVALS AND POSTING RULES",
      "SPECIFY ROUNDING OFF NET BOOK VALUE OF DEPRECIATION",
      "DEFINE SCREEN LAYOUT FOR ASSET MASTER DATA (EXTENDED)",
      "DEFINE SCREEN LAYOUT FOR ASSET DEPRECIATION AREAS",
      "MAIN ASSET MASTER RECORD CREATION",
      "SUB- ASSET MASTER CREATION",
      "POSTING OF PURCHASE OFF MAIN ASSET",
      "POSTING OF PURCHASE OF SUB- ASSETS",
      "ASSET EXPLORER",
      "DEFINE FINANCIAL STATEMENTS",
      "CONTROLLING",
      "CONTROLLING AREA",
      "COST ELEMENT ACCOUNTING",
      "COST CENTER ACCOUNTING",
      "PROFIT CENTER ACCOUNTING",
      "CREATION OF DISTUBUTION AND ASSESSMENT CYCLE",
      "INTERNAL ORDER",
      "BUDGET AND AVAILABILITY CONTROL",
      "PROFITABLITY ANALYSIS",
      "SAP-MM integration (P2P process)",
      "SAP-SD integraon (O2C process)",
      "LEGACY SYSTEM MIGRATION WORKBENCH"
    ],
  },
  {
    icon: <ClipboardCheck className="h-10 w-10 text-primary" />,
    title: "Testing (HPALM)",
    description: "Software testing with HP ALM methodology (Online Workshops).",
    curriculumTitle: "Testing Concepts",
    modules: [
      "Testing tool-HP ALM/Spira",
      "Testing – Basics & fundamentals of testing",
      "Types of testing- Functional testing -System/System-Integration/User acceptance/Regression testing",
      "Defect life cycle",
      "Dashboard-how to extract reports-share the status report",
      "How to write Test Scenarios/Test cases/Test steps/RICEF linkage and execution",
      "Test strategy documents",
      "Preparing daily status reports/weekly status reports/Monthly status reports",
      "Meaning of SOW & SLA documents",
      "LIVE demo will be shown in project how this SAP SD implemented projects are used by end users"
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="w-full py-20 md:py-32 bg-gradient-to-b from-secondary/50 to-background relative overflow-hidden border-b">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6 animate-fade-in-up">
            <MonitorPlay className="h-3 w-3" />
            100% Virtual Classroom
          </div>
          <h1 className="text-4xl font-extrabold font-headline tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl mb-6 animate-fade-in-up delay-75">
            Our Core Specializations
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl leading-relaxed animate-fade-in-up delay-150">
            Focused SAP training paths conducted entirely <strong className="text-foreground border-b-2 border-primary/30 pb-0.5">Online</strong>. 
            Hover over a card to view the detailed module list.
          </p>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 max-w-4xl mx-auto">
            {services.map((service) => (
              <div
                key={service.title}
                className="group relative h-[550px] md:h-[500px] [perspective:2000px] mx-auto w-full max-w-2xl"
              >
                <div className="relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* Front Side */}
                  <div className="absolute inset-0 h-full w-full rounded-2xl border-2 bg-card p-8 shadow-lg [backface-visibility:hidden]">
                    <div className="flex h-full flex-col items-center justify-center text-center space-y-6">
                      <div className="rounded-full bg-primary/10 p-5 ring-4 ring-primary/5">
                        {service.icon}
                      </div>
                      <div className="space-y-3">
                        <h3 className="font-headline text-3xl font-bold text-primary">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground text-lg max-w-md italic">
                          {service.description}
                        </p>
                      </div>
                      <div className="flex flex-col items-center gap-4 pt-4">
                        <div className="inline-flex items-center gap-2 text-primary font-bold animate-pulse text-sm">
                          <span>Hover to see Full Curriculum</span>
                          <ArrowRight className="h-4 w-4" />
                        </div>
                        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
                          Live Online Batches Only
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Back Side */}
                  <div className="absolute inset-0 h-full w-full rounded-2xl border-2 border-primary bg-primary p-6 md:p-8 text-primary-foreground shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)] overflow-hidden">
                    <div className="flex h-full flex-col">
                      <div className="flex items-center justify-between mb-4 border-b border-primary-foreground/20 pb-4">
                        <h4 className="font-headline text-xl font-bold">
                          {service.curriculumTitle}
                        </h4>
                        <span className="text-[10px] font-bold uppercase tracking-widest bg-white/20 px-2.5 py-1 rounded-md">
                          {service.modules.length} Modules
                        </span>
                      </div>
                      
                      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                          {service.modules.map((module, idx) => (
                            <div key={idx} className="flex items-start gap-2 group/item">
                              <div className="mt-1 flex-shrink-0">
                                <CheckCircle2 className="h-3 w-3 text-primary-foreground/80" />
                              </div>
                              <span className="text-[12px] font-medium leading-tight">
                                {idx + 1}. {module}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-primary-foreground/20 text-center">
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-80">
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
          </div>
        </div>
      </section>
    </>
  );
}
