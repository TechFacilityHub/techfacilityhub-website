import useScrollAnimation from "@/hooks/useScrollAnimation";
import { Cloud, Lock, Server, ShieldCheck } from "lucide-react";

const PartnersSection = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  const trustIndicators = [
    { icon: ShieldCheck, text: "Healthcare-focused Workflows" },
    { icon: Cloud, text: "Scalable SaaS Architecture" },
    { icon: Server, text: "Cloud-based & Secure" },
    { icon: Lock, text: "API-ready for Integrations" },
  ];

  return (
    <section className="py-12 bg-gradient-to-r from-[#edf6ff] via-white to-[#f4faec] border-y border-border/50" ref={sectionRef}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className={`text-center mb-8 ${isVisible ? "scroll-fade-up" : "scroll-hidden"}`}>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground font-semibold mb-2">Platform Strength</p>
          <p className="text-base md:text-lg font-semibold text-foreground">Built for reliability, scale, and secure day-to-day operations.</p>
        </div>
        
        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-6xl mx-auto ${isVisible ? "scroll-fade-up stagger-2" : "scroll-hidden"}`}>
          {trustIndicators.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl border border-border/60 bg-white/90 px-4 py-3 text-muted-foreground hover:text-foreground hover:border-primary/25 hover:shadow-md transition-all group cursor-default"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                <item.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
              </div>
              <span className="text-sm font-medium">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
