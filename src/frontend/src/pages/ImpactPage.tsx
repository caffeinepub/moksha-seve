import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Quote, TrendingUp } from "lucide-react";
import AnimatedSection from "../components/layout/AnimatedSection";
import CounterCard from "../components/layout/CounterCard";

const impactByYear = [
  { year: "2019", cremations: 78, families: 145, cities: 2, fundsINR: "3.2L" },
  { year: "2020", cremations: 184, families: 412, cities: 3, fundsINR: "8.7L" },
  {
    year: "2021",
    cremations: 231,
    families: 580,
    cities: 5,
    fundsINR: "12.4L",
  },
  {
    year: "2022",
    cremations: 298,
    families: 720,
    cities: 8,
    fundsINR: "15.6L",
  },
  {
    year: "2023",
    cremations: 312,
    families: 890,
    cities: 10,
    fundsINR: "18.1L",
  },
  {
    year: "2024",
    cremations: 142,
    families: 503,
    cities: 12,
    fundsINR: "9.8L (ongoing)",
  },
];

const cities = [
  "Varanasi",
  "Prayagraj",
  "Lucknow",
  "Patna",
  "Mumbai",
  "Delhi",
  "Kanpur",
  "Bhopal",
  "Jaipur",
  "Agra",
  "Chennai",
  "Kolkata",
];

export default function ImpactPage() {
  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="bg-charcoal py-24 text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              Our Impact
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-cream mb-4">
              Numbers That Tell a Story
            </h1>
            <p className="text-cream/60 text-lg font-body max-w-2xl mx-auto">
              Every number represents a soul honored, a family supported, and a
              community made more humane.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="bg-sand py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { value: 1200, suffix: "+", label: "Cremations" },
              { value: 3500, suffix: "+", label: "Families Assisted" },
              { value: 400, suffix: "+", label: "Volunteers" },
              { value: 12, suffix: "", label: "Cities" },
              {
                value: 5240,
                suffix: "0+",
                label: "₹ Funds Utilized",
                prefix: "₹",
              },
            ].map((stat) => (
              <AnimatedSection key={stat.label} className="col-span-1">
                <CounterCard
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  prefix={stat.prefix}
                />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Map section */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-14">
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              Where We Work
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              Serving 12+ Cities
            </h2>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto">
            <div className="bg-sand rounded-3xl p-10 shadow-card">
              <div className="flex items-center gap-3 mb-8">
                <MapPin className="w-6 h-6 text-saffron" />
                <h3 className="font-display text-xl font-bold text-charcoal">
                  Active Cities
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-8">
                {cities.map((city, i) => (
                  <AnimatedSection key={city} delay={i * 50}>
                    <div className="bg-cream rounded-xl p-4 text-center shadow-xs border border-border">
                      <MapPin className="w-4 h-4 text-saffron mx-auto mb-2" />
                      <span className="text-sm font-body font-medium text-charcoal">
                        {city}
                      </span>
                    </div>
                  </AnimatedSection>
                ))}
              </div>

              <div className="text-center">
                <p className="text-sm text-charcoal/60 font-body">
                  Expanding to 20+ cities by 2025. Contact us to bring Moksha
                  Seve to your city.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Year-by-Year Table */}
      <section className="py-20 bg-sand">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <TrendingUp className="w-10 h-10 text-saffron mx-auto mb-4" />
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              Year-by-Year
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              Our Growth Story
            </h2>
          </AnimatedSection>

          <div className="max-w-5xl mx-auto overflow-x-auto">
            <table className="w-full bg-cream rounded-2xl shadow-card overflow-hidden">
              <thead>
                <tr className="bg-charcoal text-cream">
                  <th className="text-left px-6 py-4 font-display text-sm font-semibold">
                    Year
                  </th>
                  <th className="text-right px-6 py-4 font-display text-sm font-semibold">
                    Cremations
                  </th>
                  <th className="text-right px-6 py-4 font-display text-sm font-semibold">
                    Families
                  </th>
                  <th className="text-right px-6 py-4 font-display text-sm font-semibold">
                    Cities
                  </th>
                  <th className="text-right px-6 py-4 font-display text-sm font-semibold">
                    Funds Used
                  </th>
                </tr>
              </thead>
              <tbody>
                {impactByYear.map((row, i) => (
                  <tr
                    key={row.year}
                    className={`border-b border-border last:border-0 ${i % 2 === 0 ? "" : "bg-sand/50"}`}
                  >
                    <td className="px-6 py-4 font-display font-bold text-saffron">
                      {row.year}
                    </td>
                    <td className="px-6 py-4 text-right font-body text-charcoal">
                      {row.cremations}
                    </td>
                    <td className="px-6 py-4 text-right font-body text-charcoal">
                      {row.families}
                    </td>
                    <td className="px-6 py-4 text-right font-body text-charcoal">
                      {row.cities}
                    </td>
                    <td className="px-6 py-4 text-right font-body text-charcoal">
                      ₹{row.fundsINR}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-saffron py-20">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <AnimatedSection>
            <Quote className="w-10 h-10 text-white/50 mx-auto mb-6" />
            <blockquote className="font-display text-2xl md:text-3xl font-bold text-white leading-snug mb-6">
              "Every rupee is accounted for. Every soul is remembered."
            </blockquote>
            <p className="text-white/70 font-body text-sm tracking-widest uppercase">
              — Moksha Seve Transparency Promise
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Allocation Chart */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-4 max-w-3xl">
          <AnimatedSection className="text-center mb-12">
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              Fund Allocation
            </p>
            <h2 className="font-display text-3xl font-bold text-charcoal">
              Where Your Money Goes
            </h2>
          </AnimatedSection>

          <AnimatedSection>
            <Card className="bg-sand border-0 shadow-card">
              <CardContent className="p-8">
                <div className="space-y-5">
                  {[
                    {
                      label: "Direct Services (Cremation, Rituals)",
                      pct: 60,
                      color: "bg-saffron",
                    },
                    {
                      label: "Operations & Field Support",
                      pct: 25,
                      color: "bg-charcoal/60",
                    },
                    {
                      label: "Emergency Reserve Fund",
                      pct: 15,
                      color: "bg-saffron/40",
                    },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-body text-charcoal">
                          {item.label}
                        </span>
                        <span className="font-display font-bold text-charcoal">
                          {item.pct}%
                        </span>
                      </div>
                      <div className="h-3 bg-cream rounded-full overflow-hidden shadow-xs">
                        <div
                          className={`h-full ${item.color} rounded-full`}
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
