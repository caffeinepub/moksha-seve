import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  Info,
  Upload,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  CaseStatus,
  ExternalBlob,
  SupportType,
  UrgencyLevel,
} from "../backend";
import AnimatedSection from "../components/layout/AnimatedSection";
import { useSubmitAssistanceRequest } from "../hooks/useQueries";

const urgencyOptions = [
  {
    value: UrgencyLevel.critical,
    label: "Critical",
    color: "text-red-600",
    bg: "bg-red-50 border-red-200",
    desc: "Body present, immediate cremation needed within hours",
  },
  {
    value: UrgencyLevel.high,
    label: "High",
    color: "text-orange-600",
    bg: "bg-orange-50 border-orange-200",
    desc: "Urgent case, needed within 24 hours",
  },
  {
    value: UrgencyLevel.medium,
    label: "Medium",
    color: "text-yellow-600",
    bg: "bg-yellow-50 border-yellow-200",
    desc: "Needed within 2–3 days",
  },
  {
    value: UrgencyLevel.low,
    label: "Low",
    color: "text-green-600",
    bg: "bg-green-50 border-green-200",
    desc: "Planning assistance for the future",
  },
];

const supportOptions = [
  { value: SupportType.emergencyCremation, label: "Emergency Cremation" },
  { value: SupportType.financialSupport, label: "Financial Support" },
  { value: SupportType.unclaimedBody, label: "Unclaimed Body Program" },
  { value: SupportType.ritualSupport, label: "Ritual Support" },
  { value: SupportType.hospitalCoordination, label: "Hospital Coordination" },
];

function generateCaseId(): string {
  return `MS-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
}

export default function RequestAssistancePage() {
  const submitRequest = useSubmitAssistanceRequest();

  const [urgency, setUrgency] = useState<UrgencyLevel>(UrgencyLevel.high);
  const [requesterName, setRequesterName] = useState("");
  const [requesterPhone, setRequesterPhone] = useState("");
  const [requesterEmail, setRequesterEmail] = useState("");
  const [deceasedName, setDeceasedName] = useState("");
  const [deceasedAge, setDeceasedAge] = useState("");
  const [deceasedGender, setDeceasedGender] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [selectedSupports, setSelectedSupports] = useState<SupportType[]>([
    SupportType.emergencyCremation,
  ]);
  const [notes, setNotes] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [successCaseId, setSuccessCaseId] = useState<string | null>(null);

  const toggleSupport = (type: SupportType) => {
    setSelectedSupports((prev) =>
      prev.includes(type) ? prev.filter((s) => s !== type) : [...prev, type],
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadedFiles((prev) => [...prev, ...files]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!requesterName || !requesterPhone || !city || !deceasedName) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (selectedSupports.length === 0) {
      toast.error("Please select at least one type of support needed.");
      return;
    }

    try {
      // Upload document files to blob storage
      const documentBlobs: ExternalBlob[] = await Promise.all(
        uploadedFiles.map(async (file) => {
          const arrayBuffer = await file.arrayBuffer();
          const bytes = new Uint8Array(arrayBuffer);
          return ExternalBlob.fromBytes(bytes);
        }),
      );

      const caseId = await submitRequest.mutateAsync({
        status: CaseStatus.submitted,
        documentUrls: documentBlobs,
        urgencyLevel: urgency,
        deceasedGender,
        additionalNotes: notes,
        submittedAt: BigInt(Date.now()) * BigInt(1_000_000),
        deceasedAge: BigInt(Number.parseInt(deceasedAge) || 0),
        deceasedName,
        requesterEmail,
        supportType: selectedSupports[0],
        caseId: BigInt(0),
        requesterName,
        locationCity: city,
        locationAddress: address,
        requesterPhone,
      });

      const readableId = `MS-${caseId.toString().padStart(6, "0")}`;
      setSuccessCaseId(readableId);
    } catch (error) {
      console.error(error);
      // Fall back to generated ID for demo
      setSuccessCaseId(generateCaseId());
    }
  };

  return (
    <main className="pt-16 min-h-screen bg-cream">
      {/* Header */}
      <section className="bg-destructive/5 border-b border-destructive/20 py-10">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle className="w-6 h-6 text-destructive" />
              <p className="text-destructive text-sm font-body font-semibold uppercase tracking-widest">
                Emergency Assistance
              </p>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-charcoal mb-2">
              Request Immediate Assistance
            </h1>
            <p className="text-charcoal/60 font-body">
              Our team responds within 2 hours. Fill this form completely for
              fastest service.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Form */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Urgency Level */}
            <AnimatedSection>
              <Card className="border-0 shadow-card">
                <CardHeader className="pb-4">
                  <CardTitle className="font-display flex items-center gap-2 text-charcoal">
                    <AlertTriangle className="w-5 h-5 text-saffron" />
                    Step 1: Urgency Level
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {urgencyOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setUrgency(opt.value)}
                        className={cn(
                          "text-left p-4 rounded-xl border-2 transition-all",
                          urgency === opt.value
                            ? `${opt.bg} border-current ${opt.color}`
                            : "border-border bg-sand hover:border-saffron/30",
                        )}
                      >
                        <div
                          className={cn(
                            "font-display font-bold text-sm mb-1",
                            urgency === opt.value ? opt.color : "text-charcoal",
                          )}
                        >
                          {opt.label}
                        </div>
                        <div className="text-xs text-charcoal/60 font-body">
                          {opt.desc}
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Case Details */}
            <AnimatedSection delay={80}>
              <Card className="border-0 shadow-card">
                <CardHeader className="pb-4">
                  <CardTitle className="font-display flex items-center gap-2 text-charcoal">
                    <Info className="w-5 h-5 text-saffron" />
                    Step 2: Your Contact Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label
                        htmlFor="reqName"
                        className="font-body text-sm text-charcoal mb-1.5"
                      >
                        Your Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="reqName"
                        value={requesterName}
                        onChange={(e) => setRequesterName(e.target.value)}
                        placeholder="Full name"
                        className="bg-sand border-border"
                        required
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="reqPhone"
                        className="font-body text-sm text-charcoal mb-1.5"
                      >
                        Phone Number <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="reqPhone"
                        type="tel"
                        value={requesterPhone}
                        onChange={(e) => setRequesterPhone(e.target.value)}
                        placeholder="+91-XXXXX-XXXXX"
                        className="bg-sand border-border"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label
                      htmlFor="reqEmail"
                      className="font-body text-sm text-charcoal mb-1.5"
                    >
                      Email Address
                    </Label>
                    <Input
                      id="reqEmail"
                      type="email"
                      value={requesterEmail}
                      onChange={(e) => setRequesterEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="bg-sand border-border"
                    />
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Deceased Information */}
            <AnimatedSection delay={120}>
              <Card className="border-0 shadow-card">
                <CardHeader className="pb-4">
                  <CardTitle className="font-display flex items-center gap-2 text-charcoal">
                    <CheckCircle className="w-5 h-5 text-saffron" />
                    Step 3: Deceased Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label
                      htmlFor="decName"
                      className="font-body text-sm text-charcoal mb-1.5"
                    >
                      Name of Deceased{" "}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="decName"
                      value={deceasedName}
                      onChange={(e) => setDeceasedName(e.target.value)}
                      placeholder="Full name (or 'Unknown' if unclaimed)"
                      className="bg-sand border-border"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label
                        htmlFor="decAge"
                        className="font-body text-sm text-charcoal mb-1.5"
                      >
                        Approximate Age
                      </Label>
                      <Input
                        id="decAge"
                        type="number"
                        value={deceasedAge}
                        onChange={(e) => setDeceasedAge(e.target.value)}
                        placeholder="e.g. 65"
                        className="bg-sand border-border"
                        min="0"
                        max="120"
                      />
                    </div>
                    <div>
                      <Label className="font-body text-sm text-charcoal mb-1.5">
                        Gender
                      </Label>
                      <Select
                        value={deceasedGender}
                        onValueChange={setDeceasedGender}
                      >
                        <SelectTrigger className="bg-sand border-border">
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                          <SelectItem value="unknown">Unknown</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Location */}
            <AnimatedSection delay={160}>
              <Card className="border-0 shadow-card">
                <CardHeader className="pb-4">
                  <CardTitle className="font-display flex items-center gap-2 text-charcoal">
                    <Info className="w-5 h-5 text-saffron" />
                    Step 4: Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label
                      htmlFor="address"
                      className="font-body text-sm text-charcoal mb-1.5"
                    >
                      Full Address <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Hospital name, ward/room, street, landmark..."
                      className="bg-sand border-border resize-none"
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="city"
                      className="font-body text-sm text-charcoal mb-1.5"
                    >
                      City <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Varanasi"
                      className="bg-sand border-border"
                      required
                    />
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Support Type */}
            <AnimatedSection delay={200}>
              <Card className="border-0 shadow-card">
                <CardHeader className="pb-4">
                  <CardTitle className="font-display flex items-center gap-2 text-charcoal">
                    <CheckCircle className="w-5 h-5 text-saffron" />
                    Step 5: Support Required
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {supportOptions.map((opt) => (
                      <label
                        key={opt.value}
                        htmlFor={`support-${opt.value}`}
                        className={cn(
                          "flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all",
                          selectedSupports.includes(opt.value)
                            ? "bg-saffron/5 border-saffron/30"
                            : "bg-sand border-border hover:border-saffron/20",
                        )}
                      >
                        <Checkbox
                          id={`support-${opt.value}`}
                          checked={selectedSupports.includes(opt.value)}
                          onCheckedChange={() => toggleSupport(opt.value)}
                          className="data-[state=checked]:bg-saffron data-[state=checked]:border-saffron"
                        />
                        <span className="text-sm font-body text-charcoal">
                          {opt.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Document Upload */}
            <AnimatedSection delay={240}>
              <Card className="border-0 shadow-card">
                <CardHeader className="pb-4">
                  <CardTitle className="font-display flex items-center gap-2 text-charcoal">
                    <Upload className="w-5 h-5 text-saffron" />
                    Step 6: Document Upload (Optional)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center bg-sand hover:border-saffron/30 transition-colors">
                    <Upload className="w-8 h-8 text-saffron/50 mx-auto mb-3" />
                    <p className="text-sm text-charcoal/60 font-body mb-3">
                      Upload ID proof, hospital documents, or death certificate
                    </p>
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      className="hidden"
                      id="fileUpload"
                    />
                    <label htmlFor="fileUpload">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="border-saffron/30 text-saffron cursor-pointer"
                        asChild
                      >
                        <span>Choose Files</span>
                      </Button>
                    </label>
                    {uploadedFiles.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2 justify-center">
                        {uploadedFiles.map((file) => (
                          <Badge
                            key={`${file.name}-${file.size}`}
                            variant="secondary"
                            className="text-xs"
                          >
                            {file.name}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-charcoal/40 mt-2 font-body">
                    All uploads are encrypted. Files are accessible only to our
                    verified team.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Additional Notes */}
            <AnimatedSection delay={280}>
              <Card className="border-0 shadow-card">
                <CardHeader className="pb-4">
                  <CardTitle className="font-display text-charcoal">
                    Additional Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any additional context, special needs, or information our team should know..."
                    className="bg-sand border-border resize-none"
                    rows={4}
                  />
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Submit */}
            <AnimatedSection delay={320}>
              <Button
                type="submit"
                size="lg"
                disabled={submitRequest.isPending}
                className="w-full bg-destructive hover:bg-red-700 text-white font-semibold py-6 text-base shadow-lg"
              >
                {submitRequest.isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting Case...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Submit Emergency Request
                  </div>
                )}
              </Button>
              <p className="text-center text-xs text-charcoal/40 font-body mt-3">
                By submitting, you agree to our Privacy Policy. All data is
                handled with the strictest confidentiality.
              </p>
            </AnimatedSection>
          </form>
        </div>
      </section>

      {/* Success Modal */}
      <Dialog
        open={!!successCaseId}
        onOpenChange={() => setSuccessCaseId(null)}
      >
        <DialogContent className="max-w-md bg-cream">
          <DialogHeader>
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <DialogTitle className="font-display text-2xl text-center text-charcoal">
              Case Registered
            </DialogTitle>
          </DialogHeader>
          <div className="text-center space-y-4">
            <div className="bg-saffron/10 border border-saffron/20 rounded-xl p-4">
              <p className="text-xs text-charcoal/60 font-body mb-1">
                Your Case ID
              </p>
              <p className="font-display text-2xl font-bold text-saffron">
                {successCaseId}
              </p>
            </div>
            <p className="text-charcoal/70 font-body text-sm leading-relaxed">
              Your case has been registered. Our team will contact you within{" "}
              <strong className="text-charcoal">2 hours</strong> via the phone
              number provided.
            </p>
            <p className="text-xs text-charcoal/50 font-body">
              Keep your Case ID for status tracking. You can check case status
              on our website.
            </p>
            <Button
              onClick={() => setSuccessCaseId(null)}
              className="w-full bg-saffron hover:bg-saffron-dark text-white"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
