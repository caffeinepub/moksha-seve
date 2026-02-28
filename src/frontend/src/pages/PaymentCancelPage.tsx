import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Heart, XCircle } from "lucide-react";
import AnimatedSection from "../components/layout/AnimatedSection";

export default function PaymentCancelPage() {
  return (
    <main className="min-h-screen bg-cream flex items-center justify-center pt-16">
      <div className="container mx-auto px-4 max-w-lg text-center">
        <AnimatedSection>
          <div className="w-24 h-24 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6">
            <XCircle className="w-12 h-12 text-destructive" />
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Payment Cancelled
          </h1>
          <p className="text-charcoal/60 font-body text-lg leading-relaxed mb-8">
            Your payment was not completed. No charges have been made. You can
            try again whenever you're ready — we'll be here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/donate">
              <Button className="bg-saffron hover:bg-saffron-dark text-white font-semibold px-8">
                <Heart className="w-4 h-4 mr-2" />
                Try Again
              </Button>
            </Link>
            <Link to="/">
              <Button
                variant="outline"
                className="border-border text-charcoal hover:bg-sand"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </main>
  );
}
