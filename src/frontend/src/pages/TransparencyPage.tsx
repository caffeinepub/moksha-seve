import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart2,
  Camera,
  Download,
  FileText,
  Quote,
  Shield,
  TrendingUp,
} from "lucide-react";
import { ReportType } from "../backend";
import AnimatedSection from "../components/layout/AnimatedSection";
import { useGetAllReports } from "../hooks/useQueries";

const sampleReports = [
  {
    title: "Annual Impact Report 2023",
    type: ReportType.annual,
    year: "2023",
    desc: "Full year summary: 312 cremations, 890 families, fund utilization breakdown.",
  },
  {
    title: "Annual Impact Report 2022",
    type: ReportType.annual,
    year: "2022",
    desc: "312 cremations across 8 cities. First year with full transparency portal.",
  },
  {
    title: "Case Summary Q4 2023",
    type: ReportType.caseSummary,
    year: "2023",
    desc: "Quarterly case analysis with regional breakdown and volunteer performance.",
  },
  {
    title: "Monthly Financial Report — Dec 2023",
    type: ReportType.monthly,
    year: "2023",
    desc: "December 2023 fund inflow, outflow, and balance sheet.",
  },
  {
    title: "Monthly Financial Report — Nov 2023",
    type: ReportType.monthly,
    year: "2023",
    desc: "November 2023 fund inflow, outflow, and balance sheet.",
  },
];

const reportTypeLabel: Record<ReportType, string> = {
  [ReportType.annual]: "Annual",
  [ReportType.caseSummary]: "Case Summary",
  [ReportType.monthly]: "Monthly",
};

const reportTypeBadge: Record<ReportType, string> = {
  [ReportType.annual]: "bg-saffron text-white",
  [ReportType.caseSummary]: "bg-charcoal text-cream",
  [ReportType.monthly]: "bg-sand-dark text-charcoal",
};

export default function TransparencyPage() {
  const { data: reports, isLoading } = useGetAllReports();
  const displayReports =
    reports && reports.length > 0 ? reports : sampleReports;

  return (
    <main className="pt-16 min-h-screen bg-cream">
      {/* Header */}
      <section className="bg-charcoal py-24 text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <Shield className="w-12 h-12 text-saffron mx-auto mb-4" />
            <h1 className="font-display text-4xl md:text-6xl font-bold text-cream mb-3">
              Transparency & Reports
            </h1>
            <p className="text-cream/60 font-body text-lg max-w-2xl mx-auto">
              Every rupee is accounted for. Every soul is remembered. Our
              commitment to transparency is absolute.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Financial Summary */}
      <section className="py-20 bg-sand">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              Financial Overview
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              Fund Summary
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                label: "Total Funds Raised",
                value: "₹52,40,000",
                icon: TrendingUp,
                color: "text-green-600",
              },
              {
                label: "Total Funds Spent",
                value: "₹48,90,000",
                icon: BarChart2,
                color: "text-saffron",
              },
              {
                label: "Cases Fully Funded",
                value: "1,247",
                icon: Shield,
                color: "text-charcoal",
              },
            ].map((item, i) => (
              <AnimatedSection key={item.label} delay={i * 100}>
                <Card className="bg-cream border-0 shadow-card text-center">
                  <CardContent className="p-8">
                    <item.icon
                      className={`w-10 h-10 ${item.color} mx-auto mb-4`}
                    />
                    <div className="font-display text-3xl font-bold text-charcoal mb-2">
                      {item.value}
                    </div>
                    <div className="text-sm text-charcoal/60 font-body">
                      {item.label}
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Expense Breakdown Chart */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 max-w-3xl">
          <AnimatedSection className="text-center mb-12">
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              Fund Allocation
            </p>
            <h2 className="font-display text-3xl font-bold text-charcoal">
              Expense Breakdown
            </h2>
          </AnimatedSection>
          <AnimatedSection>
            <Card className="border-0 shadow-card bg-sand">
              <CardContent className="p-8 md:p-12">
                {/* Horizontal bars */}
                <div className="space-y-6">
                  {[
                    {
                      label: "Direct Services",
                      sublabel:
                        "Cremation, transport, ritual materials, priest fees",
                      pct: 60,
                      color: "bg-saffron",
                    },
                    {
                      label: "Operations",
                      sublabel:
                        "Field staff, volunteer coordination, admin costs",
                      pct: 25,
                      color: "bg-charcoal/70",
                    },
                    {
                      label: "Emergency Reserve",
                      sublabel:
                        "Maintained for immediate response capabilities",
                      pct: 15,
                      color: "bg-saffron/40",
                    },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between mb-1.5">
                        <div>
                          <span className="font-body font-semibold text-charcoal text-sm">
                            {item.label}
                          </span>
                          <span className="text-xs text-charcoal/50 ml-2 font-body hidden sm:inline">
                            — {item.sublabel}
                          </span>
                        </div>
                        <span className="font-display font-bold text-charcoal text-lg">
                          {item.pct}%
                        </span>
                      </div>
                      <div className="h-4 bg-cream rounded-full overflow-hidden shadow-xs">
                        <div
                          className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>
                      <p className="text-xs text-charcoal/40 font-body mt-1 sm:hidden">
                        {item.sublabel}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-border text-center">
                  <p className="text-sm text-charcoal/60 font-body">
                    Financial data verified by independent chartered accountant.
                    Reports published monthly.
                  </p>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>

      {/* Reports List */}
      <section className="py-20 bg-sand">
        <div className="container mx-auto px-4 max-w-4xl">
          <AnimatedSection className="text-center mb-12">
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              Public Documents
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              Downloadable Reports
            </h2>
          </AnimatedSection>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-2 border-saffron border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="space-y-4">
              {displayReports.map((report, i) => {
                const rType =
                  "reportType" in report
                    ? report.reportType
                    : (report as (typeof sampleReports)[0]).type;
                const rTitle = report.title;
                const rDesc =
                  "description" in report
                    ? report.description
                    : (report as (typeof sampleReports)[0]).desc;
                const _rYear =
                  "year" in report && typeof report.year === "object"
                    ? report.year?.toString()
                    : "year" in report
                      ? String(report.year)
                      : "";

                return (
                  <AnimatedSection key={rTitle} delay={i * 60}>
                    <Card className="bg-cream border-0 shadow-card hover:shadow-card-hover transition-shadow">
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-4 flex-1 min-w-0">
                            <div className="w-10 h-10 rounded-xl bg-saffron/10 flex items-center justify-center shrink-0">
                              <FileText className="w-5 h-5 text-saffron" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap mb-1">
                                <h3 className="font-display font-bold text-charcoal text-base">
                                  {rTitle}
                                </h3>
                                <Badge
                                  className={`text-xs ${reportTypeBadge[rType]}`}
                                >
                                  {reportTypeLabel[rType]}
                                </Badge>
                              </div>
                              <p className="text-sm text-charcoal/60 font-body">
                                {rDesc}
                              </p>
                            </div>
                          </div>
                          {"fileUrl" in report && report.fileUrl ? (
                            <a
                              href={report.fileUrl.getDirectURL()}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-saffron/30 text-saffron hover:bg-saffron hover:text-white shrink-0"
                              >
                                <Download className="w-4 h-4 mr-1" />
                                Download
                              </Button>
                            </a>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-border text-charcoal/40 cursor-not-allowed shrink-0"
                              disabled
                            >
                              <Download className="w-4 h-4 mr-1" />
                              PDF
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </AnimatedSection>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Impact Photos */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 max-w-4xl">
          <AnimatedSection className="text-center mb-10">
            <Camera className="w-10 h-10 text-saffron mx-auto mb-4" />
            <h2 className="font-display text-3xl font-bold text-charcoal mb-4">
              Real Impact Photos
            </h2>
            <div className="bg-saffron/5 border border-saffron/20 rounded-xl p-4 max-w-xl mx-auto">
              <p className="text-sm text-charcoal/70 font-body">
                <strong className="text-charcoal">Privacy Notice:</strong> All
                photographs shared in our reports are taken with explicit
                consent from the families involved. No personally identifiable
                information is displayed without written permission.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="aspect-square rounded-xl bg-sand flex items-center justify-center shadow-xs border border-border"
                >
                  <div className="text-center">
                    <Camera className="w-8 h-8 text-saffron/30 mx-auto mb-2" />
                    <p className="text-xs text-charcoal/30 font-body">
                      Photo {n}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-charcoal/40 font-body mt-4">
              Photos published with family consent. Recent field photos
              available upon formal request.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-saffron py-16">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <AnimatedSection>
            <Quote className="w-10 h-10 text-white/40 mx-auto mb-6" />
            <blockquote className="font-display text-2xl md:text-3xl font-bold text-white leading-snug">
              "Every rupee is accounted for. Every soul is remembered."
            </blockquote>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
