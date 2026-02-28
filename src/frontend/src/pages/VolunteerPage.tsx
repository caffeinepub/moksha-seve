import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  CheckCircle,
  FileText,
  Loader2,
  Stethoscope,
  ToggleLeft,
  ToggleRight,
  Truck,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { VolunteerRole } from "../backend";
import AnimatedSection from "../components/layout/AnimatedSection";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetVolunteerProfile,
  useRegisterVolunteer,
  useToggleVolunteerAvailability,
} from "../hooks/useQueries";

const roles = [
  {
    value: VolunteerRole.groundSupport,
    icon: Users,
    title: "Ground Volunteers",
    desc: "On-ground support at cremation and memorial sites. Requires physical presence and emotional resilience.",
  },
  {
    value: VolunteerRole.medicalLiaison,
    icon: Stethoscope,
    title: "Medical Liaison",
    desc: "Interface with hospitals, doctors, and medical staff to coordinate body release and paperwork.",
  },
  {
    value: VolunteerRole.documentation,
    icon: FileText,
    title: "Documentation Support",
    desc: "Handle legal paperwork, death certificates, and official documentation processes.",
  },
  {
    value: VolunteerRole.transportation,
    icon: Truck,
    title: "Transportation Assistance",
    desc: "Coordinate and provide transport for body movement, volunteer mobilization, and material logistics.",
  },
];

function VolunteerDashboard({ userId: _userId }: { userId: string }) {
  const { data: profile, isLoading } = useGetVolunteerProfile();
  const toggle = useToggleVolunteerAvailability();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-saffron border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!profile) return null;

  const roleLabel =
    roles.find((r) => r.value === profile.role)?.title || profile.role;

  return (
    <Card className="border-0 shadow-card bg-sand">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-display text-xl text-charcoal">
            Your Volunteer Dashboard
          </CardTitle>
          <Badge className="bg-saffron text-white text-xs">{roleLabel}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="bg-cream rounded-xl p-4 text-center shadow-xs">
            <div className="font-display text-3xl font-bold text-saffron">
              {profile.assignedCases.length}
            </div>
            <div className="text-xs text-charcoal/60 font-body mt-1">
              Assigned Cases
            </div>
          </div>
          <div className="bg-cream rounded-xl p-4 text-center shadow-xs">
            <div className="font-display text-2xl font-bold text-charcoal truncate">
              {profile.city}
            </div>
            <div className="text-xs text-charcoal/60 font-body mt-1">
              Your City
            </div>
          </div>
          <div className="bg-cream rounded-xl p-4 text-center shadow-xs col-span-2 sm:col-span-1">
            <div
              className={cn(
                "font-display text-2xl font-bold",
                profile.availability ? "text-green-600" : "text-charcoal/40",
              )}
            >
              {profile.availability ? "Active" : "Offline"}
            </div>
            <div className="text-xs text-charcoal/60 font-body mt-1">
              Availability
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between bg-cream rounded-xl p-4">
          <div>
            <p className="font-body font-semibold text-charcoal text-sm">
              Availability Toggle
            </p>
            <p className="text-xs text-charcoal/60 font-body">
              Toggle to receive location-based case alerts
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              toggle.mutate(undefined, {
                onSuccess: () => toast.success("Availability updated"),
              })
            }
            disabled={toggle.isPending}
            className="text-saffron"
          >
            {profile.availability ? (
              <ToggleRight className="w-10 h-10" />
            ) : (
              <ToggleLeft className="w-10 h-10 text-charcoal/30" />
            )}
          </button>
        </div>

        <div>
          <p className="text-xs text-charcoal/50 font-body mb-2">
            Volunteer ID: {profile.volunteerId.toString()}
          </p>
          <p className="text-xs text-charcoal/50 font-body">
            Email: {profile.email}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function VolunteerPage() {
  const { identity } = useInternetIdentity();
  const register = useRegisterVolunteer();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [role, setRole] = useState<VolunteerRole>(VolunteerRole.groundSupport);
  const [registered, setRegistered] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !city) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await register.mutateAsync({
        city,
        userId: identity!.getPrincipal(),
        joinedAt: BigInt(Date.now()) * BigInt(1_000_000),
        role,
        fullName,
        assignedCases: [],
        email,
        availability: true,
        volunteerId: BigInt(0),
        phone,
      });
      setRegistered(true);
      toast.success("You're registered as a volunteer!");
    } catch (error) {
      console.error(error);
      toast.error("Registration failed. Please try again.");
    }
  };

  return (
    <main className="pt-16 min-h-screen bg-cream">
      {/* Hero */}
      <section className="bg-charcoal py-24 text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <Users className="w-12 h-12 text-saffron mx-auto mb-4" />
            <h1 className="font-display text-4xl md:text-6xl font-bold text-cream mb-4">
              Become a Volunteer
            </h1>
            <p className="text-cream/60 text-lg font-body max-w-2xl mx-auto">
              Join 400+ volunteers across 12 cities. Your time and compassion
              can give someone a dignified farewell.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Role Cards */}
      <section className="py-20 bg-sand">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              Volunteer Roles
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
              Find Your Role
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((r, i) => (
              <AnimatedSection key={r.value} delay={i * 80}>
                <Card className="bg-cream border-0 shadow-card h-full">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-saffron/10 flex items-center justify-center mx-auto mb-5">
                      <r.icon className="w-7 h-7 text-saffron" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-charcoal mb-3">
                      {r.title}
                    </h3>
                    <p className="text-sm text-charcoal/70 font-body leading-relaxed">
                      {r.desc}
                    </p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard (if logged in) */}
      {identity && (
        <section className="py-12 bg-cream border-b border-border">
          <div className="container mx-auto px-4 max-w-2xl">
            <AnimatedSection>
              <VolunteerDashboard userId={identity.getPrincipal().toString()} />
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Registration Form */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 max-w-2xl">
          <AnimatedSection className="text-center mb-10">
            <p className="text-saffron text-sm uppercase tracking-widest font-body mb-3">
              Join Us
            </p>
            <h2 className="font-display text-3xl font-bold text-charcoal">
              Volunteer Registration
            </h2>
            {!identity && (
              <p className="text-charcoal/60 font-body text-sm mt-2">
                Login required to register as a volunteer.
              </p>
            )}
          </AnimatedSection>

          {registered ? (
            <AnimatedSection>
              <Card className="border-0 shadow-card bg-sand text-center py-12">
                <CardContent>
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-charcoal mb-3">
                    Welcome to the Team!
                  </h3>
                  <p className="text-charcoal/70 font-body mb-2">
                    You've been registered as a{" "}
                    <strong>
                      {roles.find((r) => r.value === role)?.title}
                    </strong>{" "}
                    volunteer.
                  </p>
                  <p className="text-sm text-charcoal/50 font-body">
                    Our coordinator will reach out within 48 hours to brief you
                    on your first assignment.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ) : (
            <AnimatedSection>
              <Card className="border-0 shadow-card bg-sand">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="font-body text-sm text-charcoal mb-1.5">
                          Full Name *
                        </Label>
                        <Input
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="bg-cream border-border"
                          placeholder="Your full name"
                          required
                        />
                      </div>
                      <div>
                        <Label className="font-body text-sm text-charcoal mb-1.5">
                          Phone *
                        </Label>
                        <Input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="bg-cream border-border"
                          placeholder="+91-XXXXX-XXXXX"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                          City *
                        </Label>
                        <Input
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="bg-cream border-border"
                          placeholder="e.g. Varanasi"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="font-body text-sm text-charcoal mb-3 block">
                        Your Role *
                      </Label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {roles.map((r) => (
                          <button
                            key={r.value}
                            type="button"
                            onClick={() => setRole(r.value)}
                            className={cn(
                              "flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all",
                              role === r.value
                                ? "border-saffron bg-saffron/5"
                                : "border-border bg-cream hover:border-saffron/30",
                            )}
                          >
                            <r.icon
                              className={cn(
                                "w-5 h-5 shrink-0",
                                role === r.value
                                  ? "text-saffron"
                                  : "text-charcoal/50",
                              )}
                            />
                            <span
                              className={cn(
                                "text-sm font-body font-medium",
                                role === r.value
                                  ? "text-charcoal"
                                  : "text-charcoal/70",
                              )}
                            >
                              {r.title}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-saffron hover:bg-saffron-dark text-white font-semibold py-5"
                      disabled={!identity || register.isPending}
                    >
                      {register.isPending ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Registering...
                        </>
                      ) : !identity ? (
                        "Please Login to Register"
                      ) : (
                        "Register as Volunteer"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </AnimatedSection>
          )}
        </div>
      </section>
    </main>
  );
}
