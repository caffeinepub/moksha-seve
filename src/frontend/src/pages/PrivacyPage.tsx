import { Shield } from "lucide-react";
import AnimatedSection from "../components/layout/AnimatedSection";

export default function PrivacyPage() {
  return (
    <main className="pt-16 min-h-screen bg-cream">
      <section className="bg-charcoal py-20 text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <Shield className="w-10 h-10 text-saffron mx-auto mb-4" />
            <h1 className="font-display text-4xl font-bold text-cream mb-3">
              Privacy Policy & GDPR
            </h1>
            <p className="text-cream/60 font-body">
              Last updated: January 2024
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="prose prose-lg font-body text-charcoal/80 max-w-none">
            <AnimatedSection>
              <h2 className="font-display text-2xl font-bold text-charcoal">
                1. Introduction
              </h2>
              <p>
                Moksha Seve ("we," "us," or "our") is committed to protecting
                your personal information and your right to privacy. This
                Privacy Policy explains how we collect, use, disclose, and
                safeguard your information when you use our services.
              </p>

              <h2 className="font-display text-2xl font-bold text-charcoal mt-8">
                2. Information We Collect
              </h2>
              <p>
                We may collect personal information you voluntarily provide to
                us when you:
              </p>
              <ul>
                <li>Submit an assistance request form</li>
                <li>Make a donation</li>
                <li>Register as a volunteer</li>
                <li>Contact us via form or email</li>
              </ul>
              <p>
                This information may include: name, phone number, email address,
                city/location, and documents you upload.
              </p>

              <h2 className="font-display text-2xl font-bold text-charcoal mt-8">
                3. How We Use Your Information
              </h2>
              <p>We use personal information to:</p>
              <ul>
                <li>Respond to and process assistance requests</li>
                <li>Process donations and issue receipts</li>
                <li>Coordinate volunteer assignments</li>
                <li>Communicate service updates</li>
                <li>Improve our services</li>
              </ul>
              <p>
                We do NOT sell, rent, or trade your personal information to
                third parties.
              </p>

              <h2 className="font-display text-2xl font-bold text-charcoal mt-8">
                4. GDPR Rights (EU/UK Residents)
              </h2>
              <p>
                If you are in the European Union or United Kingdom, you have the
                right to:
              </p>
              <ul>
                <li>Access your personal data</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Object to processing of your data</li>
                <li>Data portability</li>
              </ul>
              <p>
                To exercise these rights, contact us at: privacy@mokshaseve.org
              </p>

              <h2 className="font-display text-2xl font-bold text-charcoal mt-8">
                5. Data Security
              </h2>
              <p>
                All document uploads are encrypted using industry-standard
                AES-256 encryption. Our platform is hosted on the Internet
                Computer blockchain, providing tamper-resistant, decentralized
                data storage.
              </p>

              <h2 className="font-display text-2xl font-bold text-charcoal mt-8">
                6. Document Retention
              </h2>
              <p>
                Case documents and personal records are retained for a minimum
                of 7 years as required by Indian NGO regulations. After this
                period, data is securely deleted.
              </p>

              <h2 className="font-display text-2xl font-bold text-charcoal mt-8">
                7. Contact
              </h2>
              <p>
                For privacy-related queries:{" "}
                <a
                  href="mailto:privacy@mokshaseve.org"
                  className="text-saffron"
                >
                  privacy@mokshaseve.org
                </a>
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </main>
  );
}
