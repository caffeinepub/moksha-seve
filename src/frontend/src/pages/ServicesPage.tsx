import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  Flame,
  HandCoins,
  Heart,
  Phone,
} from "lucide-react";
import AnimatedSection from "../components/layout/AnimatedSection";

const services = [
  {
    icon: Flame,
    title: "Emergency Cremation Assistance",
    tagline: "Available 24/7 — no cost to family",
    color: "text-destructive",
    bgColor: "bg-urgent-red-light",
    points: [
      "Immediate body pickup within hours of notification",
      "Full legal and documentation coordination",
      "Respectful, dignified cremation process",
      "Post-cremation family support and follow-up",
      "Available round the clock, 365 days a year",
    ],
  },
  {
    icon: HandCoins,
    title: "Financial Support for Low-Income Families",
    tagline: "Complete coverage — zero financial burden",
    color: "text-saffron",
    bgColor: "bg-saffron-light/20",
    points: [
      "Full cremation charges covered entirely",
      "Ritual material support provided",
      "Priest arrangement upon family's request",
      "Follow-up family counseling and emotional support",
      "Death certificate and documentation assistance",
    ],
  },
  {
    icon: Heart,
    title: "Unclaimed Body Dignified Farewell Program",
    tagline: "No soul left behind",
    color: "text-saffron",
    bgColor: "bg-sand",
    points: [
      "Active collaboration with hospital and police authorities",
      "Proper final rites conducted with full respect",
      "Fully documented, transparent process on record",
      "Memorial records maintained permanently",
      "Community notification and outreach",
    ],
  },
];

const steps = [
  {
    num: "01",
    label: "Report",
    desc: "Submit a case via our website form or call our emergency helpline — available 24/7.",
  },
  {
    num: "02",
    label: "Review",
    desc: "Our team reviews the case within 30 minutes and assigns a priority level.",
  },
  {
    num: "03",
    label: "Assign",
    desc: "A trained volunteer team is assigned and dispatched to the location immediately.",
  },
  {
    num: "04",
    label: "Complete",
    desc: "Cremation and rites are completed with full dignity. Family receives a detailed report.",
  },
];

export default function ServicesPage() {
  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="bg-charcoal py-24 text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              What We Do
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-cream mb-4">
              Our Services
            </h1>
            <p className="text-cream/60 text-lg font-body max-w-2xl mx-auto">
              All services are provided completely free of charge, funded by the
              generosity of our donors.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="space-y-14">
            {services.map((service, i) => (
              <AnimatedSection
                key={service.title}
                delay={i * 100}
                direction={i % 2 === 0 ? "left" : "right"}
              >
                <Card className="border-0 shadow-card overflow-hidden">
                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-5 gap-0">
                      {/* Icon Panel */}
                      <div
                        className={`md:col-span-2 ${service.bgColor} p-10 flex flex-col justify-center`}
                      >
                        <service.icon
                          className={`w-14 h-14 ${service.color} mb-5`}
                        />
                        <h2 className="font-display text-2xl font-bold text-charcoal mb-2">
                          {service.title}
                        </h2>
                        <p className="text-sm text-charcoal/60 font-body italic">
                          {service.tagline}
                        </p>
                      </div>

                      {/* Points */}
                      <div className="md:col-span-3 bg-cream p-10">
                        <ul className="space-y-4">
                          {service.points.map((point) => (
                            <li key={point} className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
                              <span className="text-charcoal/80 font-body text-sm leading-relaxed">
                                {point}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-sand">
        <div className="container mx-auto px-4 max-w-5xl">
          <AnimatedSection className="text-center mb-14">
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              Process
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              How It Works
            </h2>
            <p className="text-charcoal/60 font-body mt-4 max-w-xl mx-auto">
              From your first call to the completion of final rites — a simple,
              efficient, compassionate process.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* Connector line */}
            <div
              className="hidden md:block absolute top-8 left-1/8 right-1/8 h-px bg-saffron/20"
              style={{ left: "12.5%", right: "12.5%" }}
            />

            {steps.map((step, i) => (
              <AnimatedSection key={step.num} delay={i * 100}>
                <div className="text-center relative">
                  <div className="w-16 h-16 rounded-full bg-saffron/10 border-2 border-saffron/30 flex items-center justify-center mx-auto mb-5 relative z-10 bg-sand">
                    <span className="font-display text-lg font-bold text-saffron">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-charcoal mb-2">
                    {step.label}
                  </h3>
                  <p className="text-sm text-charcoal/70 font-body leading-relaxed">
                    {step.desc}
                  </p>
                  {i < steps.length - 1 && (
                    <ArrowRight className="hidden md:block absolute top-5 -right-3 w-5 h-5 text-saffron/40 z-20" />
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-saffron py-16">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl font-bold text-white mb-4">
              Need Help Right Now?
            </h2>
            <p className="text-white/80 font-body mb-8">
              Our team is available around the clock. Never hesitate to reach
              out.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/request-assistance">
                <Button
                  size="lg"
                  className="bg-white text-saffron-dark hover:bg-cream font-semibold px-8"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Request Emergency Help
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 font-semibold px-8"
                >
                  Contact Our Team
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
