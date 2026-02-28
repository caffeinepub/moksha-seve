import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  Building,
  Calendar,
  Flame,
  Heart,
  Loader2,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { DonationType } from "../backend";
import AnimatedSection from "../components/layout/AnimatedSection";
import {
  useCreateCheckoutSession,
  useIsStripeConfigured,
} from "../hooks/useQueries";
import { useSubmitContactMessage } from "../hooks/useQueries";

const amountsOneTime = [500, 1000, 2000, 5000];
const amountsMonthly = [500, 1000, 2000];

function DonationAmountSelector({
  amounts,
  selected,
  onSelect,
  prefix = "₹",
  suffix = "",
}: {
  amounts: number[];
  selected: number | null;
  onSelect: (v: number) => void;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <div className="flex flex-wrap gap-3">
      {amounts.map((amt) => (
        <button
          key={amt}
          type="button"
          onClick={() => onSelect(amt)}
          className={cn(
            "px-5 py-3 rounded-xl border-2 font-display font-bold text-lg transition-all",
            selected === amt
              ? "bg-saffron border-saffron text-white shadow-saffron"
              : "bg-sand border-border text-charcoal hover:border-saffron/40",
          )}
        >
          {prefix}
          {amt.toLocaleString()}
          {suffix}
        </button>
      ))}
    </div>
  );
}

function AllocationDisplay() {
  const items = [
    { label: "Direct Services", pct: 60, color: "bg-saffron" },
    { label: "Operations", pct: 25, color: "bg-charcoal/60" },
    { label: "Emergency Fund", pct: 15, color: "bg-saffron/40" },
  ];

  return (
    <div className="mt-6 pt-6 border-t border-border">
      <p className="text-xs text-charcoal/50 font-body uppercase tracking-widest mb-4">
        How donations are used
      </p>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-charcoal/70 font-body">{item.label}</span>
              <span className="font-body font-semibold text-charcoal">
                {item.pct}%
              </span>
            </div>
            <div className="h-2 bg-sand-dark rounded-full overflow-hidden">
              <div
                className={`h-full ${item.color} rounded-full`}
                style={{ width: `${item.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DonatePage() {
  const checkout = useCreateCheckoutSession();
  const { data: stripeConfigured } = useIsStripeConfigured();
  const submitContact = useSubmitContactMessage();

  // One-time
  const [oneTimeAmount, setOneTimeAmount] = useState<number | null>(1000);
  const [customOneTime, setCustomOneTime] = useState("");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");

  // Monthly
  const [monthlyAmount, setMonthlyAmount] = useState<number | null>(1000);

  // Sponsor
  const [sponsorAmount, setSponsorAmount] = useState<number | null>(3000);

  // CSR form
  const [csrName, setCsrName] = useState("");
  const [csrOrg, setCsrOrg] = useState("");
  const [csrEmail, setCsrEmail] = useState("");
  const [csrMessage, setCsrMessage] = useState("");
  const [csrSent, setCsrSent] = useState(false);

  const getEffectiveAmount = (amount: number | null, custom: string) => {
    if (custom) return Number.parseInt(custom) || 0;
    return amount || 0;
  };

  const handleDonate = async (
    _type: DonationType,
    amount: number,
    label: string,
  ) => {
    if (amount <= 0) {
      toast.error("Please select or enter a valid amount.");
      return;
    }

    if (!stripeConfigured) {
      toast.error("Payment is not configured yet. Please contact us directly.");
      return;
    }

    try {
      const session = await checkout.mutateAsync([
        {
          productName: `Moksha Seve — ${label}`,
          currency: "inr",
          quantity: BigInt(1),
          priceInCents: BigInt(amount * 100),
          productDescription:
            "Donation to Moksha Seve for free cremation and dignified farewell services",
        },
      ]);
      window.location.href = session.url;
    } catch (error) {
      console.error(error);
      toast.error("Payment setup failed. Please try again or contact us.");
    }
  };

  const handleCSRSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitContact.mutateAsync({
        isEmergency: false,
        messageId: BigInt(0),
        subject: `CSR Partnership Inquiry - ${csrOrg}`,
        name: csrName,
        submittedAt: BigInt(Date.now()) * BigInt(1_000_000),
        isRead: false,
        email: csrEmail,
        message: csrMessage,
        phone: "",
      });
      setCsrSent(true);
      toast.success(
        "Your CSR inquiry has been submitted. We'll be in touch shortly.",
      );
    } catch {
      toast.error("Failed to submit. Please try again.");
    }
  };

  return (
    <main className="pt-16 min-h-screen bg-cream">
      {/* Header */}
      <section className="bg-saffron/5 border-b border-saffron/10 py-16 text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <Heart className="w-12 h-12 text-saffron mx-auto mb-4" />
            <h1 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-3">
              Donate Now
            </h1>
            <p className="text-charcoal/60 font-body text-lg max-w-xl mx-auto">
              ₹3,000 covers the complete cremation of one person. Your
              generosity gives a final dignity.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <Tabs defaultValue="onetime">
            <AnimatedSection>
              <TabsList className="w-full grid grid-cols-4 mb-10 bg-sand">
                <TabsTrigger
                  value="onetime"
                  className="text-xs sm:text-sm data-[state=active]:bg-saffron data-[state=active]:text-white"
                >
                  <Heart className="w-3.5 h-3.5 mr-1.5 hidden sm:inline" />
                  One-Time
                </TabsTrigger>
                <TabsTrigger
                  value="monthly"
                  className="text-xs sm:text-sm data-[state=active]:bg-saffron data-[state=active]:text-white"
                >
                  <Calendar className="w-3.5 h-3.5 mr-1.5 hidden sm:inline" />
                  Monthly
                </TabsTrigger>
                <TabsTrigger
                  value="sponsor"
                  className="text-xs sm:text-sm data-[state=active]:bg-saffron data-[state=active]:text-white"
                >
                  <Flame className="w-3.5 h-3.5 mr-1.5 hidden sm:inline" />
                  Sponsor
                </TabsTrigger>
                <TabsTrigger
                  value="csr"
                  className="text-xs sm:text-sm data-[state=active]:bg-saffron data-[state=active]:text-white"
                >
                  <Building className="w-3.5 h-3.5 mr-1.5 hidden sm:inline" />
                  CSR
                </TabsTrigger>
              </TabsList>
            </AnimatedSection>

            {/* ONE TIME */}
            <TabsContent value="onetime">
              <AnimatedSection>
                <Card className="border-0 shadow-card bg-sand">
                  <CardHeader>
                    <CardTitle className="font-display text-2xl text-charcoal">
                      One-Time Donation
                    </CardTitle>
                    <p className="text-sm text-charcoal/60 font-body">
                      Make a single contribution to fund our services.
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Label className="font-body text-sm text-charcoal mb-3 block">
                        Select Amount
                      </Label>
                      <DonationAmountSelector
                        amounts={amountsOneTime}
                        selected={customOneTime ? null : oneTimeAmount}
                        onSelect={(v) => {
                          setOneTimeAmount(v);
                          setCustomOneTime("");
                        }}
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="customAmt"
                        className="font-body text-sm text-charcoal mb-1.5"
                      >
                        Or Enter Custom Amount (₹)
                      </Label>
                      <Input
                        id="customAmt"
                        type="number"
                        value={customOneTime}
                        onChange={(e) => {
                          setCustomOneTime(e.target.value);
                          setOneTimeAmount(null);
                        }}
                        placeholder="Enter amount"
                        className="bg-cream border-border max-w-xs"
                        min="100"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label
                          htmlFor="dName"
                          className="font-body text-sm text-charcoal mb-1.5"
                        >
                          Donor Name
                        </Label>
                        <Input
                          id="dName"
                          value={donorName}
                          onChange={(e) => setDonorName(e.target.value)}
                          placeholder="Your name"
                          className="bg-cream border-border"
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="dEmail"
                          className="font-body text-sm text-charcoal mb-1.5"
                        >
                          Email (for receipt)
                        </Label>
                        <Input
                          id="dEmail"
                          type="email"
                          value={donorEmail}
                          onChange={(e) => setDonorEmail(e.target.value)}
                          placeholder="your@email.com"
                          className="bg-cream border-border"
                        />
                      </div>
                    </div>
                    <Button
                      className="w-full bg-saffron hover:bg-saffron-dark text-white font-semibold py-5 text-base"
                      onClick={() =>
                        handleDonate(
                          DonationType.oneTime,
                          getEffectiveAmount(oneTimeAmount, customOneTime),
                          "One-Time Donation",
                        )
                      }
                      disabled={checkout.isPending}
                    >
                      {checkout.isPending ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          Donate ₹
                          {getEffectiveAmount(
                            oneTimeAmount,
                            customOneTime,
                          ).toLocaleString()}
                        </>
                      )}
                    </Button>
                    <AllocationDisplay />
                  </CardContent>
                </Card>
              </AnimatedSection>
            </TabsContent>

            {/* MONTHLY */}
            <TabsContent value="monthly">
              <AnimatedSection>
                <Card className="border-0 shadow-card bg-sand">
                  <CardHeader>
                    <CardTitle className="font-display text-2xl text-charcoal">
                      Monthly Supporter Program
                    </CardTitle>
                    <p className="text-sm text-charcoal/60 font-body">
                      Become a regular supporter and provide sustained impact.
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Label className="font-body text-sm text-charcoal mb-3 block">
                        Select Monthly Amount
                      </Label>
                      <DonationAmountSelector
                        amounts={amountsMonthly}
                        selected={monthlyAmount}
                        onSelect={setMonthlyAmount}
                        suffix="/mo"
                      />
                    </div>
                    <div className="bg-saffron/5 border border-saffron/20 rounded-xl p-4">
                      <p className="text-sm text-charcoal/70 font-body">
                        <strong className="text-charcoal">
                          ₹{(monthlyAmount || 0).toLocaleString()}/month
                        </strong>{" "}
                        = approximately{" "}
                        <strong className="text-saffron">
                          {monthlyAmount === 500
                            ? "half a cremation"
                            : monthlyAmount === 1000
                              ? "one cremation every 3 months"
                              : "2+ cremations per quarter"}
                        </strong>{" "}
                        funded per year.
                      </p>
                    </div>
                    <Button
                      className="w-full bg-saffron hover:bg-saffron-dark text-white font-semibold py-5 text-base"
                      onClick={() =>
                        handleDonate(
                          DonationType.monthly,
                          monthlyAmount || 0,
                          "Monthly Donation",
                        )
                      }
                      disabled={checkout.isPending}
                    >
                      {checkout.isPending ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          Start Monthly Support — ₹
                          {(monthlyAmount || 0).toLocaleString()}/mo
                        </>
                      )}
                    </Button>
                    <AllocationDisplay />
                  </CardContent>
                </Card>
              </AnimatedSection>
            </TabsContent>

            {/* SPONSOR */}
            <TabsContent value="sponsor">
              <AnimatedSection>
                <Card className="border-0 shadow-card bg-sand">
                  <CardHeader>
                    <CardTitle className="font-display text-2xl text-charcoal">
                      Sponsor a Cremation
                    </CardTitle>
                    <p className="text-sm text-charcoal/60 font-body">
                      Your donation directly and completely covers the cremation
                      of one individual.
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="bg-saffron/10 border border-saffron/20 rounded-xl p-5">
                      <Flame className="w-8 h-8 text-saffron mb-3" />
                      <p className="font-body text-charcoal/80 text-sm leading-relaxed">
                        When you sponsor a cremation, you provide everything
                        needed: body transport, cremation site fees, wood and
                        materials, ritual items, and administrative
                        documentation. A completion report is shared with you.
                      </p>
                    </div>
                    <div>
                      <Label className="font-body text-sm text-charcoal mb-3 block">
                        Select Package
                      </Label>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          {
                            amt: 3000,
                            label: "Standard",
                            desc: "Complete cremation with basic rites",
                          },
                          {
                            amt: 5000,
                            label: "Complete",
                            desc: "Full rites with priest and memorial record",
                          },
                        ].map((opt) => (
                          <button
                            key={opt.amt}
                            type="button"
                            onClick={() => setSponsorAmount(opt.amt)}
                            className={cn(
                              "text-left p-5 rounded-xl border-2 transition-all",
                              sponsorAmount === opt.amt
                                ? "border-saffron bg-saffron/5"
                                : "border-border bg-cream hover:border-saffron/30",
                            )}
                          >
                            <div className="font-display text-2xl font-bold text-saffron mb-1">
                              ₹{opt.amt.toLocaleString()}
                            </div>
                            <div className="text-sm font-body font-semibold text-charcoal">
                              {opt.label}
                            </div>
                            <div className="text-xs text-charcoal/60 font-body mt-1">
                              {opt.desc}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                    <Button
                      className="w-full bg-saffron hover:bg-saffron-dark text-white font-semibold py-5 text-base"
                      onClick={() =>
                        handleDonate(
                          DonationType.sponsorCremation,
                          sponsorAmount || 0,
                          "Sponsor a Cremation",
                        )
                      }
                      disabled={checkout.isPending}
                    >
                      {checkout.isPending ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          Sponsor Now — ₹{(sponsorAmount || 0).toLocaleString()}
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </TabsContent>

            {/* CSR */}
            <TabsContent value="csr">
              <AnimatedSection>
                <Card className="border-0 shadow-card bg-sand">
                  <CardHeader>
                    <CardTitle className="font-display text-2xl text-charcoal">
                      Corporate CSR Partnership
                    </CardTitle>
                    <p className="text-sm text-charcoal/60 font-body">
                      Partner with us through your company's CSR program. We
                      provide full compliance reports, impact data, and
                      co-branding opportunities.
                    </p>
                  </CardHeader>
                  <CardContent>
                    {csrSent ? (
                      <div className="text-center py-10">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                          <Shield className="w-8 h-8 text-green-600" />
                        </div>
                        <h3 className="font-display text-xl font-bold text-charcoal mb-2">
                          Inquiry Submitted!
                        </h3>
                        <p className="text-charcoal/60 font-body text-sm">
                          Our CSR team will contact you within 2 business days.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleCSRSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <Label className="font-body text-sm text-charcoal mb-1.5">
                              Contact Name *
                            </Label>
                            <Input
                              value={csrName}
                              onChange={(e) => setCsrName(e.target.value)}
                              className="bg-cream border-border"
                              required
                            />
                          </div>
                          <div>
                            <Label className="font-body text-sm text-charcoal mb-1.5">
                              Organisation *
                            </Label>
                            <Input
                              value={csrOrg}
                              onChange={(e) => setCsrOrg(e.target.value)}
                              className="bg-cream border-border"
                              required
                            />
                          </div>
                        </div>
                        <div>
                          <Label className="font-body text-sm text-charcoal mb-1.5">
                            Work Email *
                          </Label>
                          <Input
                            type="email"
                            value={csrEmail}
                            onChange={(e) => setCsrEmail(e.target.value)}
                            className="bg-cream border-border"
                            required
                          />
                        </div>
                        <div>
                          <Label className="font-body text-sm text-charcoal mb-1.5">
                            Partnership Interest / Budget Range
                          </Label>
                          <Textarea
                            value={csrMessage}
                            onChange={(e) => setCsrMessage(e.target.value)}
                            className="bg-cream border-border resize-none"
                            rows={4}
                            placeholder="Tell us about your organisation's CSR goals and expected budget..."
                          />
                        </div>
                        <Button
                          type="submit"
                          className="w-full bg-charcoal hover:bg-charcoal/90 text-cream font-semibold py-5"
                          disabled={submitContact.isPending}
                        >
                          {submitContact.isPending ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                          ) : (
                            "Send CSR Inquiry"
                          )}
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </AnimatedSection>
            </TabsContent>
          </Tabs>

          {/* Security Note */}
          <AnimatedSection delay={200} className="mt-8 text-center">
            <div className="flex items-center justify-center gap-2 text-xs text-charcoal/40 font-body">
              <Shield className="w-3.5 h-3.5" />
              Secure payments via Stripe. 256-bit SSL encryption. GDPR
              compliant. 80G certificate applicable.
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
