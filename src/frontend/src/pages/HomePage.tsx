import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  Building,
  Flame,
  Globe,
  HandHeart,
  Heart,
  Quote,
  Shield,
  UserCheck,
  Users,
} from "lucide-react";
import AnimatedSection from "../components/layout/AnimatedSection";
import CounterCard from "../components/layout/CounterCard";

const services = [
  {
    icon: Flame,
    title: "Free Cremation Services",
    desc: "Immediate, dignified cremation support provided at absolutely no cost to the bereaved family.",
  },
  {
    icon: Heart,
    title: "Financial Aid for Families",
    desc: "Covering funeral and ritual expenses for those with no means — so loss doesn't add financial burden.",
  },
  {
    icon: HandHeart,
    title: "Ritual & Antim Sanskar Support",
    desc: "Compassionate last rites conducted per the family's wishes, regardless of background or belief.",
  },
  {
    icon: Shield,
    title: "Hospital & Police Coordination",
    desc: "Navigating complex paperwork and bureaucracy during your family's most difficult moments.",
  },
];

export default function HomePage() {
  return (
    <main>
      {/* ─── HERO ──────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src="/assets/generated/hero-sunrise.dim_1600x900.jpg"
          alt="Peaceful sunrise through trees"
          className="absolute inset-0 w-full h-full object-cover z-0"
          loading="eager"
        />
        <div className="hero-gradient absolute inset-0 z-[1]" />

        <div className="relative z-10 container mx-auto px-4 text-center text-white max-w-4xl">
          <div
            className="inline-flex items-center gap-2 bg-saffron/20 border border-saffron/30 rounded-full px-4 py-1.5 text-sm text-saffron-light mb-8 backdrop-blur-sm"
            style={{ animation: "fade-in 0.6s ease both" }}
          >
            <Flame className="w-3.5 h-3.5" />
            Moksha Seve — Dignity in the Final Journey
          </div>

          <h1
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
            style={{ animation: "fade-in 0.7s ease 0.1s both" }}
          >
            Dignity, Compassion, and Support in Life's Final Moments.
          </h1>

          <p
            className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto font-body"
            style={{ animation: "fade-in 0.7s ease 0.2s both" }}
          >
            We provide free cremation support and final rites assistance for
            unclaimed and economically vulnerable families — because every soul
            deserves a dignified farewell.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            style={{ animation: "fade-in 0.7s ease 0.3s both" }}
          >
            <Link to="/request-assistance">
              <Button
                size="lg"
                className="bg-destructive hover:bg-red-700 text-white font-semibold px-8 py-6 text-base shadow-lg"
              >
                <AlertCircle className="w-5 h-5 mr-2" />
                Request Emergency Help
              </Button>
            </Link>
            <Link to="/donate">
              <Button
                size="lg"
                className="bg-saffron hover:bg-saffron-dark text-white font-semibold px-8 py-6 text-base shadow-saffron"
              >
                <Heart className="w-5 h-5 mr-2" />
                Donate Now
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 text-xs"
          style={{ animation: "fade-in 1s ease 0.8s both" }}
        >
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-white/30" />
          Scroll to explore
        </div>
      </section>

      {/* ─── IMPACT COUNTERS ────────────────────────────────── */}
      <section className="bg-sand py-20">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <p className="text-sm text-saffron font-body uppercase tracking-widest mb-3">
              Our Impact
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              Numbers That Carry Weight
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: 1200, suffix: "+", label: "Cremations Supported" },
              { value: 3500, suffix: "+", label: "Families Assisted" },
              { value: 400, suffix: "+", label: "Volunteers" },
              { value: 100, suffix: "%", label: "Transparent Fund Usage" },
            ].map((item) => (
              <AnimatedSection key={item.label} delay={100}>
                <CounterCard {...item} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─────────────────────────────────────── */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-14">
            <p className="text-sm text-saffron font-body uppercase tracking-widest mb-3">
              What We Do
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal mb-4">
              Services Provided Free of Charge
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto font-body">
              Every service we offer is completely free — funded entirely by
              generous donors who believe in the dignity of every human life.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <AnimatedSection key={service.title} delay={i * 80}>
                <Card className="bg-sand border-0 shadow-card hover:shadow-card-hover transition-all duration-300 h-full group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-saffron/10 flex items-center justify-center mb-5 group-hover:bg-saffron/20 transition-colors">
                      <service.icon className="w-6 h-6 text-saffron" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm text-charcoal/70 leading-relaxed font-body">
                      {service.desc}
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-10" delay={300}>
            <Link to="/services">
              <Button
                variant="outline"
                className="border-saffron text-saffron hover:bg-saffron hover:text-white"
              >
                View All Services
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── QUOTE SECTION ────────────────────────────────── */}
      <section className="bg-charcoal py-20">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <AnimatedSection>
            <Quote className="w-10 h-10 text-saffron mx-auto mb-6 opacity-80" />
            <blockquote className="font-display text-2xl md:text-4xl font-bold text-cream leading-tight mb-6">
              "Every soul deserves a dignified farewell, regardless of
              circumstance."
            </blockquote>
            <p className="text-cream/50 font-body text-sm tracking-widest uppercase">
              — Core Belief of Moksha Seve
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── GLOBAL EXPANSION ─────────────────────────────── */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <Globe className="w-16 h-16 text-saffron mb-6" />
              <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal mb-5">
                Expanding Our Reach
              </h2>
              <p className="text-charcoal/70 text-lg leading-relaxed font-body mb-6">
                Now expanding to serve multiple cities across India and beyond.
                Our network of compassionate volunteers and partners is growing
                every day.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  "Varanasi",
                  "Prayagraj",
                  "Lucknow",
                  "Mumbai",
                  "Delhi",
                  "Patna",
                  "Kanpur",
                  "Allahabad",
                  "Jaipur",
                  "Bhopal",
                  "Chennai",
                  "Kolkata",
                ].map((city) => (
                  <span
                    key={city}
                    className="px-3 py-1 bg-sand rounded-full text-xs font-body text-charcoal/70 border border-border"
                  >
                    {city}
                  </span>
                ))}
              </div>
              <Link to="/volunteer">
                <Button className="bg-saffron hover:bg-saffron-dark text-white">
                  <Users className="w-4 h-4 mr-2" />
                  Become a Volunteer
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={150}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Flame, value: "12+", label: "Cities Served" },
                  { icon: Building, value: "50+", label: "Hospital Partners" },
                  { icon: Shield, value: "30+", label: "Police Liaisons" },
                  { icon: Heart, value: "₹52L+", label: "Funds Utilized" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-sand rounded-2xl p-6 text-center shadow-card"
                  >
                    <stat.icon className="w-7 h-7 text-saffron mx-auto mb-3" />
                    <div className="font-display text-2xl font-bold text-charcoal">
                      {stat.value}
                    </div>
                    <div className="text-xs text-charcoal/60 font-body mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ─── CTA STRIP ────────────────────────────────────── */}
      <section className="bg-saffron py-16">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Be Part of the Change
            </h2>
            <p className="text-white/80 text-lg font-body mb-8 max-w-xl mx-auto">
              A small act of giving can provide the final dignity someone
              deserves. Your support matters.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/donate">
                <Button
                  size="lg"
                  className="bg-white text-saffron-dark hover:bg-cream font-semibold px-8"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Donate Now
                </Button>
              </Link>
              <Link to="/stories">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 font-semibold px-8"
                >
                  Read Stories of Impact
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
