import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useSearch } from "@tanstack/react-router";
import { ArrowRight, CheckCircle, Heart, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import AnimatedSection from "../components/layout/AnimatedSection";
import { useGetStripeSessionStatus } from "../hooks/useQueries";

export default function PaymentSuccessPage() {
  const search = useSearch({ strict: false }) as { session_id?: string };
  const sessionId = search?.session_id || null;
  const { data: status, isLoading } = useGetStripeSessionStatus(sessionId);
  const [dots, setDots] = useState(".");

  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "." : `${prev}.`));
    }, 500);
    return () => clearInterval(interval);
  }, [isLoading]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center pt-16">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-saffron mx-auto mb-4 animate-spin" />
          <p className="font-body text-charcoal/60">
            Confirming your donation{dots}
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-cream flex items-center justify-center pt-16">
      <div className="container mx-auto px-4 max-w-lg text-center">
        <AnimatedSection>
          <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Thank You For Your Generosity
          </h1>
          <p className="text-charcoal/60 font-body text-lg leading-relaxed mb-8">
            Your donation has been received. A digital receipt has been sent to
            your email. Your contribution is funding the dignity of a final
            farewell for someone who needs it.
          </p>

          {status?.__kind__ === "completed" && (
            <div className="bg-saffron/10 border border-saffron/20 rounded-2xl p-5 mb-8 text-left">
              <p className="text-sm text-charcoal/70 font-body">
                <strong className="text-charcoal">Confirmation:</strong>{" "}
                {status.completed.response.slice(0, 100)}...
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <Button className="bg-saffron hover:bg-saffron-dark text-white font-semibold px-8">
                <Heart className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <Link to="/stories">
              <Button
                variant="outline"
                className="border-saffron/30 text-saffron hover:bg-saffron/5"
              >
                Read Impact Stories
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </main>
  );
}
