import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  CheckCircle,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import AnimatedSection from "../components/layout/AnimatedSection";
import { useSubmitContactMessage } from "../hooks/useQueries";

export default function ContactPage() {
  const submit = useSubmitContactMessage();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isEmergency, setIsEmergency] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) {
      toast.error("Please fill in required fields.");
      return;
    }
    try {
      await submit.mutateAsync({
        isEmergency,
        messageId: BigInt(0),
        subject:
          subject || (isEmergency ? "EMERGENCY CONTACT" : "General Inquiry"),
        name,
        submittedAt: BigInt(Date.now()) * BigInt(1_000_000),
        isRead: false,
        email,
        message,
        phone,
      });
      setSent(true);
      toast.success("Message sent successfully.");
    } catch (error) {
      console.error(error);
      toast.error("Failed to send. Please call our helpline directly.");
    }
  };

  return (
    <main className="pt-16 min-h-screen bg-cream">
      {/* Header */}
      <section className="bg-charcoal py-24 text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <Phone className="w-12 h-12 text-saffron mx-auto mb-4" />
            <h1 className="font-display text-4xl md:text-6xl font-bold text-cream mb-3">
              Contact & Emergency
            </h1>
            <p className="text-cream/60 text-lg font-body max-w-xl mx-auto">
              We're available 24 hours a day. If this is an emergency, please
              call us directly.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="bg-destructive/10 border-b border-destructive/20 py-6">
        <div className="container mx-auto px-4 text-center">
          <AnimatedSection>
            <p className="text-sm text-destructive font-body font-semibold mb-3 flex items-center justify-center gap-2">
              <AlertCircle className="w-4 h-4" />
              FOR IMMEDIATE EMERGENCY ASSISTANCE
            </p>
            <a
              href="tel:+911234567890"
              className="inline-flex items-center gap-3 bg-destructive text-white font-display font-bold text-2xl md:text-3xl px-8 py-4 rounded-2xl hover:bg-red-700 transition-colors shadow-lg"
            >
              <Phone className="w-7 h-7" />
              +91-XXXX-XXXXXX
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Left: Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatedSection direction="left">
                <h2 className="font-display text-2xl font-bold text-charcoal mb-6">
                  Get In Touch
                </h2>

                <Card className="bg-sand border-0 shadow-card">
                  <CardContent className="p-6 space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-destructive" />
                      </div>
                      <div>
                        <p className="text-xs text-charcoal/50 font-body uppercase tracking-wide mb-0.5">
                          Emergency Helpline (24/7)
                        </p>
                        <a
                          href="tel:+911234567890"
                          className="font-display font-bold text-charcoal text-lg hover:text-saffron transition-colors"
                        >
                          +91-XXXX-XXXXXX
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                        <MessageSquare className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-xs text-charcoal/50 font-body uppercase tracking-wide mb-0.5">
                          WhatsApp
                        </p>
                        <a
                          href="https://wa.me/911234567890"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-display font-bold text-charcoal text-lg hover:text-green-600 transition-colors flex items-center gap-1"
                        >
                          +91-XXXX-XXXXXX
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-saffron/10 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-saffron" />
                      </div>
                      <div>
                        <p className="text-xs text-charcoal/50 font-body uppercase tracking-wide mb-0.5">
                          Email
                        </p>
                        <a
                          href="mailto:help@mokshaseve.org"
                          className="font-body text-charcoal hover:text-saffron transition-colors"
                        >
                          help@mokshaseve.org
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-charcoal/5 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-charcoal/60" />
                      </div>
                      <div>
                        <p className="text-xs text-charcoal/50 font-body uppercase tracking-wide mb-0.5">
                          Head Office
                        </p>
                        <p className="font-body text-charcoal text-sm leading-relaxed">
                          Moksha Seve NGO
                          <br />
                          Near Dashashwamedh Ghat
                          <br />
                          Varanasi, Uttar Pradesh — 221001
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-saffron/5 border border-saffron/20">
                  <CardContent className="p-5">
                    <p className="text-sm text-charcoal/70 font-body">
                      <strong className="text-charcoal">Response Time:</strong>{" "}
                      Emergency cases — 2 hours. General inquiries — 24 hours.
                      We operate 365 days a year.
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-3">
              <AnimatedSection direction="right" delay={100}>
                <Card className="bg-sand border-0 shadow-card">
                  <CardHeader>
                    <CardTitle className="font-display text-2xl text-charcoal">
                      Send a Message
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {sent ? (
                      <div className="text-center py-10">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                          <CheckCircle className="w-8 h-8 text-green-600" />
                        </div>
                        <h3 className="font-display text-xl font-bold text-charcoal mb-2">
                          Message Sent
                        </h3>
                        <p className="text-charcoal/60 font-body text-sm max-w-xs mx-auto">
                          We've received your message and will respond within 24
                          hours. For emergencies, please call our helpline.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Emergency Toggle */}
                        <label
                          htmlFor="isEmergency"
                          className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${isEmergency ? "bg-destructive/5 border-destructive/30" : "bg-cream border-border"}`}
                        >
                          <Checkbox
                            id="isEmergency"
                            checked={isEmergency}
                            onCheckedChange={(v) => setIsEmergency(!!v)}
                            className="data-[state=checked]:bg-destructive data-[state=checked]:border-destructive"
                          />
                          <div>
                            <p
                              className={`font-body text-sm font-semibold ${isEmergency ? "text-destructive" : "text-charcoal"}`}
                            >
                              This is an emergency
                            </p>
                            <p className="text-xs text-charcoal/50 font-body">
                              Check this if you need immediate assistance
                            </p>
                          </div>
                        </label>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <Label className="font-body text-sm text-charcoal mb-1.5">
                              Name *
                            </Label>
                            <Input
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className="bg-cream border-border"
                              placeholder="Your name"
                              required
                            />
                          </div>
                          <div>
                            <Label className="font-body text-sm text-charcoal mb-1.5">
                              Phone
                            </Label>
                            <Input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="bg-cream border-border"
                              placeholder="+91-XXXXX-XXXXX"
                            />
                          </div>
                        </div>
                        <div>
                          <Label className="font-body text-sm text-charcoal mb-1.5">
                            Email
                          </Label>
                          <Input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="bg-cream border-border"
                            placeholder="your@email.com"
                          />
                        </div>
                        <div>
                          <Label className="font-body text-sm text-charcoal mb-1.5">
                            Subject
                          </Label>
                          <Input
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            className="bg-cream border-border"
                            placeholder="How can we help?"
                          />
                        </div>
                        <div>
                          <Label className="font-body text-sm text-charcoal mb-1.5">
                            Message *
                          </Label>
                          <Textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="bg-cream border-border resize-none"
                            rows={5}
                            placeholder="Describe your situation or inquiry in detail..."
                            required
                          />
                        </div>
                        <Button
                          type="submit"
                          className="w-full bg-charcoal hover:bg-charcoal/90 text-cream font-semibold py-5"
                          disabled={submit.isPending}
                        >
                          {submit.isPending ? (
                            <>
                              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                              Sending...
                            </>
                          ) : (
                            "Send Message"
                          )}
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
