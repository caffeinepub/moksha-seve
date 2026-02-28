import { Link } from "@tanstack/react-router";
import {
  Facebook,
  Flame,
  Heart,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";

const footerLinks = {
  about: [
    { label: "Our Mission", to: "/about" },
    { label: "Our Impact", to: "/impact" },
    { label: "Stories of Humanity", to: "/stories" },
    { label: "Transparency & Reports", to: "/transparency" },
  ],
  services: [
    { label: "Emergency Cremation", to: "/services" },
    { label: "Financial Support", to: "/services" },
    { label: "Unclaimed Body Program", to: "/services" },
    { label: "Request Assistance", to: "/request-assistance" },
  ],
  getInvolved: [
    { label: "Donate Now", to: "/donate" },
    { label: "Become a Volunteer", to: "/volunteer" },
    { label: "Corporate CSR", to: "/donate" },
    { label: "Contact Us", to: "/contact" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-charcoal text-cream/80">
      <div className="container mx-auto px-4 pt-16 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-cream/10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-saffron flex items-center justify-center">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-display font-bold text-lg text-cream block leading-tight">
                  Moksha Seve
                </span>
                <span className="text-xs text-cream/50 tracking-wider uppercase">
                  Dignity in the Final Journey
                </span>
              </div>
            </Link>
            <p className="text-sm text-cream/60 leading-relaxed mb-6 max-w-xs">
              Ensuring every soul departs with dignity. We provide free
              cremation support and final rites assistance for unclaimed and
              economically vulnerable families.
            </p>
            {/* Contact Info */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 text-sm text-cream/60">
                <Phone className="w-4 h-4 text-saffron shrink-0" />
                <span>+91-XXXX-XXXXXX</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-cream/60">
                <Mail className="w-4 h-4 text-saffron shrink-0" />
                <span>help@mokshaseve.org</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-cream/60">
                <MapPin className="w-4 h-4 text-saffron shrink-0 mt-0.5" />
                <span>NGO Office, Varanasi, Uttar Pradesh, India</span>
              </div>
            </div>
          </div>

          {/* About */}
          <div>
            <h4 className="font-display font-semibold text-cream text-sm mb-4 tracking-wide">
              About
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.about.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-cream/60 hover:text-saffron transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-cream text-sm mb-4 tracking-wide">
              Services
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-cream/60 hover:text-saffron transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="font-display font-semibold text-cream text-sm mb-4 tracking-wide">
              Get Involved
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.getInvolved.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-cream/60 hover:text-saffron transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-cream/40">
            <span>© {year}. Built with</span>
            <Heart className="w-3.5 h-3.5 text-saffron fill-saffron" />
            <span>using</span>
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-saffron hover:text-saffron-light transition-colors"
            >
              caffeine.ai
            </a>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/privacy"
              className="text-xs text-cream/40 hover:text-cream/70 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/privacy"
              className="text-xs text-cream/40 hover:text-cream/70 transition-colors"
            >
              GDPR
            </Link>
            <div className="flex items-center gap-3">
              {(
                [
                  { Icon: Facebook, label: "Facebook" },
                  { Icon: Twitter, label: "Twitter" },
                  { Icon: Instagram, label: "Instagram" },
                  { Icon: Youtube, label: "YouTube" },
                ] as const
              ).map(({ Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  className="w-8 h-8 rounded-full bg-cream/10 flex items-center justify-center hover:bg-saffron/20 hover:text-saffron transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
