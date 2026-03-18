import { useState, useEffect, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { useToast } from "@/hooks/use-toast";
import {
  Phone,
  Search,
  Calendar,
  LogOut,
  Stethoscope,
  Package,
  CheckCircle2,
  Clock,
  Truck,
  ClipboardList,
  UserCheck,
  Activity,
  AlertCircle,
  Bell,
  CalendarCheck,
  Check,
  PhoneCall,
  Eye,
  Sparkles,
  Home,
  FileText,
} from "lucide-react";
import type { Lead, Appointment, DoctorReview, Parcel, Notification, FollowUp, TreatmentPlan } from "@shared/schema";

const PATIENT_TOKEN_KEY = "roota_patient_token";
const PATIENT_LEAD_ID_KEY = "roota_patient_lead_id";
const PATIENT_PHONE_KEY = "roota_patient_phone";
const PATIENT_NAME_KEY = "roota_patient_name";

function getStoredAuth(): { token: string; leadId: number; phone: string; fullName: string } | null {
  const token = localStorage.getItem(PATIENT_TOKEN_KEY);
  const leadId = localStorage.getItem(PATIENT_LEAD_ID_KEY);
  const phone = localStorage.getItem(PATIENT_PHONE_KEY);
  const fullName = localStorage.getItem(PATIENT_NAME_KEY);
  if (token && leadId && phone) {
    return { token, leadId: parseInt(leadId), phone, fullName: fullName || "" };
  }
  return null;
}

function storeAuth(token: string, leadId: number, phone: string, fullName: string) {
  localStorage.setItem(PATIENT_TOKEN_KEY, token);
  localStorage.setItem(PATIENT_LEAD_ID_KEY, leadId.toString());
  localStorage.setItem(PATIENT_PHONE_KEY, phone);
  localStorage.setItem(PATIENT_NAME_KEY, fullName);
}

function clearAuth() {
  localStorage.removeItem(PATIENT_TOKEN_KEY);
  localStorage.removeItem(PATIENT_LEAD_ID_KEY);
  localStorage.removeItem(PATIENT_PHONE_KEY);
  localStorage.removeItem(PATIENT_NAME_KEY);
}

function patientFetch(url: string, token: string, options?: RequestInit): Promise<Response> {
  return fetch(url, {
    ...options,
    headers: {
      ...(options?.headers || {}),
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
}

const journeySteps = [
  { key: "booked", label: "Booked", icon: ClipboardList },
  { key: "assigned", label: "Assigned", icon: UserCheck },
  { key: "visit_done", label: "Visit Done", icon: CheckCircle2 },
  { key: "reviewing", label: "Doctor Reviewing", icon: Stethoscope },
  { key: "shipped", label: "Treatment Shipped", icon: Truck },
];

function getJourneyStep(
  appointments: Appointment[],
  reviews: DoctorReview[],
  parcels: Parcel[]
): number {
  if (parcels.some((p) => p.deliveryStatus === "shipped" || p.deliveryStatus === "delivered")) return 4;
  if (reviews.some((r) => r.reviewStatus === "completed")) return 3;
  if (appointments.some((a) => a.status === "completed")) return 2;
  if (appointments.some((a) => a.status === "scheduled" || a.status === "in_progress")) return 1;
  if (appointments.length > 0) return 0;
  return -1;
}

function getSeverityColor(severity: string | null) {
  switch (severity) {
    case "mild": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";
    case "moderate": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300";
    case "severe": return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300";
    case "advanced": return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";
    default: return "";
  }
}

function getStatusVariant(status: string): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "completed": return "default";
    case "scheduled": return "secondary";
    case "cancelled": return "destructive";
    default: return "outline";
  }
}

function getDeliveryVariant(status: string): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "delivered": return "default";
    case "shipped": return "secondary";
    case "processing": return "outline";
    default: return "outline";
  }
}

function getScoreColor(score: number | null) {
  if (!score) return "text-muted-foreground";
  if (score >= 80) return "text-green-600 dark:text-green-400";
  if (score >= 60) return "text-yellow-600 dark:text-yellow-400";
  if (score >= 40) return "text-orange-600 dark:text-orange-400";
  return "text-red-600 dark:text-red-400";
}

export default function Dashboard() {
  usePageMeta({
    title: "My Dashboard - Track Your Treatment",
    description: "Track your hair treatment journey with Roota Hair Clinic. View appointments, doctor reviews, and treatment delivery status.",
  });

  const { toast } = useToast();
  const queryClientInstance = useQueryClient();

  const [phone, setPhone] = useState("");
  const [auth, setAuth] = useState<{ token: string; leadId: number; phone: string; fullName: string } | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [autoLoginChecked, setAutoLoginChecked] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    const stored = getStoredAuth();
    if (stored) {
      setAuth(stored);
    }
    setAutoLoginChecked(true);
  }, []);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const handleRequestOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmedPhone = phone.trim();
    if (trimmedPhone.length < 10) return;
    setLoginLoading(true);
    setLoginError("");
    try {
      const res = await fetch("/api/patient/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: trimmedPhone }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setLoginError(data.error || "No record found for this phone number. Please check and try again.");
        return;
      }
      setOtpSent(true);
      setOtpCode("");
      setResendCooldown(30);
      setLoginError("");
    } catch {
      setLoginError("Failed to send OTP. Please try again.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedPhone = phone.trim();
    if (otpCode.length !== 6) return;
    setVerifyLoading(true);
    setLoginError("");
    try {
      const res = await fetch("/api/patient/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: trimmedPhone, code: otpCode }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setLoginError(data.error || "Invalid or expired OTP. Please try again.");
        return;
      }
      const data = await res.json();
      storeAuth(data.token, data.leadId, trimmedPhone, data.fullName);
      setAuth({ token: data.token, leadId: data.leadId, phone: trimmedPhone, fullName: data.fullName });
      setLoginError("");
      setOtpSent(false);
      setOtpCode("");
    } catch {
      setLoginError("Verification failed. Please try again.");
    } finally {
      setVerifyLoading(false);
    }
  };

  const handleResendOtp = () => {
    if (resendCooldown > 0) return;
    handleRequestOtp();
  };

  const handleLogout = useCallback(() => {
    clearAuth();
    setAuth(null);
    setPhone("");
    setLoginError("");
    setOtpSent(false);
    setOtpCode("");
    setResendCooldown(0);
    queryClientInstance.clear();
  }, [queryClientInstance]);

  const patientQueryFn = useCallback(
    async (url: string) => {
      if (!auth) throw new Error("Not authenticated");
      const res = await patientFetch(url, auth.token);
      if (res.status === 401) {
        handleLogout();
        throw new Error("Session expired. Please log in again.");
      }
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || res.statusText);
      }
      return res.json();
    },
    [auth, handleLogout]
  );

  const { data: lead, isLoading: leadLoading } = useQuery<Lead>({
    queryKey: ["patient-lookup", auth?.phone],
    queryFn: () => patientQueryFn(`/api/patient/lookup?phone=${auth!.phone}`),
    enabled: !!auth,
  });

  const { data: appointmentsData, isLoading: apptLoading } = useQuery<Appointment[]>({
    queryKey: ["patient-appointments", auth?.leadId],
    queryFn: () => patientQueryFn(`/api/patient/${auth!.leadId}/appointments`),
    enabled: !!auth && !!lead,
  });

  const { data: reviewsData, isLoading: reviewsLoading } = useQuery<DoctorReview[]>({
    queryKey: ["patient-reviews", auth?.leadId],
    queryFn: () => patientQueryFn(`/api/patient/${auth!.leadId}/reviews`),
    enabled: !!auth && !!lead,
  });

  const { data: parcelsData, isLoading: parcelsLoading } = useQuery<Parcel[]>({
    queryKey: ["patient-parcels", auth?.leadId],
    queryFn: () => patientQueryFn(`/api/patient/${auth!.leadId}/parcels`),
    enabled: !!auth && !!lead,
  });

  const { data: notificationsData, isLoading: notificationsLoading } = useQuery<Notification[]>({
    queryKey: ["patient-notifications", auth?.leadId],
    queryFn: () => patientQueryFn(`/api/patient/${auth!.leadId}/notifications`),
    enabled: !!auth && !!lead,
  });

  const { data: followUpsData, isLoading: followUpsLoading } = useQuery<FollowUp[]>({
    queryKey: ["patient-follow-ups", auth?.leadId],
    queryFn: () => patientQueryFn(`/api/patient/${auth!.leadId}/follow-ups`),
    enabled: !!auth && !!lead,
  });

  const { data: treatmentPlansData } = useQuery<TreatmentPlan[]>({
    queryKey: ["treatment-plans"],
    queryFn: () => fetch("/api/treatment-plans").then(r => r.json()),
    enabled: !!auth && !!lead,
  });

  const markReadMutation = useMutation({
    mutationFn: async (notificationId: number) => {
      if (!auth) throw new Error("Not authenticated");
      const res = await patientFetch(
        `/api/patient/${auth.leadId}/notifications/${notificationId}/read`,
        auth.token,
        { method: "PATCH" }
      );
      if (!res.ok) throw new Error("Failed to mark as read");
      return res.json();
    },
    onSuccess: () => {
      queryClientInstance.invalidateQueries({ queryKey: ["patient-notifications"] });
      toast({ title: "Notification marked as read" });
    },
    onError: () => {
      toast({ title: "Failed to mark notification as read", variant: "destructive" });
    },
  });

  const requestCallbackMutation = useMutation({
    mutationFn: async (notes?: string) => {
      if (!auth) throw new Error("Not authenticated");
      const res = await patientFetch(
        `/api/patient/${auth.leadId}/request-callback`,
        auth.token,
        { method: "POST", body: JSON.stringify({ notes }) }
      );
      if (!res.ok) throw new Error("Failed to request callback");
      return res.json();
    },
    onSuccess: () => {
      queryClientInstance.invalidateQueries({ queryKey: ["patient-follow-ups"] });
      queryClientInstance.invalidateQueries({ queryKey: ["patient-notifications"] });
      toast({ title: "Callback requested!", description: "Our team will reach out to you soon." });
    },
    onError: () => {
      toast({ title: "Failed to request callback", variant: "destructive" });
    },
  });

  const appointments = Array.isArray(appointmentsData) ? appointmentsData : (appointmentsData as any)?.data || [];
  const reviews = Array.isArray(reviewsData) ? reviewsData : (reviewsData as any)?.data || [];
  const parcels = Array.isArray(parcelsData) ? parcelsData : (parcelsData as any)?.data || [];
  const notificationsList = Array.isArray(notificationsData) ? notificationsData : (notificationsData as any)?.data || [];
  const followUpsList = Array.isArray(followUpsData) ? followUpsData : (followUpsData as any)?.data || [];

  const currentStep = lead ? getJourneyStep(appointments, reviews, parcels) : -1;
  const isLoadingData = apptLoading || reviewsLoading || parcelsLoading;

  if (!autoLoginChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="py-8 md:py-12 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <ScrollReveal>
            <SectionHeading
              title="My Dashboard"
              subtitle="Track your hair health journey, appointments, and treatment progress all in one place."
            />
          </ScrollReveal>

          {!auth ? (
            <ScrollReveal delay={0.1}>
              <Card className="max-w-lg mx-auto">
                <CardContent className="pt-6">
                  {!otpSent ? (
                    <form onSubmit={handleRequestOtp} className="flex gap-2" data-testid="form-phone-lookup">
                      <div className="relative flex-1">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Enter your phone number"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="pl-10"
                          type="tel"
                          data-testid="input-phone-lookup"
                        />
                      </div>
                      <Button type="submit" disabled={phone.trim().length < 10 || loginLoading} data-testid="button-lookup">
                        <Search className="h-4 w-4 mr-2" />
                        {loginLoading ? "Sending..." : "Send OTP"}
                      </Button>
                    </form>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground text-center">
                        OTP sent to <span className="font-medium text-foreground">{phone}</span>
                      </p>
                      <form onSubmit={handleVerifyOtp} className="flex gap-2" data-testid="form-otp-verify">
                        <Input
                          placeholder="Enter 6-digit OTP"
                          value={otpCode}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, "").slice(0, 6);
                            setOtpCode(val);
                          }}
                          onPaste={(e) => {
                            const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
                            if (pasted.length > 0) {
                              e.preventDefault();
                              setOtpCode(pasted);
                            }
                          }}
                          className="text-center tracking-widest text-lg font-mono"
                          maxLength={6}
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          pattern="[0-9]*"
                          autoFocus
                          data-testid="input-otp"
                        />
                        <Button type="submit" disabled={otpCode.length !== 6 || verifyLoading} data-testid="button-verify">
                          <CheckCircle2 className="h-4 w-4 mr-2" />
                          {verifyLoading ? "Verifying..." : "Verify"}
                        </Button>
                      </form>
                      <div className="flex items-center justify-between text-sm">
                        <button
                          type="button"
                          onClick={() => { setOtpSent(false); setOtpCode(""); setLoginError(""); }}
                          className="text-muted-foreground hover:text-foreground transition-colors py-2"
                        >
                          ← Change number
                        </button>
                        {resendCooldown > 0 ? (
                          <span className="text-muted-foreground">Resend in {resendCooldown}s</span>
                        ) : (
                          <button
                            type="button"
                            onClick={handleResendOtp}
                            className="text-primary hover:underline font-medium py-2"
                            data-testid="button-resend-otp"
                          >
                            Resend OTP
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                  {loginError && (
                    <div className="flex items-center gap-2 mt-3 text-sm text-destructive justify-center" data-testid="text-lookup-error">
                      <AlertCircle className="h-4 w-4" />
                      <span>{loginError}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </ScrollReveal>
          ) : (
            <ScrollReveal delay={0.1}>
              <div className="flex items-center justify-center gap-4 flex-wrap">
                <p className="text-sm text-muted-foreground">
                  Logged in as <span className="font-medium text-foreground">{auth.fullName || auth.phone}</span>
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-muted-foreground gap-1.5"
                  data-testid="button-logout"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </Button>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {auth && leadLoading && (
        <div className="flex items-center justify-center py-8">
          <p className="text-muted-foreground" data-testid="text-loading">Loading your dashboard...</p>
        </div>
      )}

      {auth && lead && (
        <section className="py-12 md:py-16">
          <div className="max-w-5xl mx-auto px-4 md:px-6 space-y-8">
            <ScrollReveal>
              <div className="flex justify-end mb-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => requestCallbackMutation.mutate(undefined)}
                  disabled={requestCallbackMutation.isPending}
                  data-testid="button-request-callback"
                  className="gap-2"
                >
                  <PhoneCall className="h-4 w-4" />
                  {requestCallbackMutation.isPending ? "Requesting..." : "Request Callback"}
                </Button>
              </div>
            </ScrollReveal>

            {appointments.length === 0 && (
              <ScrollReveal>
                <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent" data-testid="card-welcome-onboarding">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 font-serif text-lg">
                      <Sparkles className="h-5 w-5 text-primary" />
                      Welcome to Your Hair Health Journey!
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <p className="text-sm text-muted-foreground">
                      Your assessment has been received. Here's what happens next:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="flex items-start gap-3 p-3 rounded-lg bg-background/80 border border-primary/10">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="text-sm font-bold text-primary">1</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium flex items-center gap-1.5">
                            <UserCheck className="h-3.5 w-3.5 text-primary" />
                            Specialist Assigned
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">We assign a hair specialist to your case</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 rounded-lg bg-background/80 border border-primary/10">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="text-sm font-bold text-primary">2</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium flex items-center gap-1.5">
                            <Home className="h-3.5 w-3.5 text-primary" />
                            Home Visit Scheduled
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">A technician visits you at home for sample collection</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 rounded-lg bg-background/80 border border-primary/10">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="text-sm font-bold text-primary">3</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium flex items-center gap-1.5">
                            <FileText className="h-3.5 w-3.5 text-primary" />
                            Doctor Reviews Report
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">Our doctor analyzes your results and creates a plan</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 rounded-lg bg-background/80 border border-primary/10">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="text-sm font-bold text-primary">4</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium flex items-center gap-1.5">
                            <Truck className="h-3.5 w-3.5 text-primary" />
                            Treatment Delivered
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">Personalized treatment delivered to your door</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/15">
                      <Clock className="h-4 w-4 text-primary shrink-0" />
                      <p className="text-sm text-primary font-medium">
                        First visit typically within 48 hours — our team will contact you shortly.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            )}

            <ScrollReveal>
              <Card data-testid="card-assessment-summary">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 flex-wrap font-serif">
                    <Activity className="h-5 w-5 text-primary" />
                    Assessment Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Name</p>
                      <p className="font-medium" data-testid="text-patient-name">{lead.fullName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Hair Health Score</p>
                      <p className={`text-2xl font-bold ${getScoreColor(lead.hairScore)}`} data-testid="text-hair-score">
                        {lead.hairScore !== null ? `${lead.hairScore}/100` : "Pending"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Severity</p>
                      {lead.severity ? (
                        <Badge className={`mt-1 ${getSeverityColor(lead.severity)}`} data-testid="badge-severity">
                          {lead.severity.charAt(0).toUpperCase() + lead.severity.slice(1)}
                        </Badge>
                      ) : (
                        <p className="text-muted-foreground" data-testid="text-severity-pending">Pending assessment</p>
                      )}
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Condition</p>
                      <p className="font-medium" data-testid="text-condition">
                        {lead.hairCondition || "Not specified"}
                      </p>
                    </div>
                  </div>

                  {(lead.areasAffected || lead.duration || lead.stressLevel) && (
                    <>
                      <Separator className="my-4" />
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {lead.areasAffected && (
                          <div>
                            <p className="text-sm text-muted-foreground">Areas Affected</p>
                            <p className="font-medium" data-testid="text-areas">{lead.areasAffected}</p>
                          </div>
                        )}
                        {lead.duration && (
                          <div>
                            <p className="text-sm text-muted-foreground">Duration</p>
                            <p className="font-medium" data-testid="text-duration">{lead.duration}</p>
                          </div>
                        )}
                        {lead.stressLevel && (
                          <div>
                            <p className="text-sm text-muted-foreground">Stress Level</p>
                            <p className="font-medium" data-testid="text-stress">{lead.stressLevel}</p>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <Card data-testid="card-journey-timeline">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 flex-wrap font-serif">
                    <Clock className="h-5 w-5 text-primary" />
                    Journey Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isLoadingData ? (
                    <div className="flex items-center justify-center py-8">
                      <p className="text-muted-foreground">Loading your journey...</p>
                    </div>
                  ) : currentStep === -1 ? (
                    <div className="py-6">
                      <div className="flex items-center justify-between opacity-50">
                        {journeySteps.map((step) => {
                          const StepIcon = step.icon;
                          return (
                            <div key={step.key} className="flex flex-col items-center relative z-10 flex-1">
                              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-muted text-muted-foreground">
                                <StepIcon className="h-5 w-5" />
                              </div>
                              <span className="text-xs mt-2 text-center text-muted-foreground">{step.label}</span>
                            </div>
                          );
                        })}
                      </div>
                      <div className="relative mt-[-28px] mb-6 left-[10%] right-[10%] w-[80%] h-0.5 bg-muted" />
                      <p className="text-sm text-muted-foreground text-center mt-2" data-testid="text-no-journey">
                        Your journey will begin once your first appointment is scheduled. We'll update each step as you progress!
                      </p>
                    </div>
                  ) : (
                    <div className="relative">
                      <div className="flex items-center justify-between">
                        {journeySteps.map((step, index) => {
                          const isCompleted = index <= currentStep;
                          const isCurrent = index === currentStep;
                          const StepIcon = step.icon;
                          return (
                            <div
                              key={step.key}
                              className="flex flex-col items-center relative z-10 flex-1"
                              data-testid={`step-${step.key}`}
                            >
                              <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                                  isCompleted
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-muted text-muted-foreground"
                                } ${isCurrent ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""}`}
                              >
                                <StepIcon className="h-5 w-5" />
                              </div>
                              <span
                                className={`text-xs mt-2 text-center ${
                                  isCompleted ? "font-medium" : "text-muted-foreground"
                                }`}
                              >
                                {step.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      <div className="absolute top-5 left-[10%] right-[10%] h-0.5 bg-muted -z-0">
                        <div
                          className="h-full bg-primary transition-all duration-500"
                          style={{
                            width: currentStep >= 0 ? `${(currentStep / (journeySteps.length - 1)) * 100}%` : "0%",
                          }}
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <Card data-testid="card-appointments">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 flex-wrap font-serif">
                    <Calendar className="h-5 w-5 text-primary" />
                    Appointments
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {apptLoading ? (
                    <p className="text-muted-foreground text-center py-4">Loading...</p>
                  ) : appointments.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4" data-testid="text-no-appointments">
                      No appointments scheduled yet.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {appointments.map((appt: Appointment) => (
                        <div
                          key={appt.id}
                          className="flex items-start justify-between gap-4 p-3 rounded-md bg-muted/50 flex-wrap"
                          data-testid={`appointment-${appt.id}`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-medium">
                                {appt.type === "home_visit" ? "Home Visit" : "Clinic Visit"}
                              </span>
                              <Badge variant={getStatusVariant(appt.status)} data-testid={`badge-appt-status-${appt.id}`}>
                                {appt.status.charAt(0).toUpperCase() + appt.status.slice(1).replace(/_/g, " ")}
                              </Badge>
                            </div>
                            {appt.scheduledDate && (
                              <p className="text-sm text-muted-foreground">
                                {new Date(appt.scheduledDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                                {appt.scheduledTime ? ` at ${appt.scheduledTime}` : ""}
                              </p>
                            )}
                            {appt.technicianName && (
                              <p className="text-sm text-muted-foreground">
                                Technician: {appt.technicianName}
                              </p>
                            )}
                            {appt.notes && (
                              <p className="text-sm text-muted-foreground">{appt.notes}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <Card data-testid="card-doctor-reviews">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 flex-wrap font-serif">
                    <Stethoscope className="h-5 w-5 text-primary" />
                    Doctor Review
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {reviewsLoading ? (
                    <p className="text-muted-foreground text-center py-4">Loading...</p>
                  ) : reviews.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4" data-testid="text-no-reviews">
                      No doctor reviews available yet.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {reviews.map((review: DoctorReview) => (
                        <div key={review.id} className="space-y-3" data-testid={`review-${review.id}`}>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-medium">{review.doctorName || "Doctor"}</span>
                            <Badge
                              variant={review.reviewStatus === "completed" ? "default" : "secondary"}
                              data-testid={`badge-review-status-${review.id}`}
                            >
                              {review.reviewStatus.charAt(0).toUpperCase() + review.reviewStatus.slice(1)}
                            </Badge>
                          </div>
                          {review.diagnosis && (
                            <div>
                              <p className="text-sm text-muted-foreground">Diagnosis</p>
                              <p className="text-sm font-medium" data-testid={`text-diagnosis-${review.id}`}>
                                {review.diagnosis}
                              </p>
                            </div>
                          )}
                          {review.prescription && (
                            <div>
                              <p className="text-sm text-muted-foreground">Prescription</p>
                              <p className="text-sm font-medium" data-testid={`text-prescription-${review.id}`}>
                                {review.prescription}
                              </p>
                            </div>
                          )}
                          {review.treatmentPlanId && treatmentPlansData ? (() => {
                            const plan = treatmentPlansData.find((p) => p.id === review.treatmentPlanId);
                            if (!plan) return null;
                            return (
                              <div className="bg-primary/5 rounded-lg p-4 border border-primary/10" data-testid={`card-assigned-plan-${review.id}`}>
                                <p className="text-xs text-primary font-medium uppercase tracking-wider mb-1">Your Treatment Plan</p>
                                <p className="font-serif font-semibold text-base">{plan.name}</p>
                                <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
                                <div className="flex items-center gap-4 mt-2 text-sm">
                                  {plan.price > 0 && <span className="font-semibold text-primary">₹{plan.price.toLocaleString("en-IN")}</span>}
                                  <span className="text-muted-foreground">{plan.durationMonths} months</span>
                                </div>
                                {plan.features.length > 0 && (
                                  <div className="mt-3 space-y-1.5">
                                    {plan.features.map((feature, fi) => (
                                      <div key={fi} className="flex items-center gap-2 text-sm">
                                        <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                                        <span>{feature}</span>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })() : review.treatmentPlan && (
                            <div>
                              <p className="text-sm text-muted-foreground">Treatment Plan</p>
                              <p className="text-sm font-medium" data-testid={`text-treatment-${review.id}`}>
                                {review.treatmentPlan}
                              </p>
                            </div>
                          )}
                          {reviews.indexOf(review) < reviews.length - 1 && <Separator />}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
              <Card data-testid="card-parcels">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 flex-wrap font-serif">
                    <Package className="h-5 w-5 text-primary" />
                    Parcel Tracking
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {parcelsLoading ? (
                    <p className="text-muted-foreground text-center py-4">Loading...</p>
                  ) : parcels.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4" data-testid="text-no-parcels">
                      No parcels to track yet.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {parcels.map((parcel: Parcel) => (
                        <div
                          key={parcel.id}
                          className="flex items-start justify-between gap-4 p-3 rounded-md bg-muted/50 flex-wrap"
                          data-testid={`parcel-${parcel.id}`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-medium">
                                {parcel.courierName || "Courier"}
                              </span>
                              <Badge
                                variant={getDeliveryVariant(parcel.deliveryStatus)}
                                data-testid={`badge-parcel-status-${parcel.id}`}
                              >
                                {parcel.deliveryStatus.charAt(0).toUpperCase() + parcel.deliveryStatus.slice(1)}
                              </Badge>
                            </div>
                            {parcel.trackingNumber && (
                              <p className="text-sm text-muted-foreground" data-testid={`text-tracking-${parcel.id}`}>
                                Tracking: {parcel.trackingNumber}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <Card data-testid="card-notifications">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 flex-wrap font-serif">
                    <Bell className="h-5 w-5 text-primary" />
                    Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {notificationsLoading ? (
                    <p className="text-muted-foreground text-center py-4">Loading...</p>
                  ) : notificationsList.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4" data-testid="text-no-notifications">
                      No notifications yet.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {notificationsList.map((notification: Notification) => (
                        <div
                          key={notification.id}
                          className={`flex items-start gap-3 p-3 rounded-md ${
                            notification.readAt ? "bg-muted/30" : "bg-muted/50 border-l-2 border-primary"
                          }`}
                          data-testid={`notification-${notification.id}`}
                        >
                          <Bell className={`h-4 w-4 mt-1 shrink-0 ${notification.readAt ? "text-muted-foreground/50" : "text-primary"}`} />
                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className={`font-medium ${notification.readAt ? "text-muted-foreground" : ""}`} data-testid={`text-notification-title-${notification.id}`}>
                                {notification.templateName}
                              </p>
                              {!notification.readAt && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="shrink-0 h-7 px-2 text-xs gap-1"
                                  onClick={() => markReadMutation.mutate(notification.id)}
                                  disabled={markReadMutation.isPending}
                                  data-testid={`button-mark-read-${notification.id}`}
                                >
                                  <Eye className="h-3 w-3" />
                                  Mark Read
                                </Button>
                              )}
                            </div>
                            {notification.content && (
                              <p className="text-sm text-muted-foreground" data-testid={`text-notification-content-${notification.id}`}>
                                {notification.content}
                              </p>
                            )}
                            <p className="text-xs text-muted-foreground" data-testid={`text-notification-date-${notification.id}`}>
                              {notification.sentAt
                                ? new Date(notification.sentAt).toLocaleDateString("en-IN", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })
                                : new Date(notification.createdAt).toLocaleDateString("en-IN", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                              {notification.readAt && (
                                <span className="ml-2 text-green-600 dark:text-green-400">
                                  <Check className="inline h-3 w-3" /> Read
                                </span>
                              )}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.35}>
              <Card data-testid="card-follow-ups">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 flex-wrap font-serif">
                    <CalendarCheck className="h-5 w-5 text-primary" />
                    Upcoming Follow-Ups
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {followUpsLoading ? (
                    <p className="text-muted-foreground text-center py-4">Loading...</p>
                  ) : followUpsList.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4" data-testid="text-no-follow-ups">
                      No follow-ups scheduled yet.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {followUpsList.map((followUp: FollowUp) => {
                        const isOverdue =
                          followUp.status === "pending" &&
                          new Date(followUp.scheduledDate) < new Date(new Date().toDateString());
                        return (
                          <div
                            key={followUp.id}
                            className={`flex items-start gap-3 p-3 rounded-md flex-wrap ${
                              isOverdue
                                ? "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
                                : "bg-muted/50"
                            }`}
                            data-testid={`follow-up-${followUp.id}`}
                          >
                            <CalendarCheck className={`h-4 w-4 mt-1 shrink-0 ${isOverdue ? "text-red-500" : "text-muted-foreground"}`} />
                            <div className="space-y-1 min-w-0 flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-medium" data-testid={`text-follow-up-type-${followUp.id}`}>
                                  {followUp.type
                                    .split("_")
                                    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                                    .join(" ")}
                                </span>
                                <Badge
                                  variant={isOverdue ? "destructive" : followUp.status === "completed" ? "default" : "secondary"}
                                  data-testid={`badge-follow-up-status-${followUp.id}`}
                                >
                                  {isOverdue ? "Overdue" : followUp.status.charAt(0).toUpperCase() + followUp.status.slice(1)}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground" data-testid={`text-follow-up-date-${followUp.id}`}>
                                {new Date(followUp.scheduledDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                              </p>
                              {followUp.notes && (
                                <p className="text-sm text-muted-foreground" data-testid={`text-follow-up-notes-${followUp.id}`}>
                                  {followUp.notes}
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </section>
      )}
    </div>
  );
}
