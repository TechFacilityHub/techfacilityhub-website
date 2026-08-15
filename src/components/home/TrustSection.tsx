import { Building2, CircleCheckBig, FileCheck2, ShieldCheck, Users } from "lucide-react";
import useScrollAnimation from "@/hooks/useScrollAnimation";

const trustSignals = [
  {
    icon: Users,
    title: "Built With Real Operations Teams",
    description: "Workflows shaped by day-to-day facility managers, supervisors, and technicians.",
  },
  {
    icon: FileCheck2,
    title: "Audit-ready Documentation",
    description: "Every ticket, checklist, and maintenance event is logged and searchable.",
  },
  {
    icon: ShieldCheck,
    title: "Secure and Scalable Cloud",
    description: "Enterprise-grade infrastructure ready for facilities of any size.",
  },
];

const readinessBadges = [
  "Role-based Permissions",
  "Multi-site Management",
  "Preventive Maintenance Plans",
  "NABH-aligned Checklists",
  "Vendor and AMC Tracking",
  "Mobile-ready Operations",
];

const proofStats = [
  { icon: Building2, value: "50+", label: "Facilities Managed" },
  { icon: CircleCheckBig, value: "100%", label: "Digital Tracking Coverage" },
  { icon: ShieldCheck, value: "99%", label: "System Reliability" },
];

const TrustSection = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section className="py-16 lg:py-20 bg-gradient-to-b from-white via-[#f7fbff] to-[#f4faec]" ref={sectionRef}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className={`max-w-5xl mx-auto ${isVisible ? "scroll-fade-up" : "scroll-hidden"}`}>
          {/* Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium mb-4 border border-accent/30">
              Operational Confidence
            </span>
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
              Trusted Infrastructure For
              <br />
              Mission-Critical Facility Work
            </h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-3xl mx-auto">
              From compliance audits to urgent maintenance tickets, TechFacilityHub gives teams a dependable system that
              keeps operations transparent and accountable.
            </p>
          </div>

          {/* Trust Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {trustSignals.map((signal, index) => (
              <div
                key={index}
                className={`group text-center p-6 rounded-2xl bg-white border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-500 ${
                  isVisible ? `scroll-blur-in stagger-${index + 1}` : "scroll-hidden"
                }`}
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 mx-auto group-hover:bg-primary group-hover:shadow-lg transition-all duration-300">
                  <signal.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {signal.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {signal.description}
                </p>
              </div>
            ))}
          </div>

          <div className={`rounded-2xl border border-primary/20 bg-white/85 backdrop-blur-sm p-6 lg:p-8 ${isVisible ? "scroll-fade-up" : "scroll-hidden"}`}>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {proofStats.map((item) => (
                <div key={item.label} className="rounded-xl bg-gradient-to-b from-white to-secondary/30 border border-border/60 p-4">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary mb-3">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <p className="font-display text-2xl font-bold text-foreground">{item.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {readinessBadges.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium"
                >
                  <CircleCheckBig className="w-3.5 h-3.5" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
