import { Activity, ArrowRight, Building2, Clock3, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import useScrollAnimation from "@/hooks/useScrollAnimation";

const proofMetrics = [
  {
    icon: Building2,
    value: "50+",
    label: "Facilities Onboarded",
    note: "Across healthcare, hospitality, and enterprise",
    accent: "bg-primary/10 text-primary",
  },
  {
    icon: Clock3,
    value: "2h 15m",
    label: "Avg Ticket Resolution",
    note: "Faster issue closure with SLA tracking",
    accent: "bg-accent/20 text-accent-foreground",
  },
  {
    icon: ShieldCheck,
    value: "99%",
    label: "Operational Uptime",
    note: "Built with secure and stable cloud architecture",
    accent: "bg-primary/10 text-primary",
  },
  {
    icon: Activity,
    value: "24/7",
    label: "Live Visibility",
    note: "Real-time dashboards for every department",
    accent: "bg-accent/20 text-accent-foreground",
  },
];

const capabilities = [
  "Preventive Maintenance",
  "Housekeeping Workflows",
  "Asset Lifecycle Tracking",
  "Vendor and AMC Management",
  "Audit and Compliance Logs",
  "Role-based Access Control",
];

const HomepageSpotlightSection = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.15 });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-14 lg:py-20 bg-gradient-to-b from-[#edf6ff] via-white to-[#f4fbe9] border-y border-border/60"
    >
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />

      <div className="container relative mx-auto px-4 lg:px-8">
        <div className={`max-w-4xl mx-auto text-center mb-10 ${isVisible ? "scroll-fade-up" : "scroll-hidden"}`}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-primary/20 text-primary text-sm font-medium mb-4 shadow-sm">
            <Sparkles className="w-4 h-4" />
            Home Page Spotlight
          </span>
          <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-bold text-foreground mb-5 leading-tight">
            A Command Center Built To Keep
            <br />
            Your Facility Always In Control
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            TechFacilityHub combines maintenance, housekeeping, compliance, and assets into one operational layer so your
            teams move faster with fewer surprises.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {proofMetrics.map((item, index) => (
            <div
              key={item.label}
              className={`rounded-2xl border border-border/60 bg-white/90 p-5 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-500 ${
                isVisible ? `scroll-blur-in stagger-${Math.min(index + 1, 4)}` : "scroll-hidden"
              }`}
            >
              <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl mb-4 ${item.accent}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <p className="font-display text-3xl font-bold text-foreground mb-1">{item.value}</p>
              <p className="font-semibold text-foreground mb-1 text-sm">{item.label}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.note}</p>
            </div>
          ))}
        </div>

        <div className={`mt-8 max-w-5xl mx-auto ${isVisible ? "scroll-fade-up" : "scroll-hidden"}`}>
          <div className="rounded-2xl border border-primary/15 bg-white/80 backdrop-blur-sm p-5 md:p-6">
            <div className="flex flex-wrap gap-2 mb-5">
              {capabilities.map((item) => (
                <span key={item} className="px-3 py-1.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {item}
                </span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                Everything your operations team needs from first complaint to final compliance report.
              </p>
              <div className="flex items-center gap-3">
                <Link to="/services">
                  <Button variant="outline" className="rounded-full px-5">
                    Explore Modules
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="hero" className="rounded-full px-6">
                    Book a Demo
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomepageSpotlightSection;
