import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart2,
  CheckCircle,
  ChevronDown,
  FileText,
  Loader2,
  Mail,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { CaseStatus } from "../backend";
import AnimatedSection from "../components/layout/AnimatedSection";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetAllAssistanceRequests,
  useGetAllDonations,
  useGetUnreadMessages,
  useIsCallerAdmin,
  useMarkMessageAsRead,
  useUpdateAssistanceRequestStatus,
} from "../hooks/useQueries";

const statusLabels: Record<CaseStatus, string> = {
  [CaseStatus.submitted]: "Submitted",
  [CaseStatus.underReview]: "Under Review",
  [CaseStatus.assigned]: "Assigned",
  [CaseStatus.inProgress]: "In Progress",
  [CaseStatus.completed]: "Completed",
  [CaseStatus.closed]: "Closed",
};

const statusColors: Record<CaseStatus, string> = {
  [CaseStatus.submitted]: "bg-blue-100 text-blue-700",
  [CaseStatus.underReview]: "bg-yellow-100 text-yellow-700",
  [CaseStatus.assigned]: "bg-purple-100 text-purple-700",
  [CaseStatus.inProgress]: "bg-orange-100 text-orange-700",
  [CaseStatus.completed]: "bg-green-100 text-green-700",
  [CaseStatus.closed]: "bg-gray-100 text-gray-700",
};

export default function AdminPage() {
  const { identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();

  const { data: unreadMessages, isLoading: messagesLoading } =
    useGetUnreadMessages();
  const { data: requests, isLoading: requestsLoading } =
    useGetAllAssistanceRequests();
  const { data: donations, isLoading: donationsLoading } = useGetAllDonations();

  const markRead = useMarkMessageAsRead();
  const updateStatus = useUpdateAssistanceRequestStatus();

  if (adminLoading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center pt-16">
        <div className="w-10 h-10 border-2 border-saffron border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!identity || !isAdmin) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center pt-16">
        <div className="text-center">
          <Shield className="w-16 h-16 text-charcoal/20 mx-auto mb-4" />
          <h2 className="font-display text-2xl font-bold text-charcoal mb-2">
            Access Denied
          </h2>
          <p className="text-charcoal/60 font-body">
            You must be an admin to view this page.
          </p>
        </div>
      </div>
    );
  }

  const totalDonations =
    donations?.reduce((acc, d) => acc + Number(d.amount), 0) || 0;

  return (
    <main className="pt-16 min-h-screen bg-cream">
      {/* Header */}
      <section className="bg-charcoal py-16">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-saffron" />
              <div>
                <h1 className="font-display text-3xl font-bold text-cream">
                  Admin Dashboard
                </h1>
                <p className="text-cream/50 font-body text-sm">
                  Moksha Seve — Internal Management
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="py-10 bg-sand">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label: "Unread Messages",
                value: unreadMessages?.length || 0,
                icon: Mail,
                color: "text-red-600",
              },
              {
                label: "Active Requests",
                value:
                  requests?.filter(
                    (r) =>
                      r.status !== CaseStatus.completed &&
                      r.status !== CaseStatus.closed,
                  ).length || 0,
                icon: FileText,
                color: "text-orange-600",
              },
              {
                label: "Total Requests",
                value: requests?.length || 0,
                icon: FileText,
                color: "text-saffron",
              },
              {
                label: "Donations Total",
                value: `₹${(totalDonations / 100).toLocaleString()}`,
                icon: BarChart2,
                color: "text-green-600",
              },
            ].map((item) => (
              <Card key={item.label} className="bg-cream border-0 shadow-card">
                <CardContent className="p-5">
                  <item.icon className={`w-6 h-6 ${item.color} mb-3`} />
                  <div className="font-display text-2xl font-bold text-charcoal">
                    {item.value}
                  </div>
                  <div className="text-xs text-charcoal/60 font-body mt-1">
                    {item.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-10">
        <div className="container mx-auto px-4 max-w-6xl">
          <Tabs defaultValue="messages">
            <TabsList className="bg-sand mb-8">
              <TabsTrigger
                value="messages"
                className="data-[state=active]:bg-saffron data-[state=active]:text-white"
              >
                <Mail className="w-4 h-4 mr-2" />
                Unread Messages ({unreadMessages?.length || 0})
              </TabsTrigger>
              <TabsTrigger
                value="requests"
                className="data-[state=active]:bg-saffron data-[state=active]:text-white"
              >
                <FileText className="w-4 h-4 mr-2" />
                Assistance Requests
              </TabsTrigger>
              <TabsTrigger
                value="donations"
                className="data-[state=active]:bg-saffron data-[state=active]:text-white"
              >
                <BarChart2 className="w-4 h-4 mr-2" />
                Donations
              </TabsTrigger>
            </TabsList>

            {/* Messages */}
            <TabsContent value="messages">
              {messagesLoading ? (
                <div className="flex justify-center py-10">
                  <Loader2 className="w-8 h-8 animate-spin text-saffron" />
                </div>
              ) : !unreadMessages?.length ? (
                <div className="text-center py-16 text-charcoal/40">
                  <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-400" />
                  <p className="font-body">All messages have been read.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {unreadMessages.map((msg) => (
                    <Card
                      key={msg.messageId.toString()}
                      className="border-0 shadow-card bg-sand"
                    >
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap mb-2">
                              <span className="font-display font-bold text-charcoal">
                                {msg.name}
                              </span>
                              {msg.isEmergency && (
                                <Badge className="bg-destructive text-white text-xs">
                                  Emergency
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-saffron font-body mb-1">
                              {msg.subject}
                            </p>
                            <p className="text-sm text-charcoal/70 font-body">
                              {msg.message}
                            </p>
                            <div className="flex gap-4 mt-2 text-xs text-charcoal/40 font-body">
                              <span>{msg.email}</span>
                              <span>{msg.phone}</span>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-saffron/30 text-saffron hover:bg-saffron hover:text-white shrink-0"
                            onClick={() => markRead.mutate(msg.messageId)}
                            disabled={markRead.isPending}
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Mark Read
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Requests */}
            <TabsContent value="requests">
              {requestsLoading ? (
                <div className="flex justify-center py-10">
                  <Loader2 className="w-8 h-8 animate-spin text-saffron" />
                </div>
              ) : !requests?.length ? (
                <div className="text-center py-16 text-charcoal/40 font-body">
                  No assistance requests yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {requests.map((req) => (
                    <Card
                      key={req.caseId.toString()}
                      className="border-0 shadow-card bg-sand"
                    >
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap mb-2">
                              <span className="font-display font-bold text-charcoal text-sm">
                                Case #{req.caseId.toString().padStart(6, "0")}
                              </span>
                              <Badge
                                className={`text-xs ${statusColors[req.status]}`}
                              >
                                {statusLabels[req.status]}
                              </Badge>
                              <Badge className="text-xs bg-destructive/10 text-destructive">
                                {req.urgencyLevel}
                              </Badge>
                            </div>
                            <p className="text-sm text-charcoal/80 font-body">
                              <strong>Deceased:</strong> {req.deceasedName} |{" "}
                              <strong>City:</strong> {req.locationCity}
                            </p>
                            <p className="text-xs text-charcoal/50 font-body mt-1">
                              Requester: {req.requesterName} | Support:{" "}
                              {req.supportType}
                            </p>
                          </div>
                          <Select
                            value={req.status}
                            onValueChange={(val) =>
                              updateStatus.mutate({
                                caseId: req.caseId,
                                newStatus: val as CaseStatus,
                              })
                            }
                          >
                            <SelectTrigger className="w-40 border-border bg-cream text-sm">
                              <SelectValue />
                              <ChevronDown className="w-4 h-4 opacity-50" />
                            </SelectTrigger>
                            <SelectContent>
                              {Object.entries(statusLabels).map(
                                ([value, label]) => (
                                  <SelectItem key={value} value={value}>
                                    {label}
                                  </SelectItem>
                                ),
                              )}
                            </SelectContent>
                          </Select>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Donations */}
            <TabsContent value="donations">
              {donationsLoading ? (
                <div className="flex justify-center py-10">
                  <Loader2 className="w-8 h-8 animate-spin text-saffron" />
                </div>
              ) : !donations?.length ? (
                <div className="text-center py-16 text-charcoal/40 font-body">
                  No donations recorded yet.
                </div>
              ) : (
                <div className="space-y-3">
                  {donations.map((don) => (
                    <Card
                      key={don.donationId.toString()}
                      className="border-0 shadow-card bg-sand"
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <span className="font-display font-bold text-charcoal">
                              {don.donorName || "Anonymous"}
                            </span>
                            <span className="text-xs text-charcoal/50 font-body ml-2">
                              {don.donorEmail}
                            </span>
                            <div className="flex gap-2 mt-1">
                              <Badge className="text-xs bg-saffron/10 text-saffron">
                                {don.donationType}
                              </Badge>
                              <Badge
                                className={`text-xs ${don.status === "completed" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}
                              >
                                {don.status}
                              </Badge>
                            </div>
                          </div>
                          <div className="font-display text-xl font-bold text-saffron">
                            {don.currency.toUpperCase()}{" "}
                            {(Number(don.amount) / 100).toLocaleString()}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </main>
  );
}
