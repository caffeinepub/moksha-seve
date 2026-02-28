import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "@tanstack/react-router";
import { Flame, LogIn, LogOut, Menu, Shield, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";
import { useIsCallerAdmin } from "../../hooks/useQueries";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Impact", to: "/impact" },
  { label: "Services", to: "/services" },
  { label: "Get Help", to: "/request-assistance" },
  { label: "Donate", to: "/donate" },
  { label: "Volunteer", to: "/volunteer" },
  { label: "Transparency", to: "/transparency" },
  { label: "Stories", to: "/stories" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: isAdmin } = useIsCallerAdmin();

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
    } else {
      try {
        await login();
      } catch (error: unknown) {
        const err = error as { message?: string };
        if (err.message === "User is already authenticated") {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  const isHome = location.pathname === "/";
  const navBg =
    isScrolled || !isHome
      ? "bg-cream/95 backdrop-blur-md shadow-xs border-b border-border"
      : "bg-transparent";
  const textColor = isScrolled || !isHome ? "text-charcoal" : "text-white";

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        navBg,
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-full bg-saffron flex items-center justify-center shadow-saffron/30 shadow-sm">
            <Flame className="w-4 h-4 text-white" />
          </div>
          <div>
            <span
              className={cn(
                "font-display font-bold text-base leading-tight block",
                textColor,
              )}
            >
              Moksha Seve
            </span>
            <span
              className={cn(
                "text-[10px] leading-tight block tracking-wider uppercase opacity-70",
                textColor,
              )}
            >
              Dignity in the Final Journey
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "nav-link-hover px-3 py-2 text-sm font-medium rounded-md transition-colors",
                textColor,
                location.pathname === link.to
                  ? "text-saffron"
                  : "hover:text-saffron",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Auth + Hamburger */}
        <div className="flex items-center gap-2">
          {isAdmin && (
            <Link to="/admin">
              <Button
                size="sm"
                variant="outline"
                className="hidden sm:flex items-center gap-1 border-saffron text-saffron hover:bg-saffron hover:text-white"
              >
                <Shield className="w-3.5 h-3.5" />
                Admin
              </Button>
            </Link>
          )}
          <Button
            size="sm"
            variant={isAuthenticated ? "outline" : "default"}
            onClick={handleAuth}
            disabled={isLoggingIn}
            className={cn(
              "hidden sm:flex items-center gap-1.5",
              isAuthenticated
                ? "border-border text-charcoal hover:bg-sand"
                : "bg-saffron hover:bg-saffron-dark text-white border-transparent",
            )}
          >
            {isLoggingIn ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                Logging in...
              </>
            ) : isAuthenticated ? (
              <>
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </>
            ) : (
              <>
                <LogIn className="w-3.5 h-3.5" />
                Login
              </>
            )}
          </Button>

          <button
            type="button"
            className={cn(
              "xl:hidden p-2 rounded-md transition-colors",
              textColor,
              "hover:text-saffron",
            )}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="xl:hidden bg-cream border-t border-border shadow-card">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "px-4 py-3 text-sm font-medium rounded-md text-charcoal transition-colors",
                  location.pathname === link.to
                    ? "bg-saffron/10 text-saffron"
                    : "hover:bg-sand hover:text-saffron",
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-border flex flex-col gap-2">
              {isAdmin && (
                <Link to="/admin">
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full border-saffron text-saffron"
                  >
                    <Shield className="w-3.5 h-3.5 mr-1" />
                    Admin Dashboard
                  </Button>
                </Link>
              )}
              <Button
                size="sm"
                onClick={handleAuth}
                disabled={isLoggingIn}
                className={cn(
                  "w-full",
                  isAuthenticated
                    ? "bg-muted text-charcoal hover:bg-sand"
                    : "bg-saffron text-white hover:bg-saffron-dark",
                )}
              >
                {isLoggingIn
                  ? "Logging in..."
                  : isAuthenticated
                    ? "Logout"
                    : "Login"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
