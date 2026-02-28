import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Eye, Heart, Shield, Users } from "lucide-react";
import AnimatedSection from "../components/layout/AnimatedSection";

const values = [
  {
    icon: Eye,
    title: "Dignity",
    desc: "Every human life deserves to be honored in death, regardless of social status or financial condition.",
  },
  {
    icon: Heart,
    title: "Compassion",
    desc: "We approach every case with empathy, treating bereaved families as our own in their most vulnerable moments.",
  },
  {
    icon: Shield,
    title: "Transparency",
    desc: "Every rupee donated is publicly accounted for. We publish monthly financial reports without exception.",
  },
  {
    icon: Users,
    title: "Inclusivity",
    desc: "We serve all communities, all faiths, and all backgrounds. No one is turned away in their time of need.",
  },
];

const timeline = [
  {
    year: "2018",
    event: "Founding",
    desc: "Moksha Seve was founded by a group of social workers in Varanasi who witnessed unclaimed bodies awaiting cremation for days.",
  },
  {
    year: "2019",
    event: "First 100 Cases",
    desc: "Completed our first 100 cremation cases, establishing partnerships with two city hospitals and the local municipal authority.",
  },
  {
    year: "2020",
    event: "Pandemic Response",
    desc: "During COVID-19, we assisted over 300 families who could not perform last rites due to lockdown restrictions and fear.",
  },
  {
    year: "2021",
    event: "Multi-City Expansion",
    desc: "Expanded operations to Prayagraj, Lucknow, and Patna. Launched volunteer training program.",
  },
  {
    year: "2022",
    event: "Transparency Portal",
    desc: "Launched our public transparency portal with real-time fund utilization reports — a first among regional NGOs.",
  },
  {
    year: "2024",
    event: "1,200+ Cremations",
    desc: "Crossed the milestone of 1,200 cremations supported, 3,500 families assisted across 12 cities.",
  },
];

const team = [
  {
    name: "Rajesh Kumar Sharma",
    role: "Founder & Executive Director",
    desc: "Social worker with 20 years of experience in humanitarian services across UP.",
    initials: "RK",
  },
  {
    name: "Priya Mishra",
    role: "Operations & Field Coordinator",
    desc: "Former nurse and hospital administrator, leading our hospital coordination program.",
    initials: "PM",
  },
  {
    name: "Arjun Tiwari",
    role: "Finance & Transparency Officer",
    desc: "Chartered accountant ensuring every rupee is accounted for and publicly reported.",
    initials: "AT",
  },
];

export default function AboutPage() {
  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src="/assets/generated/about-hands-flower.dim_800x600.jpg"
          alt="Gentle hands with flower"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <AnimatedSection>
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              Our Mission
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              About Moksha Seve
            </h1>
            <p className="text-white/70 text-lg max-w-2xl font-body">
              A humanitarian organization dedicated to ensuring every soul's
              final journey is marked with dignity.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-4 max-w-4xl">
          <AnimatedSection>
            <div className="prose prose-lg max-w-none font-body text-charcoal/80 leading-relaxed">
              <p className="text-xl md:text-2xl font-display font-semibold text-charcoal leading-relaxed mb-6">
                We believe that every human life, regardless of wealth, status,
                or circumstance, deserves to be honored with dignity at its end.
              </p>
              <p className="mb-5">
                Moksha Seve was born from a simple but profound observation: in
                cities across India, hundreds of unclaimed bodies await
                cremation due to bureaucratic delays, family poverty, or
                complete abandonment. These are not faceless statistics — each
                is a story, a life lived, a person who deserved more.
              </p>
              <p className="mb-5">
                We provide completely free cremation support, financial
                assistance, ritual coordination, and administrative help to two
                groups of people: families who are economically unable to afford
                final rites, and unclaimed individuals with no family to perform
                them. Our work is entirely funded by voluntary donations and CSR
                partnerships.
              </p>
              <p>
                Our mission is not simply logistical — it is deeply human. We
                walk alongside families in their grief, handle paperwork they
                cannot navigate alone, coordinate with hospitals and police
                authorities, and ensure that the last moment of every person's
                life is treated with the reverence it deserves.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-sand">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              What Drives Us
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              Our Core Values
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 80}>
                <Card className="bg-cream border-0 shadow-card h-full text-center">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-full bg-saffron/10 flex items-center justify-center mx-auto mb-5">
                      <v.icon className="w-7 h-7 text-saffron" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-charcoal mb-3">
                      {v.title}
                    </h3>
                    <p className="text-sm text-charcoal/70 font-body leading-relaxed">
                      {v.desc}
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-4 max-w-3xl">
          <AnimatedSection className="text-center mb-14">
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              Our Journey
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              How We Grew
            </h2>
          </AnimatedSection>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-saffron/20" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <AnimatedSection key={item.year} delay={i * 100}>
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-saffron flex items-center justify-center text-white font-display font-bold text-sm z-10">
                      {item.year.slice(2)}
                    </div>
                    <div className="bg-sand rounded-xl p-5 flex-1 shadow-card">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs text-saffron font-body font-semibold uppercase tracking-wide">
                          {item.year}
                        </span>
                        <span className="font-display font-bold text-charcoal text-base">
                          {item.event}
                        </span>
                      </div>
                      <p className="text-sm text-charcoal/70 font-body leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-sand">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              The People Behind The Mission
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              Our Leadership
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, i) => (
              <AnimatedSection key={member.name} delay={i * 100}>
                <Card className="bg-cream border-0 shadow-card text-center">
                  <CardContent className="p-8">
                    <div className="w-20 h-20 rounded-full bg-saffron/10 border-2 border-saffron/20 flex items-center justify-center mx-auto mb-5">
                      <span className="font-display text-2xl font-bold text-saffron">
                        {member.initials}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-charcoal">
                      {member.name}
                    </h3>
                    <p className="text-saffron text-sm font-body mt-1 mb-3">
                      {member.role}
                    </p>
                    <p className="text-xs text-charcoal/60 font-body leading-relaxed">
                      {member.desc}
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal py-16">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl font-bold text-cream mb-4">
              Join Our Mission
            </h2>
            <p className="text-cream/60 font-body mb-8">
              Volunteer, donate, or simply spread the word — every action
              matters.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/volunteer">
                <Button className="bg-saffron hover:bg-saffron-dark text-white">
                  <Users className="w-4 h-4 mr-2" />
                  Become a Volunteer
                </Button>
              </Link>
              <Link to="/donate">
                <Button
                  variant="outline"
                  className="border-cream/30 text-cream hover:bg-cream/10"
                >
                  <Heart className="w-4 h-4 mr-2" />
                  Support Us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
