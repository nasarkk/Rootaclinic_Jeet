import { useState, useEffect, lazy, Suspense } from "react";
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Users,
  UserPlus,
  Activity,
  BarChart3,
  Search,
  Lock,
  ChevronDown,
  ChevronUp,
  LogOut,
  Calendar,
  Stethoscope,
  Package,
  Plus,
  Bell,
  MessageSquare,
  FileText,
  CalendarCheck,
  Star,
  Trash2,
  Pencil,
  Clock,
  Circle,
  Shield,
  Eye,
  EyeOff,
  Download,
  CheckSquare,
  Building2,
  MapPin,
  Mail,
  CreditCard,
  Check,
  Copy,
  ArrowRight,
  Inbox,
  AlertTriangle,
  ClipboardList,
  Printer,
  Menu,
  X,
  LayoutDashboard,
  PanelLeftClose,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import type { Lead, Appointment, DoctorReview, Parcel, Notification, Testimonial, Article, FollowUp, TreatmentPlan, User, Branch, AuditLog, ContactSubmission } from "@shared/schema";

function TableSkeleton({ rows = 5, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b bg-muted/30">
            {Array.from({ length: cols }).map((_, i) => (
              <th key={i} className="p-3">
                <Skeleton className="h-4 w-20" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, rowIdx) => (
            <tr key={rowIdx} className="border-b">
              {Array.from({ length: cols }).map((_, colIdx) => (
                <td key={colIdx} className="p-3">
                  <Skeleton className={`h-4 ${colIdx === 0 ? "w-32" : "w-20"}`} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CardsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i}>
          <CardHeader>
            <Skeleton className="h-5 w-40" />
          </CardHeader>
          <CardContent className="space-y-3">
            {Array.from({ length: 4 }).map((_, j) => (
              <div key={j} className="flex items-center gap-3">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-5 flex-1 rounded-full" />
                <Skeleton className="h-4 w-8" />
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function TimelineSkeleton() {
  return (
    <div className="relative pl-6 space-y-4 py-2">
      <div className="absolute left-2.5 top-4 bottom-4 w-px bg-border" />
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="relative flex gap-3 items-start">
          <Skeleton className="absolute -left-3.5 w-6 h-6 rounded-full" />
          <div className="flex-1 ml-4 space-y-1.5">
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
            <Skeleton className="h-3 w-48" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState({ icon: Icon, title, description, action }: {
  icon: typeof Inbox;
  title: string;
  description: string;
  action?: { label: string; onClick: () => void; icon?: typeof ArrowRight };
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-muted-foreground" />
      </div>
      <h3 className="text-sm font-semibold mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-sm mb-4">{description}</p>
      {action && (
        <Button variant="outline" size="sm" onClick={action.onClick}>
          {action.icon && <action.icon className="w-4 h-4 mr-1.5" />}
          {action.label}
        </Button>
      )}
    </div>
  );
}

function decodeJwtPayload(token: string): { role?: string; username?: string } {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return {};
  }
}

type UserRole = "super_admin" | "admin" | "doctor" | "sales" | "marketing" | "technician" | "finance" | "support";

type TabKey = "dashboard" | "leads" | "appointments" | "reviews" | "parcels" | "analytics" | "notifications" | "testimonials" | "content" | "followups" | "users" | "auditlogs" | "branches" | "contacts" | "billing";

const ROLE_TAB_ACCESS: Record<UserRole, TabKey[]> = {
  super_admin: ["dashboard", "leads", "appointments", "reviews", "parcels", "analytics", "notifications", "testimonials", "content", "followups", "users", "auditlogs", "branches", "contacts", "billing"],
  admin: ["dashboard", "leads", "appointments", "reviews", "parcels", "analytics", "notifications", "testimonials", "content", "followups", "auditlogs", "contacts"],
  doctor: ["dashboard", "leads", "reviews", "followups", "analytics"],
  sales: ["dashboard", "leads", "appointments", "analytics", "content"],
  marketing: ["dashboard", "leads", "appointments", "analytics", "content"],
  technician: ["dashboard", "appointments", "parcels"],
  finance: ["dashboard", "analytics", "leads"],
  support: ["dashboard", "leads", "notifications", "followups"],
};

type SidebarSection = {
  label: string;
  items: { key: TabKey; label: string; icon: typeof Users }[];
};

const SIDEBAR_SECTIONS: SidebarSection[] = [
  {
    label: "OVERVIEW",
    items: [
      { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "CRM",
    items: [
      { key: "leads", label: "Leads", icon: Users },
      { key: "appointments", label: "Appointments", icon: Calendar },
      { key: "followups", label: "Follow-Ups", icon: CalendarCheck },
      { key: "contacts", label: "Contacts", icon: Mail },
    ],
  },
  {
    label: "PATIENT CARE",
    items: [
      { key: "reviews", label: "Doctor Reviews", icon: Stethoscope },
      { key: "parcels", label: "Parcels", icon: Package },
      { key: "notifications", label: "Notifications", icon: Bell },
    ],
  },
  {
    label: "INSIGHTS",
    items: [
      { key: "analytics", label: "Analytics", icon: BarChart3 },
    ],
  },
  {
    label: "CONTENT",
    items: [
      { key: "testimonials", label: "Testimonials", icon: MessageSquare },
      { key: "content", label: "Articles", icon: FileText },
    ],
  },
  {
    label: "SYSTEM",
    items: [
      { key: "users", label: "Staff & Users", icon: Users },
      { key: "branches", label: "Branches", icon: Building2 },
      { key: "auditlogs", label: "Audit Logs", icon: Shield },
      { key: "billing", label: "Billing", icon: CreditCard },
    ],
  },
];

const STATUS_OPTIONS = ["all", "new", "contacted", "scheduled", "completed"];
const APPT_STATUS_OPTIONS = ["scheduled", "in_progress", "completed", "cancelled"];
const REVIEW_STATUS_OPTIONS = ["pending", "in_review", "completed"];
const DELIVERY_STATUS_OPTIONS = ["processing", "shipped", "in_transit", "delivered"];

const statusColors: Record<string, string> = {
  new: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  contacted: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  scheduled: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  pending: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
  in_progress: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  in_review: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  processing: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
  shipped: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  in_transit: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  delivered: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

function severityColor(severity: string | null) {
  if (!severity) return "text-muted-foreground";
  switch (severity.toLowerCase()) {
    case "mild": return "text-green-600";
    case "moderate": return "text-yellow-600";
    case "high risk": return "text-orange-600";
    case "severe": return "text-red-600";
    default: return "text-muted-foreground";
  }
}

function scoreColor(score: number | null) {
  if (score === null) return "text-muted-foreground";
  if (score >= 80) return "text-green-600";
  if (score >= 60) return "text-yellow-600";
  if (score >= 40) return "text-orange-600";
  return "text-red-600";
}

function LoginScreen({ onLogin }: { onLogin: (token: string) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok && data.accessToken) {
        onLogin(data.accessToken);
      } else {
        setError(data.error || "Invalid credentials");
      }
    } catch {
      setError("Connection error");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="font-serif text-2xl">Admin Access</CardTitle>
          <p className="text-sm text-muted-foreground mt-2">
            Sign in with your admin credentials
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              data-testid="input-admin-username"
            />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              data-testid="input-admin-password"
            />
            {error && (
              <p className="text-sm text-destructive" data-testid="text-login-error">{error}</p>
            )}
            <Button type="submit" className="w-full" disabled={loading} data-testid="button-admin-login">
              {loading ? "Verifying..." : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

interface TimelineEvent {
  type: "appointment" | "review" | "parcel" | "notification" | "followup";
  date: string;
  title: string;
  detail: string;
  status: string;
}

const timelineTypeColors: Record<string, string> = {
  appointment: "text-purple-600 bg-purple-100 dark:bg-purple-900 dark:text-purple-300",
  review: "text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-300",
  parcel: "text-orange-600 bg-orange-100 dark:bg-orange-900 dark:text-orange-300",
  notification: "text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300",
  followup: "text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300",
};

const timelineTypeIcons: Record<string, typeof Calendar> = {
  appointment: Calendar,
  review: Stethoscope,
  parcel: Package,
  notification: Bell,
  followup: CalendarCheck,
};

function PatientTimeline({ leadId, accessToken }: { leadId: number; accessToken: string }) {
  const headers = { "Authorization": `Bearer ${accessToken}` };

  const appointmentsQuery = useQuery<Appointment[]>({
    queryKey: ["/api/admin/appointments", "timeline", leadId],
    queryFn: async () => {
      const res = await fetch(`/api/admin/appointments?leadId=${leadId}&limit=100`, { headers });
      if (!res.ok) return [];
      const json = await res.json();
      return json.data || json;
    },
  });

  const reviewsQuery = useQuery<DoctorReview[]>({
    queryKey: ["/api/admin/reviews", "timeline", leadId],
    queryFn: async () => {
      const res = await fetch(`/api/admin/reviews?leadId=${leadId}&limit=100`, { headers });
      if (!res.ok) return [];
      const json = await res.json();
      return json.data || json;
    },
  });

  const parcelsQuery = useQuery<Parcel[]>({
    queryKey: ["/api/admin/parcels", "timeline", leadId],
    queryFn: async () => {
      const res = await fetch(`/api/admin/parcels?leadId=${leadId}&limit=100`, { headers });
      if (!res.ok) return [];
      const json = await res.json();
      return json.data || json;
    },
  });

  const notificationsQuery = useQuery<Notification[]>({
    queryKey: ["/api/admin/notifications", "timeline", leadId],
    queryFn: async () => {
      const res = await fetch(`/api/admin/notifications?leadId=${leadId}&limit=100`, { headers });
      if (!res.ok) return [];
      const json = await res.json();
      return json.data || json;
    },
  });

  const followUpsQuery = useQuery<FollowUp[]>({
    queryKey: ["/api/admin/follow-ups", "timeline", leadId],
    queryFn: async () => {
      const res = await fetch(`/api/admin/follow-ups?leadId=${leadId}&limit=100`, { headers });
      if (!res.ok) return [];
      const json = await res.json();
      return json.data || json;
    },
  });

  const isLoading = appointmentsQuery.isLoading || reviewsQuery.isLoading || parcelsQuery.isLoading || notificationsQuery.isLoading || followUpsQuery.isLoading;

  const events: TimelineEvent[] = [];

  (appointmentsQuery.data || []).forEach((a) => {
    events.push({
      type: "appointment",
      date: a.scheduledDate || new Date(a.createdAt).toISOString().split("T")[0],
      title: `${a.type === "home_visit" ? "Home Visit" : "Clinic Visit"} Appointment`,
      detail: a.technicianName ? `Technician: ${a.technicianName}` : (a.notes || ""),
      status: a.status,
    });
  });

  (reviewsQuery.data || []).forEach((r) => {
    events.push({
      type: "review",
      date: new Date(r.createdAt).toISOString().split("T")[0],
      title: `Doctor Review${r.doctorName ? ` by ${r.doctorName}` : ""}`,
      detail: r.diagnosis || "",
      status: r.reviewStatus,
    });
  });

  (parcelsQuery.data || []).forEach((p) => {
    events.push({
      type: "parcel",
      date: new Date(p.createdAt).toISOString().split("T")[0],
      title: `Parcel ${p.trackingNumber || ""}`,
      detail: p.courierName ? `Courier: ${p.courierName}` : "",
      status: p.deliveryStatus,
    });
  });

  (notificationsQuery.data || []).forEach((n) => {
    events.push({
      type: "notification",
      date: n.sentAt ? new Date(n.sentAt).toISOString().split("T")[0] : new Date(n.createdAt).toISOString().split("T")[0],
      title: `${n.type.toUpperCase()} — ${n.templateName}`,
      detail: n.content || "",
      status: n.status,
    });
  });

  (followUpsQuery.data || []).forEach((f) => {
    events.push({
      type: "followup",
      date: f.scheduledDate || new Date(f.createdAt).toISOString().split("T")[0],
      title: `Follow-Up: ${f.type.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}`,
      detail: f.notes || "",
      status: f.status,
    });
  });

  events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (isLoading) {
    return <TimelineSkeleton />;
  }

  if (events.length === 0) {
    return (
      <div className="text-center py-6 text-sm text-muted-foreground">
        No activity recorded for this patient yet.
      </div>
    );
  }

  return (
    <div className="relative pl-6 space-y-4 py-2" data-testid={`timeline-lead-${leadId}`}>
      <div className="absolute left-2.5 top-4 bottom-4 w-px bg-border" />
      {events.map((event, idx) => {
        const IconComponent = timelineTypeIcons[event.type] || Circle;
        const colorClass = timelineTypeColors[event.type] || "";
        return (
          <div key={`${event.type}-${idx}`} className="relative flex gap-3 items-start">
            <div className={`absolute -left-3.5 w-6 h-6 rounded-full flex items-center justify-center ${colorClass}`}>
              <IconComponent className="w-3 h-3" />
            </div>
            <div className="flex-1 ml-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium">{event.title}</span>
                <Badge variant="secondary" className={`text-xs ${statusColors[event.status] || ""}`}>
                  {event.status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                </Badge>
              </div>
              {event.detail && (
                <p className="text-xs text-muted-foreground mt-0.5 max-w-md truncate">{event.detail}</p>
              )}
              <div className="flex items-center gap-1 mt-0.5">
                <Clock className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{event.date}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function StatusChangeDialog({ lead, accessToken, onNavigateTab }: { lead: Lead; accessToken: string; onNavigateTab?: (tab: TabKey) => void }) {
  const [open, setOpen] = useState(false);
  const [pendingStatus, setPendingStatus] = useState("");
  const [note, setNote] = useState("");
  const [showSuggestion, setShowSuggestion] = useState(false);
  const { toast } = useToast();

  const updateStatus = useMutation({
    mutationFn: async ({ newStatus, statusNote }: { newStatus: string; statusNote?: string }) => {
      const body: Record<string, unknown> = { status: newStatus };
      if (statusNote) body.note = statusNote;
      const res = await fetch(`/api/admin/leads/${lead.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Failed to update");
      return res.json();
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/leads"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/action-counts"] });
      toast({ title: "Status Updated", description: `Lead status changed to "${variables.newStatus}"` });
      if (variables.newStatus === "contacted") {
        setShowSuggestion(true);
      } else {
        setOpen(false);
        setNote("");
        setPendingStatus("");
      }
    },
  });

  const handleStatusSelect = (val: string) => {
    if (val === lead.status) return;
    setPendingStatus(val);
    setNote("");
    setShowSuggestion(false);
    setOpen(true);
  };

  const handleConfirm = () => {
    updateStatus.mutate({ newStatus: pendingStatus, statusNote: note || undefined });
  };

  const handleClose = () => {
    setOpen(false);
    setNote("");
    setPendingStatus("");
    setShowSuggestion(false);
  };

  return (
    <>
      <Select value={lead.status} onValueChange={handleStatusSelect} disabled={updateStatus.isPending}>
        <SelectTrigger className={`h-7 text-xs w-28 border-0 ${statusColors[lead.status] || ""}`} data-testid={`select-status-${lead.id}`}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {STATUS_OPTIONS.filter((s) => s !== "all").map((s) => (
            <SelectItem key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Dialog open={open} onOpenChange={(v) => { if (!v) handleClose(); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {showSuggestion ? "Status Updated — Next Steps" : "Change Lead Status"}
            </DialogTitle>
          </DialogHeader>
          {showSuggestion ? (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Lead "<span className="font-medium text-foreground">{lead.fullName}</span>" has been marked as contacted. Would you like to schedule an appointment?
              </p>
              <div className="flex gap-3">
                <Button
                  className="flex-1"
                  onClick={() => {
                    handleClose();
                    if (onNavigateTab) onNavigateTab("appointments");
                  }}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Appointment
                </Button>
                <Button variant="outline" className="flex-1" onClick={handleClose}>
                  Not Now
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <span className="text-muted-foreground">Patient:</span>
                <span className="font-medium">{lead.fullName}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-muted-foreground">Status change:</span>
                <Badge className={`text-xs ${statusColors[lead.status] || ""}`}>
                  {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                </Badge>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
                <Badge className={`text-xs ${statusColors[pendingStatus] || ""}`}>
                  {pendingStatus.charAt(0).toUpperCase() + pendingStatus.slice(1)}
                </Badge>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Add a note about this status change? (optional)</label>
                <Textarea
                  placeholder="e.g., Patient requested callback tomorrow, Discussed treatment options..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="min-h-[80px]"
                  data-testid={`input-status-note-${lead.id}`}
                />
              </div>
              <div className="flex gap-3">
                <Button
                  className="flex-1"
                  onClick={handleConfirm}
                  disabled={updateStatus.isPending}
                  data-testid={`button-confirm-status-${lead.id}`}
                >
                  {updateStatus.isPending ? "Updating..." : "Confirm Change"}
                </Button>
                <Button variant="outline" onClick={handleClose}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function LeadRow({ lead, accessToken, selected, onToggleSelect, branchesMap, onNavigateTab }: { lead: Lead; accessToken: string; selected: boolean; onToggleSelect: (id: number) => void; branchesMap: Map<number, Branch>; onNavigateTab?: (tab: TabKey) => void }) {
  const [expanded, setExpanded] = useState(false);

  const deleteMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch(`/api/admin/leads/${lead.id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${accessToken}` },
      });
      if (!res.ok) throw new Error("Failed to delete");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/leads"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
    },
  });

  return (
    <>
      <tr
        className="border-b hover:bg-muted/30 cursor-pointer transition-colors"
        onClick={() => setExpanded(!expanded)}
        data-testid={`row-lead-${lead.id}`}
      >
        <td className="p-3" onClick={(e) => e.stopPropagation()}>
          <input
            type="checkbox"
            checked={selected}
            onChange={() => onToggleSelect(lead.id)}
            className="w-4 h-4 rounded border-gray-300"
            data-testid={`checkbox-lead-${lead.id}`}
          />
        </td>
        <td className="p-3 font-medium">{lead.fullName}</td>
        <td className="p-3 text-sm">{lead.phone}</td>
        <td className="p-3 text-sm hidden md:table-cell">{lead.email}</td>
        <td className={`p-3 text-sm font-semibold ${scoreColor(lead.hairScore)}`}>
          {lead.hairScore ?? "—"}
        </td>
        <td className={`p-3 text-sm hidden lg:table-cell ${severityColor(lead.severity)}`}>
          {lead.severity ?? "—"}
        </td>
        <td className="p-3" onClick={(e) => e.stopPropagation()}>
          <StatusChangeDialog lead={lead} accessToken={accessToken} onNavigateTab={onNavigateTab} />
        </td>
        <td className="p-3 text-sm hidden md:table-cell">
          {lead.branchId ? (branchesMap.get(lead.branchId)?.name || `Branch #${lead.branchId}`) : "—"}
        </td>
        <td className="p-3 text-sm text-muted-foreground hidden lg:table-cell">
          {new Date(lead.createdAt).toLocaleDateString()}
        </td>
        <td className="p-3" onClick={(e) => e.stopPropagation()}>
          <Button
            size="icon"
            variant="ghost"
            className="h-7 w-7 text-destructive hover:text-destructive"
            onClick={() => { if (confirm("Are you sure you want to delete this lead?")) deleteMutation.mutate(); }}
            disabled={deleteMutation.isPending}
            data-testid={`button-delete-lead-${lead.id}`}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </td>
        <td className="p-3">
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </td>
      </tr>
      {expanded && (
        <tr className="border-b bg-muted/20">
          <td colSpan={11} className="p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <div><span className="font-medium text-muted-foreground">Age:</span> {lead.age ?? "—"}</div>
              <div><span className="font-medium text-muted-foreground">Gender:</span> {lead.gender ?? "—"}</div>
              <div><span className="font-medium text-muted-foreground">Hair Condition:</span> {lead.hairCondition ?? "—"}</div>
              <div><span className="font-medium text-muted-foreground">Duration:</span> {lead.duration ?? "—"}</div>
              <div><span className="font-medium text-muted-foreground">Areas Affected:</span> {lead.areasAffected ?? "—"}</div>
              <div><span className="font-medium text-muted-foreground">Stress Level:</span> {lead.stressLevel ?? "—"}</div>
              <div><span className="font-medium text-muted-foreground">Sleep Hours:</span> {lead.sleepHours ?? "—"}</div>
              <div><span className="font-medium text-muted-foreground">Diet:</span> {lead.diet ?? "—"}</div>
              <div><span className="font-medium text-muted-foreground">Current Treatments:</span> {lead.currentTreatments ?? "—"}</div>
              <div><span className="font-medium text-muted-foreground">Medical History:</span> {lead.medicalHistory ?? "—"}</div>
              <div><span className="font-medium text-muted-foreground">Preferred Date:</span> {lead.preferredDate ?? "—"}</div>
              <div><span className="font-medium text-muted-foreground">Preferred Time:</span> {lead.preferredTime ?? "—"}</div>
              <div className="sm:col-span-2 lg:col-span-3">
                <span className="font-medium text-muted-foreground">Address:</span> {lead.address ?? "—"}
              </div>
              {lead.notes && (
                <div className="sm:col-span-2 lg:col-span-3">
                  <span className="font-medium text-muted-foreground">Notes:</span> {lead.notes}
                </div>
              )}
            </div>
            <div className="mt-4 border-t pt-4">
              <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                <Clock className="w-4 h-4" /> Patient Timeline
              </h4>
              <PatientTimeline leadId={lead.id} accessToken={accessToken} />
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

function LeadsTab({ accessToken, globalBranchId, onNavigateTab }: { accessToken: string; globalBranchId: string; onNavigateTab?: (tab: TabKey) => void }) {
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [bulkStatus, setBulkStatus] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const leadsQuery = useQuery<Lead[]>({
    queryKey: ["/api/admin/leads", statusFilter, debouncedSearch, globalBranchId],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (debouncedSearch) params.set("search", debouncedSearch);
      if (globalBranchId && globalBranchId !== "all") params.set("branchId", globalBranchId);
      params.set("limit", "100");
      const res = await fetch(`/api/admin/leads?${params.toString()}`, {
        headers: { "Authorization": `Bearer ${accessToken}` },
      });
      if (!res.ok) throw new Error("Failed to fetch leads");
      const json = await res.json();
      return json.data || json;
    },
    refetchInterval: 30000,
  });

  const branchesQuery = useQuery<Branch[]>({
    queryKey: ["/api/admin/branches"],
    queryFn: async () => {
      const res = await fetch("/api/admin/branches", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });

  const branchesMap = new Map((branchesQuery.data || []).map((b) => [b.id, b]));

  const bulkUpdateMutation = useMutation({
    mutationFn: async ({ ids, status }: { ids: number[]; status: string }) => {
      const res = await fetch("/api/admin/leads/bulk", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify({ updates: ids.map(id => ({ id, status })) }),
      });
      if (!res.ok) throw new Error("Failed to bulk update");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/leads"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      setSelectedIds(new Set());
      setBulkStatus("");
    },
  });

  const toggleSelect = (id: number) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (!leadsQuery.data) return;
    if (selectedIds.size === leadsQuery.data.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(leadsQuery.data.map(l => l.id)));
    }
  };

  const handleExportCSV = () => {
    const params = new URLSearchParams();
    if (statusFilter !== "all") params.set("status", statusFilter);
    const url = `/api/admin/leads/export?${params.toString()}`;
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "");
    const token = accessToken;
    fetch(url, { headers: { "Authorization": `Bearer ${token}` } })
      .then(res => res.blob())
      .then(blob => {
        const blobUrl = URL.createObjectURL(blob);
        link.href = blobUrl;
        link.download = `leads-export-${new Date().toISOString().split("T")[0]}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(blobUrl);
      });
  };

  const handleExportSelected = () => {
    if (selectedIds.size === 0 || !leadsQuery.data) return;
    const selected = leadsQuery.data.filter(l => selectedIds.has(l.id));
    const csvHeaders = ["ID", "Full Name", "Email", "Phone", "Age", "Gender", "Hair Condition", "Severity", "Hair Score", "Status", "Source", "Address", "Preferred Date", "Preferred Time", "Created At"];
    const escapeCSV = (val: any) => {
      if (val === null || val === undefined) return "";
      const str = String(val);
      if (str.includes(",") || str.includes('"') || str.includes("\n")) return `"${str.replace(/"/g, '""')}"`;
      return str;
    };
    const csvRows = selected.map(lead => [
      lead.id, lead.fullName, lead.email, lead.phone, lead.age, lead.gender,
      lead.hairCondition, lead.severity, lead.hairScore, lead.status, lead.source,
      lead.address, lead.preferredDate, lead.preferredTime, lead.createdAt
    ].map(escapeCSV).join(","));
    const csv = [csvHeaders.join(","), ...csvRows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `leads-selected-${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleBulkStatusChange = () => {
    if (selectedIds.size === 0 || !bulkStatus) return;
    bulkUpdateMutation.mutate({ ids: Array.from(selectedIds), status: bulkStatus });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <CardTitle className="font-serif text-xl">Lead Management</CardTitle>
          <div className="flex items-center gap-3 w-full sm:w-auto flex-wrap">
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search name, phone, email..."
                className="pl-9 w-full sm:w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-leads"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32" data-testid="select-filter-status">
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                {STATUS_OPTIONS.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s === "all" ? "All Status" : s.charAt(0).toUpperCase() + s.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={handleExportCSV} data-testid="button-export-csv">
              <Download className="w-4 h-4 mr-1" /> Export CSV
            </Button>
          </div>
        </div>
        {selectedIds.size > 0 && (
          <div className="flex items-center gap-3 mt-3 p-3 bg-muted/50 rounded-lg flex-wrap">
            <span className="text-sm font-medium flex items-center gap-1">
              <CheckSquare className="w-4 h-4" /> {selectedIds.size} selected
            </span>
            <Select value={bulkStatus} onValueChange={setBulkStatus}>
              <SelectTrigger className="w-36 h-8 text-xs" data-testid="select-bulk-status">
                <SelectValue placeholder="Change Status" />
              </SelectTrigger>
              <SelectContent>
                {STATUS_OPTIONS.filter(s => s !== "all").map((s) => (
                  <SelectItem key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button size="sm" variant="default" onClick={handleBulkStatusChange} disabled={!bulkStatus || bulkUpdateMutation.isPending} data-testid="button-bulk-update">
              {bulkUpdateMutation.isPending ? "Updating..." : "Apply"}
            </Button>
            <Button size="sm" variant="outline" onClick={handleExportSelected} data-testid="button-export-selected">
              <Download className="w-4 h-4 mr-1" /> Export Selected
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setSelectedIds(new Set())} data-testid="button-clear-selection">
              Clear
            </Button>
          </div>
        )}
      </CardHeader>
      <CardContent className="p-0">
        {leadsQuery.isLoading ? (
          <TableSkeleton rows={6} cols={8} />
        ) : !leadsQuery.data?.length ? (
          <EmptyState
            icon={Users}
            title="No leads yet"
            description="Share your assessment form to start collecting leads. When patients complete the hair assessment, they'll appear here."
            action={{
              label: "Copy Assessment Link",
              icon: Copy,
              onClick: () => {
                navigator.clipboard.writeText(`${window.location.origin}/assessment`);
              },
            }}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full" data-testid="table-leads">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="p-3 w-8">
                    <input
                      type="checkbox"
                      checked={selectedIds.size === leadsQuery.data.length && leadsQuery.data.length > 0}
                      onChange={toggleSelectAll}
                      className="w-4 h-4 rounded border-gray-300"
                      data-testid="checkbox-select-all"
                    />
                  </th>
                  <th className="text-left p-3 text-sm font-semibold">Name</th>
                  <th className="text-left p-3 text-sm font-semibold">Phone</th>
                  <th className="text-left p-3 text-sm font-semibold hidden md:table-cell">Email</th>
                  <th className="text-left p-3 text-sm font-semibold">Score</th>
                  <th className="text-left p-3 text-sm font-semibold hidden lg:table-cell">Severity</th>
                  <th className="text-left p-3 text-sm font-semibold">Status</th>
                  <th className="text-left p-3 text-sm font-semibold hidden md:table-cell">Branch</th>
                  <th className="text-left p-3 text-sm font-semibold hidden lg:table-cell">Date</th>
                  <th className="p-3 w-8"></th>
                  <th className="p-3 w-8"></th>
                </tr>
              </thead>
              <tbody>
                {leadsQuery.data.map((lead) => (
                  <LeadRow key={lead.id} lead={lead} accessToken={accessToken} selected={selectedIds.has(lead.id)} onToggleSelect={toggleSelect} branchesMap={branchesMap} onNavigateTab={onNavigateTab} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function CreateAppointmentDialog({ accessToken, leads }: { accessToken: string; leads: Lead[] }) {
  const [open, setOpen] = useState(false);
  const [leadId, setLeadId] = useState("");
  const [type, setType] = useState("home_visit");
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [technicianName, setTechnicianName] = useState("");
  const [notes, setNotes] = useState("");
  const [branchId, setBranchId] = useState("");

  const branchesQuery = useQuery<Branch[]>({
    queryKey: ["/api/admin/branches"],
    queryFn: async () => {
      const res = await fetch("/api/admin/branches", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });

  const createMutation = useMutation({
    mutationFn: async () => {
      const payload: Record<string, unknown> = { leadId: parseInt(leadId), type, scheduledDate, scheduledTime, technicianName, notes };
      if (branchId && branchId !== "none") payload.branchId = parseInt(branchId);
      const res = await fetch("/api/admin/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to create");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/appointments"] });
      setOpen(false);
      setLeadId(""); setScheduledDate(""); setScheduledTime(""); setTechnicianName(""); setNotes(""); setBranchId("");
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" data-testid="button-create-appointment"><Plus className="w-4 h-4 mr-1" /> New Appointment</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Create Appointment</DialogTitle></DialogHeader>
        <div className="space-y-4">
          <Select value={leadId} onValueChange={setLeadId}>
            <SelectTrigger data-testid="select-appointment-lead"><SelectValue placeholder="Select Lead" /></SelectTrigger>
            <SelectContent>
              {leads.map((l) => (<SelectItem key={l.id} value={String(l.id)}>{l.fullName} ({l.phone})</SelectItem>))}
            </SelectContent>
          </Select>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger data-testid="select-appointment-type"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="home_visit">Home Visit</SelectItem>
              <SelectItem value="clinic">Clinic Visit</SelectItem>
            </SelectContent>
          </Select>
          <Select value={branchId || "none"} onValueChange={(v) => setBranchId(v === "none" ? "" : v)}>
            <SelectTrigger data-testid="select-appointment-branch"><SelectValue placeholder="Assign Branch (optional)" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No Branch</SelectItem>
              {(branchesQuery.data || []).filter(b => b.isActive).map((b) => (
                <SelectItem key={b.id} value={String(b.id)}>{b.name} ({b.city})</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input type="date" value={scheduledDate} onChange={(e) => setScheduledDate(e.target.value)} data-testid="input-appointment-date" />
          <Input placeholder="Time (e.g., 10:00 AM)" value={scheduledTime} onChange={(e) => setScheduledTime(e.target.value)} data-testid="input-appointment-time" />
          <Input placeholder="Technician Name" value={technicianName} onChange={(e) => setTechnicianName(e.target.value)} data-testid="input-technician-name" />
          <Textarea placeholder="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} data-testid="input-appointment-notes" />
          <Button onClick={() => createMutation.mutate()} disabled={!leadId || createMutation.isPending} className="w-full" data-testid="button-save-appointment">
            {createMutation.isPending ? "Creating..." : "Create Appointment"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function AppointmentsTab({ accessToken, globalBranchId, onNavigateTab }: { accessToken: string; globalBranchId: string; onNavigateTab?: (tab: TabKey) => void }) {
  const appointmentsQuery = useQuery<Appointment[]>({
    queryKey: ["/api/admin/appointments", globalBranchId],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.set("limit", "100");
      if (globalBranchId && globalBranchId !== "all") params.set("branchId", globalBranchId);
      const res = await fetch(`/api/admin/appointments?${params.toString()}`, { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      const json = await res.json(); return json.data || json;
    },
    refetchInterval: 30000,
  });

  const leadsQuery = useQuery<Lead[]>({
    queryKey: ["/api/admin/leads"],
    queryFn: async () => {
      const res = await fetch("/api/admin/leads?limit=100", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      const json = await res.json(); return json.data || json;
    },
  });

  const branchesQuery = useQuery<Branch[]>({
    queryKey: ["/api/admin/branches"],
    queryFn: async () => {
      const res = await fetch("/api/admin/branches", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });

  const branchesMap = new Map((branchesQuery.data || []).map((b) => [b.id, b]));

  const [completedAppt, setCompletedAppt] = useState<Appointment | null>(null);

  const updateMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      const res = await fetch(`/api/admin/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/appointments"] });
      if (variables.status === "completed") {
        const appt = appointmentsQuery.data?.find(a => a.id === variables.id);
        if (appt) setCompletedAppt(appt);
      }
    },
  });

  const leadsMap = new Map((leadsQuery.data || []).map((l) => [l.id, l]));

  const handleExportAppointmentsCSV = () => {
    if (!appointmentsQuery.data?.length) return;
    const csvHeaders = ["ID", "Patient", "Type", "Date", "Time", "Technician", "Branch", "Status", "Created At"];
    const escapeCSV = (val: unknown) => {
      if (val === null || val === undefined) return "";
      const str = String(val);
      if (str.includes(",") || str.includes('"') || str.includes("\n")) return `"${str.replace(/"/g, '""')}"`;
      return str;
    };
    const csvRows = appointmentsQuery.data.map(appt => {
      const lead = leadsMap.get(appt.leadId);
      const branch = appt.branchId ? branchesMap.get(appt.branchId) : null;
      return [appt.id, lead?.fullName || `Lead #${appt.leadId}`, appt.type, appt.scheduledDate, appt.scheduledTime, appt.technicianName, branch?.name || "", appt.status, appt.createdAt].map(escapeCSV).join(",");
    });
    const csv = [csvHeaders.join(","), ...csvRows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `appointments-export-${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-serif text-xl">Appointments</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleExportAppointmentsCSV} disabled={!appointmentsQuery.data?.length} data-testid="button-export-appointments-csv">
                <Download className="w-4 h-4 mr-1" /> Export CSV
              </Button>
              <CreateAppointmentDialog accessToken={accessToken} leads={leadsQuery.data || []} />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {appointmentsQuery.isLoading ? (
            <TableSkeleton rows={5} cols={7} />
          ) : !appointmentsQuery.data?.length ? (
            <EmptyState
              icon={Calendar}
              title="No appointments scheduled"
              description="Visit the Leads tab to schedule home visits or clinic appointments for your patients."
              action={{
                label: "Go to Leads",
                icon: ArrowRight,
                onClick: () => {
                  if (onNavigateTab) onNavigateTab("leads");
                },
              }}
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full" data-testid="table-appointments">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left p-3 text-sm font-semibold">Patient</th>
                    <th className="text-left p-3 text-sm font-semibold">Type</th>
                    <th className="text-left p-3 text-sm font-semibold">Date</th>
                    <th className="text-left p-3 text-sm font-semibold">Time</th>
                    <th className="text-left p-3 text-sm font-semibold">Technician</th>
                    <th className="text-left p-3 text-sm font-semibold hidden md:table-cell">Branch</th>
                    <th className="text-left p-3 text-sm font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointmentsQuery.data.map((appt) => {
                    const lead = leadsMap.get(appt.leadId);
                    const branch = appt.branchId ? branchesMap.get(appt.branchId) : null;
                    return (
                      <tr key={appt.id} className="border-b hover:bg-muted/30 transition-colors" data-testid={`row-appointment-${appt.id}`}>
                        <td className="p-3 font-medium">{lead?.fullName || `Lead #${appt.leadId}`}</td>
                        <td className="p-3 text-sm">
                          <Badge variant="outline">{appt.type === "home_visit" ? "Home Visit" : "Clinic"}</Badge>
                        </td>
                        <td className="p-3 text-sm">{appt.scheduledDate || "—"}</td>
                        <td className="p-3 text-sm">{appt.scheduledTime || "—"}</td>
                        <td className="p-3 text-sm">{appt.technicianName || "—"}</td>
                        <td className="p-3 text-sm hidden md:table-cell">{branch ? branch.name : "—"}</td>
                        <td className="p-3">
                          <Select value={appt.status} onValueChange={(val) => updateMutation.mutate({ id: appt.id, status: val })}>
                            <SelectTrigger className={`h-7 text-xs w-32 border-0 ${statusColors[appt.status] || ""}`} data-testid={`select-appt-status-${appt.id}`}>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {APPT_STATUS_OPTIONS.map((s) => (
                                <SelectItem key={s} value={s}>{s.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
      <Dialog open={!!completedAppt} onOpenChange={(v) => { if (!v) setCompletedAppt(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Appointment Completed — Next Steps</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              The appointment for "<span className="font-medium text-foreground">{completedAppt ? (leadsMap.get(completedAppt.leadId)?.fullName || `Lead #${completedAppt.leadId}`) : ""}</span>" has been marked as completed. Would you like to create a doctor review?
            </p>
            <div className="flex gap-3">
              <Button
                className="flex-1"
                onClick={() => {
                  setCompletedAppt(null);
                  if (onNavigateTab) onNavigateTab("reviews");
                }}
              >
                <Stethoscope className="w-4 h-4 mr-2" />
                Create Doctor Review
              </Button>
              <Button variant="outline" className="flex-1" onClick={() => setCompletedAppt(null)}>
                Not Now
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function CreateReviewDialog({ accessToken, leads }: { accessToken: string; leads: Lead[] }) {
  const [open, setOpen] = useState(false);
  const [leadId, setLeadId] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [prescription, setPrescription] = useState("");
  const [selectedPlanId, setSelectedPlanId] = useState("");
  const [customTreatmentPlan, setCustomTreatmentPlan] = useState("");

  const plansQuery = useQuery<TreatmentPlan[]>({
    queryKey: ["/api/treatment-plans"],
  });

  const selectedPlan = plansQuery.data?.find((p) => String(p.id) === selectedPlanId);
  const treatmentPlanText = selectedPlanId === "custom"
    ? customTreatmentPlan
    : selectedPlan?.name || "";

  const createMutation = useMutation({
    mutationFn: async () => {
      const payload: Record<string, unknown> = {
        leadId: parseInt(leadId),
        doctorName,
        diagnosis,
        prescription,
        treatmentPlan: treatmentPlanText,
      };
      if (selectedPlanId && selectedPlanId !== "custom") {
        payload.treatmentPlanId = parseInt(selectedPlanId);
      }
      const res = await fetch("/api/admin/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews"] });
      setOpen(false);
      setLeadId(""); setDoctorName(""); setDiagnosis(""); setPrescription(""); setSelectedPlanId(""); setCustomTreatmentPlan("");
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" data-testid="button-create-review"><Plus className="w-4 h-4 mr-1" /> New Review</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Create Doctor Review</DialogTitle></DialogHeader>
        <div className="space-y-4">
          <Select value={leadId} onValueChange={setLeadId}>
            <SelectTrigger data-testid="select-review-lead"><SelectValue placeholder="Select Lead" /></SelectTrigger>
            <SelectContent>
              {leads.map((l) => (<SelectItem key={l.id} value={String(l.id)}>{l.fullName} ({l.phone})</SelectItem>))}
            </SelectContent>
          </Select>
          <Input placeholder="Doctor Name" value={doctorName} onChange={(e) => setDoctorName(e.target.value)} data-testid="input-doctor-name" />
          <Textarea placeholder="Diagnosis" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} data-testid="input-diagnosis" />
          <Textarea placeholder="Prescription" value={prescription} onChange={(e) => setPrescription(e.target.value)} data-testid="input-prescription" />
          <div>
            <label className="text-sm font-medium mb-1.5 block">Treatment Plan</label>
            <Select value={selectedPlanId} onValueChange={setSelectedPlanId}>
              <SelectTrigger data-testid="select-treatment-plan"><SelectValue placeholder="Select Treatment Plan" /></SelectTrigger>
              <SelectContent>
                {plansQuery.data?.sort((a, b) => a.popularityRank - b.popularityRank).map((plan) => (
                  <SelectItem key={plan.id} value={String(plan.id)} data-testid={`option-plan-${plan.id}`}>
                    {plan.name} {plan.price > 0 ? `(₹${plan.price.toLocaleString("en-IN")})` : "(Contact Us)"}
                  </SelectItem>
                ))}
                <SelectItem value="custom" data-testid="option-plan-custom">Other / Custom Plan</SelectItem>
              </SelectContent>
            </Select>
            {selectedPlanId === "custom" && (
              <Textarea
                placeholder="Describe the custom treatment plan..."
                value={customTreatmentPlan}
                onChange={(e) => setCustomTreatmentPlan(e.target.value)}
                className="mt-2"
                data-testid="input-custom-treatment-plan"
              />
            )}
            {selectedPlan && (
              <div className="mt-2 p-3 bg-primary/5 rounded-md text-sm" data-testid="text-plan-preview">
                <p className="font-medium">{selectedPlan.name}</p>
                <p className="text-muted-foreground text-xs mt-1">{selectedPlan.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{selectedPlan.durationMonths} months • {selectedPlan.features.length} features included</p>
              </div>
            )}
          </div>
          <Button onClick={() => createMutation.mutate()} disabled={!leadId || createMutation.isPending} className="w-full" data-testid="button-save-review">
            {createMutation.isPending ? "Creating..." : "Create Review"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function printDoctorReview(review: DoctorReview, lead: Lead | undefined) {
  const printWindow = window.open("", "_blank", "width=800,height=900");
  if (!printWindow) return;

  const reviewDate = new Date(review.createdAt).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  });

  const html = `<!DOCTYPE html>
<html>
<head>
<title>Doctor Review - ${lead?.fullName || "Patient"}</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Georgia', 'Times New Roman', serif; color: #1a1a1a; padding: 40px; max-width: 800px; margin: 0 auto; }
  .header { text-align: center; border-bottom: 3px double #2563eb; padding-bottom: 20px; margin-bottom: 30px; }
  .header h1 { font-size: 28px; color: #2563eb; margin-bottom: 4px; }
  .header p { font-size: 12px; color: #666; }
  .header .tagline { font-size: 11px; color: #888; margin-top: 2px; }
  .meta-row { display: flex; justify-content: space-between; margin-bottom: 24px; padding: 12px 16px; background: #f8fafc; border-radius: 6px; }
  .meta-item { text-align: left; }
  .meta-item .label { font-size: 10px; text-transform: uppercase; letter-spacing: 1px; color: #888; margin-bottom: 2px; }
  .meta-item .value { font-size: 14px; font-weight: 600; }
  .section { margin-bottom: 24px; }
  .section h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 1px; color: #2563eb; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; margin-bottom: 12px; }
  .section .content { font-size: 14px; line-height: 1.7; white-space: pre-wrap; }
  .patient-info { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 24px; margin-bottom: 24px; }
  .patient-info .item { font-size: 13px; }
  .patient-info .item .label { color: #888; }
  .patient-info .item .value { font-weight: 500; }
  .signature-block { margin-top: 60px; display: flex; justify-content: space-between; align-items: flex-end; }
  .signature-line { text-align: center; }
  .signature-line .line { width: 200px; border-top: 1px solid #333; margin-bottom: 4px; }
  .signature-line .name { font-size: 14px; font-weight: 600; }
  .signature-line .role { font-size: 11px; color: #666; }
  .footer { margin-top: 40px; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 12px; font-size: 10px; color: #aaa; }
  .status-badge { display: inline-block; padding: 2px 10px; border-radius: 12px; font-size: 11px; font-weight: 600; text-transform: uppercase; }
  .status-pending { background: #f3f4f6; color: #6b7280; }
  .status-in_review { background: #fef3c7; color: #92400e; }
  .status-completed { background: #d1fae5; color: #065f46; }
  @media print {
    body { padding: 20px; }
    .no-print { display: none; }
  }
</style>
</head>
<body>
  <div class="no-print" style="margin-bottom:20px;text-align:center;">
    <button onclick="window.print()" style="padding:10px 28px;background:#2563eb;color:white;border:none;border-radius:6px;font-size:14px;cursor:pointer;">Print Document</button>
    <button onclick="window.close()" style="padding:10px 28px;background:#e5e7eb;color:#333;border:none;border-radius:6px;font-size:14px;cursor:pointer;margin-left:8px;">Close</button>
  </div>

  <div class="header">
    <h1>Roota Hair Clinic</h1>
    <p>Advanced Hair Restoration & Treatment Center</p>
    <p class="tagline">Personalized Care · Scientific Approach · Proven Results</p>
  </div>

  <div class="meta-row">
    <div class="meta-item">
      <div class="label">Review Date</div>
      <div class="value">${reviewDate}</div>
    </div>
    <div class="meta-item">
      <div class="label">Review ID</div>
      <div class="value">#${review.id}</div>
    </div>
    <div class="meta-item">
      <div class="label">Status</div>
      <div class="value"><span class="status-badge status-${review.reviewStatus}">${review.reviewStatus.replace(/_/g, " ")}</span></div>
    </div>
  </div>

  <div class="section">
    <h2>Patient Information</h2>
    <div class="patient-info">
      <div class="item"><span class="label">Name: </span><span class="value">${lead?.fullName || "N/A"}</span></div>
      <div class="item"><span class="label">Phone: </span><span class="value">${lead?.phone || "N/A"}</span></div>
      <div class="item"><span class="label">Email: </span><span class="value">${lead?.email || "N/A"}</span></div>
      <div class="item"><span class="label">Age: </span><span class="value">${lead?.age || "N/A"}</span></div>
      <div class="item"><span class="label">Gender: </span><span class="value">${lead?.gender || "N/A"}</span></div>
      <div class="item"><span class="label">Hair Score: </span><span class="value">${lead?.hairScore ?? "N/A"}</span></div>
      <div class="item"><span class="label">Severity: </span><span class="value">${lead?.severity || "N/A"}</span></div>
      <div class="item"><span class="label">Hair Condition: </span><span class="value">${lead?.hairCondition || "N/A"}</span></div>
    </div>
  </div>

  <div class="section">
    <h2>Diagnosis</h2>
    <div class="content">${review.diagnosis || "Not specified"}</div>
  </div>

  <div class="section">
    <h2>Prescription</h2>
    <div class="content">${review.prescription || "Not specified"}</div>
  </div>

  <div class="section">
    <h2>Treatment Plan</h2>
    <div class="content">${review.treatmentPlan || "Not specified"}</div>
  </div>

  <div class="signature-block">
    <div class="signature-line">
      <div class="line"></div>
      <div class="name">${review.doctorName || "Attending Doctor"}</div>
      <div class="role">Doctor / Hair Specialist</div>
    </div>
    <div class="signature-line">
      <div class="line"></div>
      <div class="name">Date</div>
      <div class="role">${reviewDate}</div>
    </div>
  </div>

  <div class="footer">
    <p>This document is generated by Roota Hair Clinic management system.</p>
    <p>For queries, contact us at support@rootahair.com</p>
  </div>
</body>
</html>`;

  printWindow.document.write(html);
  printWindow.document.close();
}

function ReviewsTab({ accessToken }: { accessToken: string }) {
  const reviewsQuery = useQuery<DoctorReview[]>({
    queryKey: ["/api/admin/reviews"],
    queryFn: async () => {
      const res = await fetch("/api/admin/reviews?limit=100", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      const json = await res.json(); return json.data || json;
    },
    refetchInterval: 30000,
  });

  const leadsQuery = useQuery<Lead[]>({
    queryKey: ["/api/admin/leads"],
    queryFn: async () => {
      const res = await fetch("/api/admin/leads?limit=100", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      const json = await res.json(); return json.data || json;
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, reviewStatus }: { id: number; reviewStatus: string }) => {
      const res = await fetch(`/api/admin/reviews/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify({ reviewStatus }),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews"] }),
  });

  const leadsMap = new Map((leadsQuery.data || []).map((l) => [l.id, l]));

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-serif text-xl">Doctor Reviews</CardTitle>
          <CreateReviewDialog accessToken={accessToken} leads={leadsQuery.data || []} />
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {reviewsQuery.isLoading ? (
          <TableSkeleton rows={5} cols={5} />
        ) : !reviewsQuery.data?.length ? (
          <EmptyState
            icon={Stethoscope}
            title="No doctor reviews yet"
            description="Doctor reviews are created after appointments are completed. Complete an appointment first, then create a review."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full" data-testid="table-reviews">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="text-left p-3 text-sm font-semibold">Patient</th>
                  <th className="text-left p-3 text-sm font-semibold">Doctor</th>
                  <th className="text-left p-3 text-sm font-semibold hidden md:table-cell">Diagnosis</th>
                  <th className="text-left p-3 text-sm font-semibold">Status</th>
                  <th className="text-left p-3 text-sm font-semibold hidden lg:table-cell">Date</th>
                  <th className="p-3 w-8"></th>
                </tr>
              </thead>
              <tbody>
                {reviewsQuery.data.map((review) => {
                  const lead = leadsMap.get(review.leadId);
                  return (
                    <tr key={review.id} className="border-b hover:bg-muted/30 transition-colors" data-testid={`row-review-${review.id}`}>
                      <td className="p-3 font-medium">{lead?.fullName || `Lead #${review.leadId}`}</td>
                      <td className="p-3 text-sm">{review.doctorName || "—"}</td>
                      <td className="p-3 text-sm hidden md:table-cell max-w-xs truncate">{review.diagnosis || "—"}</td>
                      <td className="p-3">
                        <Select value={review.reviewStatus} onValueChange={(val) => updateMutation.mutate({ id: review.id, reviewStatus: val })}>
                          <SelectTrigger className={`h-7 text-xs w-28 border-0 ${statusColors[review.reviewStatus] || ""}`} data-testid={`select-review-status-${review.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {REVIEW_STATUS_OPTIONS.map((s) => (
                              <SelectItem key={s} value={s}>{s.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="p-3 text-sm text-muted-foreground hidden lg:table-cell">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-3">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => printDoctorReview(review, lead)}
                          data-testid={`button-print-review-${review.id}`}
                        >
                          <Printer className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function CreateParcelDialog({ accessToken, leads }: { accessToken: string; leads: Lead[] }) {
  const [open, setOpen] = useState(false);
  const [leadId, setLeadId] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [courierName, setCourierName] = useState("");

  const createMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/admin/parcels", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify({ leadId: parseInt(leadId), trackingNumber, courierName }),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/parcels"] });
      setOpen(false);
      setLeadId(""); setTrackingNumber(""); setCourierName("");
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" data-testid="button-create-parcel"><Plus className="w-4 h-4 mr-1" /> New Parcel</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Create Parcel</DialogTitle></DialogHeader>
        <div className="space-y-4">
          <Select value={leadId} onValueChange={setLeadId}>
            <SelectTrigger data-testid="select-parcel-lead"><SelectValue placeholder="Select Lead" /></SelectTrigger>
            <SelectContent>
              {leads.map((l) => (<SelectItem key={l.id} value={String(l.id)}>{l.fullName} ({l.phone})</SelectItem>))}
            </SelectContent>
          </Select>
          <Input placeholder="Tracking Number" value={trackingNumber} onChange={(e) => setTrackingNumber(e.target.value)} data-testid="input-tracking-number" />
          <Input placeholder="Courier Name (e.g., Delhivery, BlueDart)" value={courierName} onChange={(e) => setCourierName(e.target.value)} data-testid="input-courier-name" />
          <Button onClick={() => createMutation.mutate()} disabled={!leadId || createMutation.isPending} className="w-full" data-testid="button-save-parcel">
            {createMutation.isPending ? "Creating..." : "Create Parcel"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ParcelsTab({ accessToken }: { accessToken: string }) {
  const parcelsQuery = useQuery<Parcel[]>({
    queryKey: ["/api/admin/parcels"],
    queryFn: async () => {
      const res = await fetch("/api/admin/parcels?limit=100", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      const json = await res.json(); return json.data || json;
    },
    refetchInterval: 30000,
  });

  const leadsQuery = useQuery<Lead[]>({
    queryKey: ["/api/admin/leads"],
    queryFn: async () => {
      const res = await fetch("/api/admin/leads?limit=100", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      const json = await res.json(); return json.data || json;
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, deliveryStatus }: { id: number; deliveryStatus: string }) => {
      const res = await fetch(`/api/admin/parcels/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify({ deliveryStatus }),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/admin/parcels"] }),
  });

  const leadsMap = new Map((leadsQuery.data || []).map((l) => [l.id, l]));

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="font-serif text-xl">Parcels & Delivery</CardTitle>
          <CreateParcelDialog accessToken={accessToken} leads={leadsQuery.data || []} />
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {parcelsQuery.isLoading ? (
          <TableSkeleton rows={5} cols={5} />
        ) : !parcelsQuery.data?.length ? (
          <EmptyState
            icon={Package}
            title="No parcels yet"
            description="Parcels are created when treatment products are ready to be shipped to patients after their doctor review is completed."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full" data-testid="table-parcels">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="text-left p-3 text-sm font-semibold">Patient</th>
                  <th className="text-left p-3 text-sm font-semibold">Tracking #</th>
                  <th className="text-left p-3 text-sm font-semibold">Courier</th>
                  <th className="text-left p-3 text-sm font-semibold">Status</th>
                  <th className="text-left p-3 text-sm font-semibold hidden lg:table-cell">Date</th>
                </tr>
              </thead>
              <tbody>
                {parcelsQuery.data.map((parcel) => {
                  const lead = leadsMap.get(parcel.leadId);
                  return (
                    <tr key={parcel.id} className="border-b hover:bg-muted/30 transition-colors" data-testid={`row-parcel-${parcel.id}`}>
                      <td className="p-3 font-medium">{lead?.fullName || `Lead #${parcel.leadId}`}</td>
                      <td className="p-3 text-sm font-mono">{parcel.trackingNumber || "—"}</td>
                      <td className="p-3 text-sm">{parcel.courierName || "—"}</td>
                      <td className="p-3">
                        <Select value={parcel.deliveryStatus} onValueChange={(val) => updateMutation.mutate({ id: parcel.id, deliveryStatus: val })}>
                          <SelectTrigger className={`h-7 text-xs w-28 border-0 ${statusColors[parcel.deliveryStatus] || ""}`} data-testid={`select-parcel-status-${parcel.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {DELIVERY_STATUS_OPTIONS.map((s) => (
                              <SelectItem key={s} value={s}>{s.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="p-3 text-sm text-muted-foreground hidden lg:table-cell">
                        {new Date(parcel.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

const FOLLOWUP_STATUS_OPTIONS = ["pending", "completed", "missed"];
const NOTIFICATION_STATUS_COLORS: Record<string, string> = {
  queued: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
  sent: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  failed: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

interface AnalyticsData {
  dailyLeads: { date: string; count: number }[];
  scoreDistribution: { range: string; count: number }[];
  conversionFunnel: { stage: string; count: number }[];
  sourceBreakdown: { source: string; count: number }[];
}

function AnalyticsTab({ accessToken, globalBranchId }: { accessToken: string; globalBranchId: string }) {
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({ start: "", end: "" });

  const analyticsQuery = useQuery<AnalyticsData>({
    queryKey: ["/api/admin/analytics", globalBranchId, dateRange.start, dateRange.end],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (globalBranchId && globalBranchId !== "all") params.set("branchId", globalBranchId);
      if (dateRange.start) params.set("startDate", dateRange.start);
      if (dateRange.end) params.set("endDate", dateRange.end);
      const res = await fetch(`/api/admin/analytics?${params.toString()}`, { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    refetchInterval: 60000,
  });

  if (analyticsQuery.isLoading) {
    return <CardsSkeleton count={4} />;
  }

  const data = analyticsQuery.data;
  if (!data) return (
    <EmptyState
      icon={BarChart3}
      title="No analytics data"
      description="Analytics will populate automatically as leads, appointments, and reviews are created. Start by adding your first lead."
    />
  );

  const COLORS = ["#2d7a7a", "#3b82f6", "#8b5cf6", "#f59e0b", "#ef4444", "#22c55e", "#ec4899"];
  const funnelColors = ["#3b82f6", "#8b5cf6", "#f59e0b", "#22c55e"];

  const dailyData = (data.dailyLeads || []).map(d => ({
    date: d.date.slice(5),
    leads: d.count,
  }));

  const sourceData = (data.sourceBreakdown || []).map((d, i) => ({
    name: d.source || "direct",
    value: d.count,
    fill: COLORS[i % COLORS.length],
  }));

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex items-center gap-2">
          <label className="text-sm text-muted-foreground whitespace-nowrap">From:</label>
          <Input type="date" value={dateRange.start} onChange={e => setDateRange(p => ({ ...p, start: e.target.value }))} className="w-40 h-8 text-sm" />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-muted-foreground whitespace-nowrap">To:</label>
          <Input type="date" value={dateRange.end} onChange={e => setDateRange(p => ({ ...p, end: e.target.value }))} className="w-40 h-8 text-sm" />
        </div>
        {(dateRange.start || dateRange.end) && (
          <Button variant="ghost" size="sm" onClick={() => setDateRange({ start: "", end: "" })}>Clear</Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card data-testid="card-analytics-daily">
          <CardHeader><CardTitle className="font-serif text-lg">Lead Volume (Last 30 Days)</CardTitle></CardHeader>
          <CardContent>
            {dailyData.length ? (
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={dailyData}>
                  <defs>
                    <linearGradient id="leadGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2d7a7a" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#2d7a7a" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} width={30} />
                  <RechartsTooltip contentStyle={{ borderRadius: "8px", fontSize: "13px" }} />
                  <Area type="monotone" dataKey="leads" stroke="#2d7a7a" fill="url(#leadGradient)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-sm">No data available</p>
            )}
          </CardContent>
        </Card>

        <Card data-testid="card-analytics-source">
          <CardHeader><CardTitle className="font-serif text-lg">Lead Sources</CardTitle></CardHeader>
          <CardContent>
            {sourceData.length ? (
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={sourceData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value" label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {sourceData.map((entry: any, i: number) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-sm">No data</p>
            )}
          </CardContent>
        </Card>

        <Card data-testid="card-analytics-score">
          <CardHeader><CardTitle className="font-serif text-lg">Hair Score Distribution</CardTitle></CardHeader>
          <CardContent>
            {data.scoreDistribution?.length ? (
              <ResponsiveContainer width="100%" height={220}>
                <RechartsBarChart data={data.scoreDistribution} layout="vertical">
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="range" tick={{ fontSize: 11 }} width={60} />
                  <RechartsTooltip contentStyle={{ borderRadius: "8px", fontSize: "13px" }} />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                    {data.scoreDistribution.map((_: any, i: number) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </RechartsBarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted-foreground text-sm">No data</p>
            )}
          </CardContent>
        </Card>

        <Card data-testid="card-analytics-funnel">
          <CardHeader><CardTitle className="font-serif text-lg">Conversion Funnel</CardTitle></CardHeader>
          <CardContent>
            {data.conversionFunnel?.length ? (
              <div className="space-y-3">
                {data.conversionFunnel.map((d, i) => {
                  const maxFunnel = Math.max(...data.conversionFunnel!.map(f => f.count), 1);
                  const pct = (d.count / maxFunnel) * 100;
                  return (
                    <div key={d.stage} className="flex items-center gap-3">
                      <span className="text-sm w-24 text-muted-foreground shrink-0">{d.stage}</span>
                      <div className="flex-1 bg-muted rounded-full h-7 overflow-hidden">
                        <div className="h-full rounded-full transition-all flex items-center justify-end pr-2" style={{ width: `${pct}%`, backgroundColor: funnelColors[i % funnelColors.length], minWidth: d.count > 0 ? "2.5rem" : "0" }}>
                          <span className="text-xs font-semibold text-white">{d.count}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">No data</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function CreateNotificationDialog({ accessToken, leads }: { accessToken: string; leads: Lead[] }) {
  const [open, setOpen] = useState(false);
  const [leadId, setLeadId] = useState("");
  const [type, setType] = useState("email");
  const [templateName, setTemplateName] = useState("");
  const [content, setContent] = useState("");

  const createMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/admin/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify({ leadId: parseInt(leadId), type, templateName, status: "sent", content, sentAt: new Date().toISOString() }),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/notifications"] });
      setOpen(false);
      setLeadId(""); setTemplateName(""); setContent("");
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" data-testid="button-send-notification"><Plus className="w-4 h-4 mr-1" /> Send Notification</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Send Notification</DialogTitle></DialogHeader>
        <div className="space-y-4">
          <Select value={leadId} onValueChange={setLeadId}>
            <SelectTrigger data-testid="select-notification-lead"><SelectValue placeholder="Select Patient" /></SelectTrigger>
            <SelectContent>
              {leads.map((l) => (<SelectItem key={l.id} value={String(l.id)}>{l.fullName} ({l.phone})</SelectItem>))}
            </SelectContent>
          </Select>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger data-testid="select-notification-type"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="email">Email</SelectItem>
              <SelectItem value="sms">SMS</SelectItem>
              <SelectItem value="whatsapp">WhatsApp</SelectItem>
            </SelectContent>
          </Select>
          <Input placeholder="Template Name" value={templateName} onChange={(e) => setTemplateName(e.target.value)} data-testid="input-notification-template" />
          <Textarea placeholder="Message Content" value={content} onChange={(e) => setContent(e.target.value)} data-testid="input-notification-content" />
          <Button onClick={() => createMutation.mutate()} disabled={!leadId || !templateName || createMutation.isPending} className="w-full" data-testid="button-save-notification">
            {createMutation.isPending ? "Sending..." : "Send Notification"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function NotificationsTab({ accessToken }: { accessToken: string }) {
  const notificationsQuery = useQuery<Notification[]>({
    queryKey: ["/api/admin/notifications"],
    queryFn: async () => {
      const res = await fetch("/api/admin/notifications?limit=100", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      const json = await res.json(); return json.data || json;
    },
    refetchInterval: 30000,
  });

  const leadsQuery = useQuery<Lead[]>({
    queryKey: ["/api/admin/leads"],
    queryFn: async () => {
      const res = await fetch("/api/admin/leads?limit=100", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      const json = await res.json(); return json.data || json;
    },
  });

  const leadsMap = new Map((leadsQuery.data || []).map((l) => [l.id, l]));

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <CardTitle className="font-serif text-xl">Notifications</CardTitle>
          <CreateNotificationDialog accessToken={accessToken} leads={leadsQuery.data || []} />
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {notificationsQuery.isLoading ? (
          <TableSkeleton rows={5} cols={6} />
        ) : !notificationsQuery.data?.length ? (
          <EmptyState
            icon={Bell}
            title="No notifications sent"
            description="Send email, SMS, or WhatsApp notifications to patients about their appointments, reviews, and treatment updates."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full" data-testid="table-notifications">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="text-left p-3 text-sm font-semibold">Patient</th>
                  <th className="text-left p-3 text-sm font-semibold">Template</th>
                  <th className="text-left p-3 text-sm font-semibold">Type</th>
                  <th className="text-left p-3 text-sm font-semibold">Status</th>
                  <th className="text-left p-3 text-sm font-semibold hidden md:table-cell">Content</th>
                  <th className="text-left p-3 text-sm font-semibold hidden lg:table-cell">Date</th>
                </tr>
              </thead>
              <tbody>
                {notificationsQuery.data.map((notif) => {
                  const lead = leadsMap.get(notif.leadId);
                  return (
                    <tr key={notif.id} className="border-b hover:bg-muted/30 transition-colors" data-testid={`row-notification-${notif.id}`}>
                      <td className="p-3 font-medium">{lead?.fullName || `Lead #${notif.leadId}`}</td>
                      <td className="p-3 text-sm">{notif.templateName}</td>
                      <td className="p-3"><Badge variant="outline" className="text-xs">{notif.type}</Badge></td>
                      <td className="p-3"><Badge variant="secondary" className={`text-xs ${NOTIFICATION_STATUS_COLORS[notif.status] || ""}`}>{notif.status}</Badge></td>
                      <td className="p-3 text-sm hidden md:table-cell max-w-xs truncate">{notif.content || "—"}</td>
                      <td className="p-3 text-sm text-muted-foreground hidden lg:table-cell">{notif.sentAt ? new Date(notif.sentAt).toLocaleDateString() : new Date(notif.createdAt).toLocaleDateString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function TestimonialsTab({ accessToken }: { accessToken: string }) {
  const [editOpen, setEditOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [editItem, setEditItem] = useState<Testimonial | null>(null);
  const [form, setForm] = useState({ name: "", age: "", gender: "", condition: "", quote: "", rating: "5", videoUrl: "", featured: false });

  const testimonialsQuery = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const createMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/admin/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify({ ...form, age: form.age ? parseInt(form.age) : null, rating: parseInt(form.rating), videoUrl: form.videoUrl || null }),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/testimonials"] });
      setCreateOpen(false);
      setForm({ name: "", age: "", gender: "", condition: "", quote: "", rating: "5", videoUrl: "", featured: false });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: { id: number; updates: Record<string, unknown> }) => {
      const res = await fetch(`/api/admin/testimonials/${data.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify(data.updates),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/testimonials"] });
      setEditOpen(false);
      setEditItem(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/admin/testimonials/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${accessToken}` },
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/testimonials"] }),
  });

  const openEdit = (t: Testimonial) => {
    setEditItem(t);
    setForm({ name: t.name, age: t.age?.toString() || "", gender: t.gender || "", condition: t.condition, quote: t.quote, rating: t.rating.toString(), videoUrl: t.videoUrl || "", featured: t.featured });
    setEditOpen(true);
  };

  const formDialog = (isEdit: boolean) => (
    <div className="space-y-4">
      <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} data-testid="input-testimonial-name" />
      <div className="flex gap-3">
        <Input placeholder="Age" type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} data-testid="input-testimonial-age" />
        <Select value={form.gender} onValueChange={(v) => setForm({ ...form, gender: v })}>
          <SelectTrigger data-testid="select-testimonial-gender"><SelectValue placeholder="Gender" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="Male">Male</SelectItem>
            <SelectItem value="Female">Female</SelectItem>
            <SelectItem value="Other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Input placeholder="Condition" value={form.condition} onChange={(e) => setForm({ ...form, condition: e.target.value })} data-testid="input-testimonial-condition" />
      <Textarea placeholder="Quote" value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} data-testid="input-testimonial-quote" />
      <Select value={form.rating} onValueChange={(v) => setForm({ ...form, rating: v })}>
        <SelectTrigger data-testid="select-testimonial-rating"><SelectValue /></SelectTrigger>
        <SelectContent>
          {[1, 2, 3, 4, 5].map((r) => (<SelectItem key={r} value={String(r)}>{r} Star{r > 1 ? "s" : ""}</SelectItem>))}
        </SelectContent>
      </Select>
      <Input placeholder="Video URL (optional)" value={form.videoUrl} onChange={(e) => setForm({ ...form, videoUrl: e.target.value })} data-testid="input-testimonial-video" />
      <div className="flex items-center gap-2">
        <Switch checked={form.featured} onCheckedChange={(v) => setForm({ ...form, featured: v })} data-testid="switch-testimonial-featured" />
        <span className="text-sm">Featured</span>
      </div>
      <Button
        onClick={() => {
          if (isEdit && editItem) {
            updateMutation.mutate({ id: editItem.id, updates: { ...form, age: form.age ? parseInt(form.age) : null, rating: parseInt(form.rating), videoUrl: form.videoUrl || null } });
          } else {
            createMutation.mutate();
          }
        }}
        disabled={!form.name || !form.condition || !form.quote || (isEdit ? updateMutation.isPending : createMutation.isPending)}
        className="w-full"
        data-testid={isEdit ? "button-update-testimonial" : "button-save-testimonial"}
      >
        {(isEdit ? updateMutation.isPending : createMutation.isPending) ? "Saving..." : isEdit ? "Update" : "Create"}
      </Button>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <CardTitle className="font-serif text-xl">Testimonials</CardTitle>
          <Dialog open={createOpen} onOpenChange={(v) => { setCreateOpen(v); if (v) setForm({ name: "", age: "", gender: "", condition: "", quote: "", rating: "5", videoUrl: "", featured: false }); }}>
            <DialogTrigger asChild>
              <Button size="sm" data-testid="button-create-testimonial"><Plus className="w-4 h-4 mr-1" /> New Testimonial</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Create Testimonial</DialogTitle></DialogHeader>
              {formDialog(false)}
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {testimonialsQuery.isLoading ? (
          <TableSkeleton rows={4} cols={6} />
        ) : !testimonialsQuery.data?.length ? (
          <EmptyState
            icon={Star}
            title="No testimonials yet"
            description="Add patient success stories and testimonials to showcase on your website. These help build trust with new patients."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full" data-testid="table-testimonials">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="text-left p-3 text-sm font-semibold">Name</th>
                  <th className="text-left p-3 text-sm font-semibold">Condition</th>
                  <th className="text-left p-3 text-sm font-semibold">Rating</th>
                  <th className="text-left p-3 text-sm font-semibold hidden md:table-cell">Video</th>
                  <th className="text-left p-3 text-sm font-semibold">Featured</th>
                  <th className="text-left p-3 text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {testimonialsQuery.data.map((t) => (
                  <tr key={t.id} className="border-b hover:bg-muted/30 transition-colors" data-testid={`row-testimonial-${t.id}`}>
                    <td className="p-3 font-medium">{t.name}</td>
                    <td className="p-3 text-sm">{t.condition}</td>
                    <td className="p-3">
                      <div className="flex gap-0.5" data-testid={`rating-${t.id}`}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 ${i < t.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`} />
                        ))}
                      </div>
                    </td>
                    <td className="p-3 text-sm hidden md:table-cell">{t.videoUrl ? <a href={t.videoUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline" data-testid={`link-video-${t.id}`}>View</a> : "—"}</td>
                    <td className="p-3">
                      <Switch checked={t.featured} onCheckedChange={(v) => updateMutation.mutate({ id: t.id, updates: { featured: v } })} data-testid={`toggle-featured-${t.id}`} />
                    </td>
                    <td className="p-3">
                      <div className="flex gap-1">
                        <Button size="icon" variant="ghost" onClick={() => openEdit(t)} data-testid={`button-edit-testimonial-${t.id}`}><Pencil className="w-4 h-4" /></Button>
                        <Button size="icon" variant="ghost" onClick={() => deleteMutation.mutate(t.id)} data-testid={`button-delete-testimonial-${t.id}`}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Edit Testimonial</DialogTitle></DialogHeader>
          {formDialog(true)}
        </DialogContent>
      </Dialog>
    </Card>
  );
}

function ContentTab({ accessToken }: { accessToken: string }) {
  const [editOpen, setEditOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [editItem, setEditItem] = useState<Article | null>(null);
  const [form, setForm] = useState({ title: "", slug: "", excerpt: "", content: "", category: "Hair Science", author: "", readTime: "5", published: true, featured: false });

  const articlesQuery = useQuery<Article[]>({
    queryKey: ["/api/articles"],
  });

  const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const createMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/admin/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify({ ...form, readTime: parseInt(form.readTime), author: form.author || null }),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/articles"] });
      setCreateOpen(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: { id: number; updates: Record<string, unknown> }) => {
      const res = await fetch(`/api/admin/articles/${data.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify(data.updates),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/articles"] });
      setEditOpen(false);
      setEditItem(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/admin/articles/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${accessToken}` },
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/articles"] }),
  });

  const openEdit = (a: Article) => {
    setEditItem(a);
    setForm({ title: a.title, slug: a.slug, excerpt: a.excerpt, content: a.content, category: a.category, author: a.author || "", readTime: a.readTime.toString(), published: a.published, featured: a.featured });
    setEditOpen(true);
  };

  const articleFormDialog = (isEdit: boolean) => (
    <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
      <Input placeholder="Title" value={form.title} onChange={(e) => { const t = e.target.value; setForm({ ...form, title: t, slug: isEdit ? form.slug : slugify(t) }); }} data-testid="input-article-title" />
      <Input placeholder="Slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} data-testid="input-article-slug" />
      <Input placeholder="Excerpt" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} data-testid="input-article-excerpt" />
      <Textarea placeholder="Content (HTML supported)" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="min-h-[120px]" data-testid="input-article-content" />
      <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
        <SelectTrigger data-testid="select-article-category"><SelectValue /></SelectTrigger>
        <SelectContent>
          {["Hair Science", "Nutrition", "Lifestyle", "Treatment", "Scalp Care"].map((c) => (<SelectItem key={c} value={c}>{c}</SelectItem>))}
        </SelectContent>
      </Select>
      <Input placeholder="Author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} data-testid="input-article-author" />
      <Input placeholder="Read Time (minutes)" type="number" value={form.readTime} onChange={(e) => setForm({ ...form, readTime: e.target.value })} data-testid="input-article-readtime" />
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Switch checked={form.published} onCheckedChange={(v) => setForm({ ...form, published: v })} data-testid="switch-article-published" />
          <span className="text-sm">Published</span>
        </div>
        <div className="flex items-center gap-2">
          <Switch checked={form.featured} onCheckedChange={(v) => setForm({ ...form, featured: v })} data-testid="switch-article-featured" />
          <span className="text-sm">Featured</span>
        </div>
      </div>
      <Button
        onClick={() => {
          if (isEdit && editItem) {
            updateMutation.mutate({ id: editItem.id, updates: { ...form, readTime: parseInt(form.readTime), author: form.author || null } });
          } else {
            createMutation.mutate();
          }
        }}
        disabled={!form.title || !form.slug || !form.excerpt || !form.content || (isEdit ? updateMutation.isPending : createMutation.isPending)}
        className="w-full"
        data-testid={isEdit ? "button-update-article" : "button-save-article"}
      >
        {(isEdit ? updateMutation.isPending : createMutation.isPending) ? "Saving..." : isEdit ? "Update" : "Create"}
      </Button>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <CardTitle className="font-serif text-xl">Content / Articles</CardTitle>
          <Dialog open={createOpen} onOpenChange={(v) => { setCreateOpen(v); if (v) setForm({ title: "", slug: "", excerpt: "", content: "", category: "Hair Science", author: "", readTime: "5", published: true, featured: false }); }}>
            <DialogTrigger asChild>
              <Button size="sm" data-testid="button-create-article"><Plus className="w-4 h-4 mr-1" /> New Article</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Create Article</DialogTitle></DialogHeader>
              {articleFormDialog(false)}
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {articlesQuery.isLoading ? (
          <TableSkeleton rows={4} cols={6} />
        ) : !articlesQuery.data?.length ? (
          <EmptyState
            icon={FileText}
            title="No articles yet"
            description="Create educational articles about hair health, treatments, and tips. Published articles appear in the Knowledge Hub on your website."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full" data-testid="table-articles">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="text-left p-3 text-sm font-semibold">Title</th>
                  <th className="text-left p-3 text-sm font-semibold">Category</th>
                  <th className="text-left p-3 text-sm font-semibold hidden md:table-cell">Author</th>
                  <th className="text-left p-3 text-sm font-semibold">Published</th>
                  <th className="text-left p-3 text-sm font-semibold">Featured</th>
                  <th className="text-left p-3 text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {articlesQuery.data.map((a) => (
                  <tr key={a.id} className="border-b hover:bg-muted/30 transition-colors" data-testid={`row-article-${a.id}`}>
                    <td className="p-3 font-medium max-w-xs truncate">{a.title}</td>
                    <td className="p-3 text-sm"><Badge variant="outline">{a.category}</Badge></td>
                    <td className="p-3 text-sm hidden md:table-cell">{a.author || "—"}</td>
                    <td className="p-3">
                      <Switch checked={a.published} onCheckedChange={(v) => updateMutation.mutate({ id: a.id, updates: { published: v } })} data-testid={`toggle-published-${a.id}`} />
                    </td>
                    <td className="p-3">
                      <Switch checked={a.featured} onCheckedChange={(v) => updateMutation.mutate({ id: a.id, updates: { featured: v } })} data-testid={`toggle-article-featured-${a.id}`} />
                    </td>
                    <td className="p-3">
                      <div className="flex gap-1">
                        <Button size="icon" variant="ghost" onClick={() => openEdit(a)} data-testid={`button-edit-article-${a.id}`}><Pencil className="w-4 h-4" /></Button>
                        <Button size="icon" variant="ghost" onClick={() => deleteMutation.mutate(a.id)} data-testid={`button-delete-article-${a.id}`}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Edit Article</DialogTitle></DialogHeader>
          {articleFormDialog(true)}
        </DialogContent>
      </Dialog>
    </Card>
  );
}

function CreateFollowUpDialog({ accessToken, leads }: { accessToken: string; leads: Lead[] }) {
  const [open, setOpen] = useState(false);
  const [leadId, setLeadId] = useState("");
  const [type, setType] = useState("check_in");
  const [scheduledDate, setScheduledDate] = useState("");
  const [notes, setNotes] = useState("");

  const createMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/admin/follow-ups", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify({ leadId: parseInt(leadId), type, scheduledDate, notes: notes || null }),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/follow-ups"] });
      setOpen(false);
      setLeadId(""); setScheduledDate(""); setNotes("");
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" data-testid="button-create-followup"><Plus className="w-4 h-4 mr-1" /> New Follow-Up</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Create Follow-Up</DialogTitle></DialogHeader>
        <div className="space-y-4">
          <Select value={leadId} onValueChange={setLeadId}>
            <SelectTrigger data-testid="select-followup-lead"><SelectValue placeholder="Select Patient" /></SelectTrigger>
            <SelectContent>
              {leads.map((l) => (<SelectItem key={l.id} value={String(l.id)}>{l.fullName} ({l.phone})</SelectItem>))}
            </SelectContent>
          </Select>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger data-testid="select-followup-type"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="check_in">Check In</SelectItem>
              <SelectItem value="progress_review">Progress Review</SelectItem>
              <SelectItem value="treatment_adjustment">Treatment Adjustment</SelectItem>
            </SelectContent>
          </Select>
          <Input type="date" value={scheduledDate} onChange={(e) => setScheduledDate(e.target.value)} data-testid="input-followup-date" />
          <Textarea placeholder="Notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} data-testid="input-followup-notes" />
          <Button onClick={() => createMutation.mutate()} disabled={!leadId || !scheduledDate || createMutation.isPending} className="w-full" data-testid="button-save-followup">
            {createMutation.isPending ? "Creating..." : "Create Follow-Up"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function FollowUpsTab({ accessToken }: { accessToken: string }) {
  const followUpsQuery = useQuery<FollowUp[]>({
    queryKey: ["/api/admin/follow-ups"],
    queryFn: async () => {
      const res = await fetch("/api/admin/follow-ups?limit=100", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      const json = await res.json(); return json.data || json;
    },
    refetchInterval: 30000,
  });

  const leadsQuery = useQuery<Lead[]>({
    queryKey: ["/api/admin/leads"],
    queryFn: async () => {
      const res = await fetch("/api/admin/leads?limit=100", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      const json = await res.json(); return json.data || json;
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      const updates: Record<string, unknown> = { status };
      if (status === "completed") updates.completedAt = new Date().toISOString();
      const res = await fetch(`/api/admin/follow-ups/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify(updates),
      });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/admin/follow-ups"] }),
  });

  const leadsMap = new Map((leadsQuery.data || []).map((l) => [l.id, l]));
  const today = new Date().toISOString().split("T")[0];

  const handleExportFollowUpsCSV = () => {
    if (!followUpsQuery.data?.length) return;
    const csvHeaders = ["ID", "Patient", "Type", "Scheduled Date", "Status", "Notes", "Completed At", "Created At"];
    const escapeCSV = (val: unknown) => {
      if (val === null || val === undefined) return "";
      const str = String(val);
      if (str.includes(",") || str.includes('"') || str.includes("\n")) return `"${str.replace(/"/g, '""')}"`;
      return str;
    };
    const csvRows = followUpsQuery.data.map(fu => {
      const lead = leadsMap.get(fu.leadId);
      return [fu.id, lead?.fullName || `Lead #${fu.leadId}`, fu.type, fu.scheduledDate, fu.status, fu.notes, fu.completedAt, fu.createdAt].map(escapeCSV).join(",");
    });
    const csv = [csvHeaders.join(","), ...csvRows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `follow-ups-export-${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <CardTitle className="font-serif text-xl">Follow-Ups</CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleExportFollowUpsCSV} disabled={!followUpsQuery.data?.length} data-testid="button-export-followups-csv">
              <Download className="w-4 h-4 mr-1" /> Export CSV
            </Button>
            <CreateFollowUpDialog accessToken={accessToken} leads={leadsQuery.data || []} />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {followUpsQuery.isLoading ? (
          <TableSkeleton rows={5} cols={5} />
        ) : !followUpsQuery.data?.length ? (
          <EmptyState
            icon={CalendarCheck}
            title="No follow-ups yet"
            description="Schedule follow-up check-ins, progress reviews, or treatment adjustments for your patients to ensure their treatment is on track."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full" data-testid="table-followups">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="text-left p-3 text-sm font-semibold">Patient</th>
                  <th className="text-left p-3 text-sm font-semibold">Type</th>
                  <th className="text-left p-3 text-sm font-semibold">Date</th>
                  <th className="text-left p-3 text-sm font-semibold">Status</th>
                  <th className="text-left p-3 text-sm font-semibold hidden md:table-cell">Notes</th>
                </tr>
              </thead>
              <tbody>
                {followUpsQuery.data.map((fu) => {
                  const lead = leadsMap.get(fu.leadId);
                  const isOverdue = fu.scheduledDate < today && fu.status === "pending";
                  return (
                    <tr key={fu.id} className={`border-b hover:bg-muted/30 transition-colors ${isOverdue ? "bg-red-50 dark:bg-red-950/30" : ""}`} data-testid={`row-followup-${fu.id}`}>
                      <td className="p-3 font-medium">{lead?.fullName || `Lead #${fu.leadId}`}</td>
                      <td className="p-3 text-sm">
                        <Badge variant="outline">{fu.type.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}</Badge>
                      </td>
                      <td className={`p-3 text-sm ${isOverdue ? "text-red-600 font-semibold" : ""}`} data-testid={`followup-date-${fu.id}`}>{fu.scheduledDate}</td>
                      <td className="p-3">
                        <Select value={fu.status} onValueChange={(val) => updateMutation.mutate({ id: fu.id, status: val })}>
                          <SelectTrigger className={`h-7 text-xs w-28 border-0 ${statusColors[fu.status] || ""}`} data-testid={`select-followup-status-${fu.id}`}>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {FOLLOWUP_STATUS_OPTIONS.map((s) => (
                              <SelectItem key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="p-3 text-sm hidden md:table-cell max-w-xs truncate">{fu.notes || "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

const ACTION_OPTIONS = ["all", "login", "logout", "create", "update", "update_status", "soft_delete", "change_password"];
const TABLE_OPTIONS = ["all", "users", "leads", "appointments", "doctor_reviews", "parcels", "notifications", "follow_ups", "testimonials", "articles", "treatment_plans", "branches"];

function AuditLogsTab({ accessToken }: { accessToken: string }) {
  const [actionFilter, setActionFilter] = useState("all");
  const [tableFilter, setTableFilter] = useState("all");
  const [usernameSearch, setUsernameSearch] = useState("");
  const [debouncedUsername, setDebouncedUsername] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedUsername(usernameSearch), 300);
    return () => clearTimeout(timer);
  }, [usernameSearch]);

  useEffect(() => {
    setCurrentPage(1);
  }, [actionFilter, tableFilter, debouncedUsername, startDate, endDate]);

  const auditQuery = useQuery<{ data: AuditLog[]; pagination: { page: number; limit: number; total: number; totalPages: number } }>({
    queryKey: ["/api/admin/audit-logs", actionFilter, tableFilter, debouncedUsername, startDate, endDate, currentPage],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (actionFilter !== "all") params.set("action", actionFilter);
      if (tableFilter !== "all") params.set("tableName", tableFilter);
      if (debouncedUsername) params.set("username", debouncedUsername);
      if (startDate) params.set("startDate", startDate);
      if (endDate) params.set("endDate", endDate);
      params.set("page", String(currentPage));
      params.set("limit", "25");
      const res = await fetch(`/api/admin/audit-logs?${params.toString()}`, {
        headers: { "Authorization": `Bearer ${accessToken}` },
      });
      if (!res.ok) throw new Error("Failed to fetch audit logs");
      return res.json();
    },
    refetchInterval: 30000,
  });

  const toggleRow = (id: number) => {
    setExpandedRows(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const actionColors: Record<string, string> = {
    login: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    logout: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
    create: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    update: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    update_status: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    soft_delete: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    change_password: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  };

  const renderJsonDiff = (oldVals: unknown, newVals: unknown) => {
    const oldObj = (oldVals && typeof oldVals === "object") ? oldVals as Record<string, unknown> : {};
    const newObj = (newVals && typeof newVals === "object") ? newVals as Record<string, unknown> : {};
    const allKeys = new Set([...Object.keys(oldObj), ...Object.keys(newObj)]);
    if (allKeys.size === 0) return <p className="text-sm text-muted-foreground">No change details available</p>;

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.keys(oldObj).length > 0 && (
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1">Old Values</p>
            <pre className="text-xs bg-red-50 dark:bg-red-950 p-2 rounded overflow-auto max-h-40">{JSON.stringify(oldObj, null, 2)}</pre>
          </div>
        )}
        {Object.keys(newObj).length > 0 && (
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1">New Values</p>
            <pre className="text-xs bg-green-50 dark:bg-green-950 p-2 rounded overflow-auto max-h-40">{JSON.stringify(newObj, null, 2)}</pre>
          </div>
        )}
      </div>
    );
  };

  const pagination = auditQuery.data?.pagination;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif text-xl">Audit Logs</CardTitle>
        <div className="flex flex-wrap items-center gap-3 mt-3">
          <Select value={actionFilter} onValueChange={setActionFilter}>
            <SelectTrigger className="w-40" data-testid="select-audit-action">
              <SelectValue placeholder="Action" />
            </SelectTrigger>
            <SelectContent>
              {ACTION_OPTIONS.map((a) => (
                <SelectItem key={a} value={a}>{a === "all" ? "All Actions" : a.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={tableFilter} onValueChange={setTableFilter}>
            <SelectTrigger className="w-44" data-testid="select-audit-table">
              <SelectValue placeholder="Table" />
            </SelectTrigger>
            <SelectContent>
              {TABLE_OPTIONS.map((t) => (
                <SelectItem key={t} value={t}>{t === "all" ? "All Tables" : t.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Username..."
              className="pl-9 w-40"
              value={usernameSearch}
              onChange={(e) => setUsernameSearch(e.target.value)}
              data-testid="input-audit-username"
            />
          </div>
          <Input type="date" className="w-40" value={startDate} onChange={(e) => setStartDate(e.target.value)} data-testid="input-audit-start-date" />
          <Input type="date" className="w-40" value={endDate} onChange={(e) => setEndDate(e.target.value)} data-testid="input-audit-end-date" />
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {auditQuery.isLoading ? (
          <TableSkeleton rows={6} cols={7} />
        ) : !auditQuery.data?.data?.length ? (
          <EmptyState
            icon={Shield}
            title="No audit logs found"
            description="Audit logs track all administrative actions including logins, data changes, and status updates. They will appear here automatically."
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full" data-testid="table-audit-logs">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left p-3 text-sm font-semibold">Timestamp</th>
                    <th className="text-left p-3 text-sm font-semibold">Username</th>
                    <th className="text-left p-3 text-sm font-semibold">Action</th>
                    <th className="text-left p-3 text-sm font-semibold">Table</th>
                    <th className="text-left p-3 text-sm font-semibold hidden md:table-cell">Record ID</th>
                    <th className="text-left p-3 text-sm font-semibold hidden lg:table-cell">IP</th>
                    <th className="p-3 w-8"></th>
                  </tr>
                </thead>
                <tbody>
                  {auditQuery.data.data.map((log) => {
                    const isExpanded = expandedRows.has(log.id);
                    return [
                      <tr
                        key={`audit-row-${log.id}`}
                        className="border-b hover:bg-muted/30 cursor-pointer transition-colors"
                        onClick={() => toggleRow(log.id)}
                        data-testid={`row-audit-${log.id}`}
                      >
                        <td className="p-3 text-sm text-muted-foreground">
                          {new Date(log.createdAt).toLocaleString()}
                        </td>
                        <td className="p-3 text-sm font-medium">{log.username || "—"}</td>
                        <td className="p-3">
                          <Badge className={`text-xs ${actionColors[log.action] || "bg-gray-100 text-gray-800"}`}>
                            {log.action.replace(/_/g, " ")}
                          </Badge>
                        </td>
                        <td className="p-3 text-sm">{log.tableName.replace(/_/g, " ")}</td>
                        <td className="p-3 text-sm hidden md:table-cell font-mono">{log.recordId || "—"}</td>
                        <td className="p-3 text-sm text-muted-foreground hidden lg:table-cell">{log.ipAddress || "—"}</td>
                        <td className="p-3">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </td>
                      </tr>,
                      isExpanded ? (
                        <tr key={`audit-detail-${log.id}`} className="border-b bg-muted/20">
                          <td colSpan={7} className="p-4">
                            {renderJsonDiff(log.oldValues, log.newValues)}
                          </td>
                        </tr>
                      ) : null,
                    ];
                  })}
                </tbody>
              </table>
            </div>
            {pagination && pagination.totalPages > 1 && (
              <div className="flex items-center justify-between p-4 border-t">
                <p className="text-sm text-muted-foreground">
                  Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.page <= 1}
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    data-testid="button-audit-prev"
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.page >= pagination.totalPages}
                    onClick={() => setCurrentPage(p => p + 1)}
                    data-testid="button-audit-next"
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

type SafeUser = Omit<User, "password">;

const ROLE_OPTIONS = ["admin", "doctor", "sales", "marketing", "technician", "finance", "support"] as const;

const roleColors: Record<string, string> = {
  super_admin: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  admin: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  doctor: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  sales: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  marketing: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  technician: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  finance: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200",
  support: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
};

function UsersTab({ accessToken }: { accessToken: string }) {
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [editUser, setEditUser] = useState<SafeUser | null>(null);
  const [passwordUserId, setPasswordUserId] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [createForm, setCreateForm] = useState({ username: "", password: "", role: "admin" as string, branchId: "" });
  const [editForm, setEditForm] = useState({ role: "" as string, branchId: "" });
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");

  const usersQuery = useQuery<{ data: SafeUser[]; total: number }>({
    queryKey: ["/api/admin/users"],
    queryFn: async () => {
      const res = await fetch("/api/admin/users?limit=100", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed to fetch users");
      return res.json();
    },
    refetchInterval: 30000,
  });

  const branchesQuery = useQuery<Branch[]>({
    queryKey: ["/api/admin/branches"],
    queryFn: async () => {
      const res = await fetch("/api/admin/branches", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });

  const branchesMap = new Map((branchesQuery.data || []).map((b) => [b.id, b]));

  const createMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify({
          username: createForm.username,
          password: createForm.password,
          role: createForm.role,
          branchId: createForm.branchId ? parseInt(createForm.branchId) : null,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to create user");
      }
      return res.json();
    },
    onSuccess: async () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      setCreateOpen(false);
      setCreateForm({ username: "", password: "", role: "admin", branchId: "" });
      setError("");
    },
    onError: (err: Error) => setError(err.message),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Record<string, unknown> }) => {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error || "Failed to update user");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      setEditOpen(false);
      setEditUser(null);
      setError("");
    },
    onError: (err: Error) => setError(err.message),
  });

  const changePasswordMutation = useMutation({
    mutationFn: async ({ id, newPassword }: { id: string; newPassword: string }) => {
      const res = await fetch(`/api/admin/users/${id}/change-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify({ newPassword }),
      });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error || "Failed to change password");
      }
      return res.json();
    },
    onSuccess: () => {
      setPasswordOpen(false);
      setPasswordUserId(null);
      setNewPassword("");
      setError("");
    },
    onError: (err: Error) => setError(err.message),
  });

  const openEditDialog = (user: SafeUser) => {
    setEditUser(user);
    setEditForm({ role: user.role, branchId: user.branchId?.toString() || "" });
    setError("");
    setEditOpen(true);
  };

  const openPasswordDialog = (userId: string) => {
    setPasswordUserId(userId);
    setNewPassword("");
    setError("");
    setPasswordOpen(true);
  };

  const users = usersQuery.data?.data || [];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <CardTitle className="font-serif text-xl">User / Staff Management</CardTitle>
          <Dialog open={createOpen} onOpenChange={(v) => { setCreateOpen(v); if (v) { setCreateForm({ username: "", password: "", role: "admin", branchId: "" }); setError(""); } }}>
            <DialogTrigger asChild>
              <Button size="sm" data-testid="button-create-user"><UserPlus className="w-4 h-4 mr-1" /> New User</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Create User</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Username (min 3 characters)"
                  value={createForm.username}
                  onChange={(e) => setCreateForm({ ...createForm, username: e.target.value })}
                  data-testid="input-user-username"
                />
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password (min 8 characters)"
                    value={createForm.password}
                    onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
                    data-testid="input-user-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <Select value={createForm.role} onValueChange={(v) => setCreateForm({ ...createForm, role: v })}>
                  <SelectTrigger data-testid="select-user-role"><SelectValue placeholder="Select Role" /></SelectTrigger>
                  <SelectContent>
                    {ROLE_OPTIONS.map((r) => (
                      <SelectItem key={r} value={r}>{r.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={createForm.branchId} onValueChange={(v) => setCreateForm({ ...createForm, branchId: v })}>
                  <SelectTrigger data-testid="select-user-branch"><SelectValue placeholder="Assign Branch (optional)" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Branch</SelectItem>
                    {(branchesQuery.data || []).map((b) => (
                      <SelectItem key={b.id} value={String(b.id)}>{b.name} ({b.city})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {error && <p className="text-sm text-destructive">{error}</p>}
                <Button
                  onClick={() => createMutation.mutate()}
                  disabled={!createForm.username || createForm.username.length < 3 || !createForm.password || createForm.password.length < 8 || createMutation.isPending}
                  className="w-full"
                  data-testid="button-save-user"
                >
                  {createMutation.isPending ? "Creating..." : "Create User"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {usersQuery.isLoading ? (
          <TableSkeleton rows={4} cols={5} />
        ) : !users.length ? (
          <EmptyState
            icon={Users}
            title="No staff users found"
            description="Create admin, doctor, sales, or technician accounts to manage your clinic operations. Each role has specific permissions."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full" data-testid="table-users">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="text-left p-3 text-sm font-semibold">Username</th>
                  <th className="text-left p-3 text-sm font-semibold">Role</th>
                  <th className="text-left p-3 text-sm font-semibold hidden md:table-cell">Branch</th>
                  <th className="text-left p-3 text-sm font-semibold hidden lg:table-cell">Created</th>
                  <th className="text-left p-3 text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => {
                  const branch = user.branchId ? branchesMap.get(user.branchId) : null;
                  return (
                    <tr key={user.id} className="border-b hover:bg-muted/30 transition-colors" data-testid={`row-user-${user.id}`}>
                      <td className="p-3 font-medium">{user.username}</td>
                      <td className="p-3">
                        <Badge className={`text-xs ${roleColors[user.role] || ""}`}>
                          {user.role.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                        </Badge>
                      </td>
                      <td className="p-3 text-sm hidden md:table-cell">{branch ? `${branch.name} (${branch.city})` : "—"}</td>
                      <td className="p-3 text-sm text-muted-foreground hidden lg:table-cell">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-3">
                        <div className="flex gap-1">
                          <Button size="icon" variant="ghost" onClick={() => openEditDialog(user)} data-testid={`button-edit-user-${user.id}`}>
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" onClick={() => openPasswordDialog(user.id)} data-testid={`button-password-user-${user.id}`}>
                            <Lock className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Edit User: {editUser?.username}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <Select value={editForm.role} onValueChange={(v) => setEditForm({ ...editForm, role: v })}>
              <SelectTrigger data-testid="select-edit-user-role"><SelectValue placeholder="Select Role" /></SelectTrigger>
              <SelectContent>
                {ROLE_OPTIONS.map((r) => (
                  <SelectItem key={r} value={r}>{r.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={editForm.branchId || "none"} onValueChange={(v) => setEditForm({ ...editForm, branchId: v === "none" ? "" : v })}>
              <SelectTrigger data-testid="select-edit-user-branch"><SelectValue placeholder="Assign Branch" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No Branch</SelectItem>
                {(branchesQuery.data || []).map((b) => (
                  <SelectItem key={b.id} value={String(b.id)}>{b.name} ({b.city})</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button
              onClick={() => {
                if (editUser) {
                  const data: Record<string, unknown> = {};
                  if (editForm.role !== editUser.role) data.role = editForm.role;
                  const newBranchId = editForm.branchId ? parseInt(editForm.branchId) : null;
                  if (newBranchId !== (editUser.branchId || null)) data.branchId = newBranchId;
                  updateMutation.mutate({ id: editUser.id, data });
                }
              }}
              disabled={updateMutation.isPending}
              className="w-full"
              data-testid="button-update-user"
            >
              {updateMutation.isPending ? "Updating..." : "Update User"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={passwordOpen} onOpenChange={setPasswordOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Change Password</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="New password (min 8 characters)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                data-testid="input-new-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button
              onClick={() => {
                if (passwordUserId) {
                  changePasswordMutation.mutate({ id: passwordUserId, newPassword });
                }
              }}
              disabled={!newPassword || newPassword.length < 8 || changePasswordMutation.isPending}
              className="w-full"
              data-testid="button-save-password"
            >
              {changePasswordMutation.isPending ? "Changing..." : "Change Password"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

function BranchesTab({ accessToken }: { accessToken: string }) {
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editBranch, setEditBranch] = useState<Branch | null>(null);
  const [form, setForm] = useState({ name: "", city: "", state: "", address: "", phone: "", email: "", isActive: true });
  const [error, setError] = useState("");

  const branchesQuery = useQuery<Branch[]>({
    queryKey: ["/api/admin/branches"],
    queryFn: async () => {
      const res = await fetch("/api/admin/branches", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed to fetch branches");
      return res.json();
    },
    refetchInterval: 30000,
  });

  const createMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/admin/branches", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify({ ...form, address: form.address || null, phone: form.phone || null, email: form.email || null }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to create branch");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/branches"] });
      setCreateOpen(false);
      setForm({ name: "", city: "", state: "", address: "", phone: "", email: "", isActive: true });
      setError("");
    },
    onError: (err: Error) => setError(err.message),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Record<string, unknown> }) => {
      const res = await fetch(`/api/admin/branches/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${accessToken}` },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error || "Failed to update branch");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/branches"] });
      setEditOpen(false);
      setEditBranch(null);
      setError("");
    },
    onError: (err: Error) => setError(err.message),
  });

  const openEdit = (branch: Branch) => {
    setEditBranch(branch);
    setForm({
      name: branch.name,
      city: branch.city,
      state: branch.state,
      address: branch.address || "",
      phone: branch.phone || "",
      email: branch.email || "",
      isActive: branch.isActive,
    });
    setError("");
    setEditOpen(true);
  };

  const branchFormDialog = (isEdit: boolean) => (
    <div className="space-y-4">
      <Input
        placeholder="Branch Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        data-testid="input-branch-name"
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          placeholder="City"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
          data-testid="input-branch-city"
        />
        <Input
          placeholder="State"
          value={form.state}
          onChange={(e) => setForm({ ...form, state: e.target.value })}
          data-testid="input-branch-state"
        />
      </div>
      <Input
        placeholder="Address"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
        data-testid="input-branch-address"
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          data-testid="input-branch-phone"
        />
        <Input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          data-testid="input-branch-email"
        />
      </div>
      <div className="flex items-center gap-2">
        <Switch
          checked={form.isActive}
          onCheckedChange={(v) => setForm({ ...form, isActive: v })}
          data-testid="switch-branch-active"
        />
        <span className="text-sm">Active</span>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button
        onClick={() => {
          if (isEdit && editBranch) {
            updateMutation.mutate({
              id: editBranch.id,
              data: { ...form, address: form.address || null, phone: form.phone || null, email: form.email || null },
            });
          } else {
            createMutation.mutate();
          }
        }}
        disabled={!form.name || form.name.length < 2 || !form.city || form.city.length < 2 || !form.state || form.state.length < 2 || (isEdit ? updateMutation.isPending : createMutation.isPending)}
        className="w-full"
        data-testid={isEdit ? "button-update-branch" : "button-save-branch"}
      >
        {(isEdit ? updateMutation.isPending : createMutation.isPending) ? "Saving..." : isEdit ? "Update Branch" : "Create Branch"}
      </Button>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <CardTitle className="font-serif text-xl">Branch Management</CardTitle>
          <Dialog open={createOpen} onOpenChange={(v) => { setCreateOpen(v); if (v) { setForm({ name: "", city: "", state: "", address: "", phone: "", email: "", isActive: true }); setError(""); } }}>
            <DialogTrigger asChild>
              <Button size="sm" data-testid="button-create-branch"><Building2 className="w-4 h-4 mr-1" /> New Branch</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Create Branch</DialogTitle></DialogHeader>
              {branchFormDialog(false)}
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {branchesQuery.isLoading ? (
          <TableSkeleton rows={3} cols={7} />
        ) : !branchesQuery.data?.length ? (
          <EmptyState
            icon={Building2}
            title="No branches yet"
            description="Add your clinic branches to organize leads, appointments, and staff by location. Each branch can have its own team."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full" data-testid="table-branches">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="text-left p-3 text-sm font-semibold">Name</th>
                  <th className="text-left p-3 text-sm font-semibold">City</th>
                  <th className="text-left p-3 text-sm font-semibold hidden md:table-cell">State</th>
                  <th className="text-left p-3 text-sm font-semibold hidden md:table-cell">Phone</th>
                  <th className="text-left p-3 text-sm font-semibold hidden lg:table-cell">Email</th>
                  <th className="text-left p-3 text-sm font-semibold">Active</th>
                  <th className="text-left p-3 text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {branchesQuery.data.map((branch) => (
                  <tr key={branch.id} className="border-b hover:bg-muted/30 transition-colors" data-testid={`row-branch-${branch.id}`}>
                    <td className="p-3 font-medium">{branch.name}</td>
                    <td className="p-3 text-sm">{branch.city}</td>
                    <td className="p-3 text-sm hidden md:table-cell">{branch.state}</td>
                    <td className="p-3 text-sm hidden md:table-cell">{branch.phone || "—"}</td>
                    <td className="p-3 text-sm hidden lg:table-cell">{branch.email || "—"}</td>
                    <td className="p-3">
                      <Switch
                        checked={branch.isActive}
                        onCheckedChange={(v) => updateMutation.mutate({ id: branch.id, data: { isActive: v } })}
                        data-testid={`toggle-branch-active-${branch.id}`}
                      />
                    </td>
                    <td className="p-3">
                      <Button size="icon" variant="ghost" onClick={() => openEdit(branch)} data-testid={`button-edit-branch-${branch.id}`}>
                        <Pencil className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Edit Branch: {editBranch?.name}</DialogTitle></DialogHeader>
          {branchFormDialog(true)}
        </DialogContent>
      </Dialog>
    </Card>
  );
}

function ContactSubmissionsTab({ accessToken }: { accessToken: string }) {
  const submissionsQuery = useQuery<ContactSubmission[]>({
    queryKey: ["/api/admin/contact-submissions"],
    queryFn: async () => {
      const res = await fetch("/api/admin/contact-submissions?limit=100", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      const json = await res.json();
      return json.data || json;
    },
    refetchInterval: 30000,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif text-xl">Contact Submissions</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {submissionsQuery.isLoading ? (
          <TableSkeleton rows={4} cols={5} />
        ) : !submissionsQuery.data?.length ? (
          <EmptyState
            icon={Mail}
            title="No contact submissions yet"
            description="When visitors submit the contact form on your website, their messages will appear here for your team to review and respond."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full" data-testid="table-contact-submissions">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="text-left p-3 text-sm font-semibold">Name</th>
                  <th className="text-left p-3 text-sm font-semibold">Email</th>
                  <th className="text-left p-3 text-sm font-semibold hidden md:table-cell">Phone</th>
                  <th className="text-left p-3 text-sm font-semibold">Message</th>
                  <th className="text-left p-3 text-sm font-semibold hidden lg:table-cell">Date</th>
                </tr>
              </thead>
              <tbody>
                {submissionsQuery.data.map((sub) => (
                  <tr key={sub.id} className="border-b hover:bg-muted/30 transition-colors" data-testid={`row-contact-${sub.id}`}>
                    <td className="p-3 font-medium">{sub.name}</td>
                    <td className="p-3 text-sm">{sub.email}</td>
                    <td className="p-3 text-sm hidden md:table-cell">{sub.phone || "—"}</td>
                    <td className="p-3 text-sm max-w-xs truncate">{sub.message}</td>
                    <td className="p-3 text-sm text-muted-foreground hidden lg:table-cell">
                      {new Date(sub.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface BillingPlan {
  id: number;
  name: string;
  price: number;
  maxBranches: number;
  maxUsers: number;
  features: string[];
  isActive: boolean;
}

interface SubscriptionData {
  plan: string;
  status: string;
  price: number;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  stripeConfigured?: boolean;
}

function BillingTab({ accessToken }: { accessToken: string }) {
  const { toast } = useToast();
  const headers = { "Authorization": `Bearer ${accessToken}` };

  const subscriptionQuery = useQuery<SubscriptionData>({
    queryKey: ["/api/billing/subscription"],
    queryFn: async () => {
      const res = await fetch("/api/billing/subscription", { headers });
      if (!res.ok) throw new Error("Failed to fetch subscription");
      return res.json();
    },
  });

  const plansQuery = useQuery<BillingPlan[]>({
    queryKey: ["/api/billing/plans"],
    queryFn: async () => {
      const res = await fetch("/api/billing/plans", { headers });
      if (!res.ok) throw new Error("Failed to fetch plans");
      return res.json();
    },
  });

  const branchesQuery = useQuery<Branch[]>({
    queryKey: ["/api/admin/branches", "billing"],
    queryFn: async () => {
      const res = await fetch("/api/admin/branches", { headers });
      if (!res.ok) return [];
      return res.json();
    },
  });

  const usersQuery = useQuery<{ pagination: { total: number } }>({
    queryKey: ["/api/admin/users", "billing"],
    queryFn: async () => {
      const res = await fetch("/api/admin/users?limit=1", { headers });
      if (!res.ok) return { pagination: { total: 0 } };
      return res.json();
    },
  });

  const subscription = subscriptionQuery.data;
  const allPlans = plansQuery.data || [];
  const currentBranches = (branchesQuery.data || []).filter(b => b.isActive).length;
  const currentUsers = usersQuery.data?.pagination?.total || 0;
  const stripeConfigured = subscription?.stripeConfigured ?? false;

  const currentPlan = allPlans.find(p => p.name.toLowerCase() === subscription?.plan?.toLowerCase());
  const maxBranches = currentPlan?.maxBranches ?? 1;
  const maxUsers = currentPlan?.maxUsers ?? 5;

  const statusBadgeColor: Record<string, string> = {
    active: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    past_due: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    cancelled: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  };

  if (subscriptionQuery.isLoading || plansQuery.isLoading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-52" />
          <Skeleton className="h-10 w-36" />
        </div>
        <Card>
          <CardHeader><Skeleton className="h-6 w-32" /></CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-8 w-24" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-5 space-y-3">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-8 w-28" />
                <Skeleton className="h-2 w-full rounded-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Billing & Subscription</h2>
        <div className="relative group">
          <Button
            onClick={() => {
              if (!stripeConfigured) {
                toast({ title: "Stripe Not Configured", description: "Set STRIPE_SECRET_KEY environment variable to enable billing." });
                return;
              }
              toast({ title: "Opening Billing Portal", description: "Redirecting to Stripe..." });
            }}
            variant="outline"
            disabled={!stripeConfigured}
          >
            <CreditCard className="w-4 h-4 mr-2" />
            Manage Billing
          </Button>
          {!stripeConfigured && (
            <div className="absolute right-0 top-full mt-1 px-2 py-1 bg-popover border rounded shadow-md text-xs text-muted-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              Stripe not configured
            </div>
          )}
        </div>
      </div>

      {!stripeConfigured && (
        <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center flex-shrink-0 mt-0.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
              </div>
              <div>
                <p className="font-semibold text-amber-800 dark:text-amber-200 mb-1">Stripe Payment Processing Not Configured</p>
                <p className="text-sm text-amber-700 dark:text-amber-300 mb-3">
                  To enable plan upgrades and payment processing, configure the following environment variables:
                </p>
                <div className="bg-amber-100/50 dark:bg-amber-900/30 rounded-md p-3 font-mono text-xs space-y-1 text-amber-900 dark:text-amber-100">
                  <p>STRIPE_SECRET_KEY=sk_live_...</p>
                  <p>STRIPE_WEBHOOK_SECRET=whsec_... (optional, for webhook verification)</p>
                </div>
                <p className="text-xs text-amber-600 dark:text-amber-400 mt-2">
                  Your current plan and usage data are still tracked. Upgrade buttons will be enabled once Stripe is configured.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {subscription && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Current Plan</span>
              <Badge className={statusBadgeColor[subscription.status] || ""}>
                {subscription.status.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-muted-foreground">Plan</p>
                <p className="text-2xl font-bold capitalize">{subscription.plan}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Price</p>
                <p className="text-2xl font-bold">₹{subscription.price.toLocaleString("en-IN")}<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Current Period</p>
                <p className="text-sm font-medium">
                  {new Date(subscription.currentPeriodStart).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  {" — "}
                  {new Date(subscription.currentPeriodEnd).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div>
        <h3 className="text-lg font-semibold mb-4">Usage Summary</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Branches</span>
                <Building2 className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">
                {currentBranches} <span className="text-sm font-normal text-muted-foreground">/ {maxBranches === -1 ? "Unlimited" : maxBranches} used</span>
              </p>
              {maxBranches > 0 && (
                <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${Math.min(100, (currentBranches / maxBranches) * 100)}%` }} />
                </div>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Users</span>
                <Users className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">
                {currentUsers} <span className="text-sm font-normal text-muted-foreground">/ {maxUsers === -1 ? "Unlimited" : maxUsers} used</span>
              </p>
              {maxUsers > 0 && (
                <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${Math.min(100, (currentUsers / maxUsers) * 100)}%` }} />
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Available Plans</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {allPlans.map((plan) => {
            const isCurrent = plan.name.toLowerCase() === subscription?.plan?.toLowerCase();
            return (
              <Card key={plan.id} className={`relative ${isCurrent ? "border-primary ring-2 ring-primary/20" : ""}`}>
                {isCurrent && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">Current Plan</Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <div className="mt-2">
                    <span className="text-3xl font-bold">₹{plan.price.toLocaleString("en-IN")}</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {plan.maxBranches === -1 ? "Unlimited" : plan.maxBranches} {plan.maxBranches === 1 ? "Branch" : "Branches"} · {plan.maxUsers === -1 ? "Unlimited" : plan.maxUsers} Users
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {isCurrent ? (
                    <Button className="w-full" disabled variant="outline">
                      Current Plan
                    </Button>
                  ) : (
                    <div className="relative group/upgrade">
                      <Button
                        className="w-full"
                        disabled={!stripeConfigured}
                        onClick={() => {
                          if (!stripeConfigured) return;
                          toast({ title: "Upgrading", description: `Initiating upgrade to ${plan.name}...` });
                        }}
                      >
                        {stripeConfigured ? "Upgrade" : "Upgrade (Stripe Required)"}
                      </Button>
                      {!stripeConfigured && (
                        <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1 px-2 py-1 bg-popover border rounded shadow-md text-xs text-muted-foreground whitespace-nowrap opacity-0 group-hover/upgrade:opacity-100 transition-opacity pointer-events-none z-10">
                          Stripe not configured
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface StatsData {
  total: number;
  newToday: number;
  avgScore: number;
  byStatus: Record<string, number>;
}

function DashboardOverview({ accessToken, stats, actionCounts, onNavigateTab }: {
  accessToken: string;
  stats: StatsData | undefined;
  actionCounts: { newLeads: number; overdueFollowUps: number; pendingReviews: number } | undefined;
  onNavigateTab: (tab: TabKey) => void;
}) {
  const auditQuery = useQuery<{ data: AuditLog[] }>({
    queryKey: ["/api/admin/audit-logs", "dashboard"],
    queryFn: async () => {
      const res = await fetch("/api/admin/audit-logs?page=1&limit=5", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-serif font-bold mb-1">Dashboard</h2>
        <p className="text-sm text-muted-foreground">Welcome back. Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card data-testid="card-stat-total">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Leads</p>
                <p className="text-3xl font-bold mt-1">{stats?.total ?? "—"}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600 dark:text-blue-300" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card data-testid="card-stat-today">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">New Today</p>
                <p className="text-3xl font-bold mt-1">{stats?.newToday ?? "—"}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                <UserPlus className="w-5 h-5 text-green-600 dark:text-green-300" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card data-testid="card-stat-score">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Hair Score</p>
                <p className={`text-3xl font-bold mt-1 ${scoreColor(stats?.avgScore ?? null)}`}>{stats?.avgScore ?? "—"}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900 flex items-center justify-center">
                <Activity className="w-5 h-5 text-orange-600 dark:text-orange-300" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card data-testid="card-stat-status">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground mb-2">By Status</p>
            <div className="space-y-1">
              {stats?.byStatus && Object.entries(stats.byStatus).map(([key, val]) => (
                <div key={key} className="flex items-center justify-between text-sm">
                  <Badge variant="outline" className={`text-xs ${statusColors[key] || ""}`}>{key}</Badge>
                  <span className="font-semibold">{val as number}</span>
                </div>
              ))}
              {!stats?.byStatus && <span className="text-muted-foreground">—</span>}
            </div>
          </CardContent>
        </Card>
      </div>

      {actionCounts && (actionCounts.newLeads > 0 || actionCounts.overdueFollowUps > 0 || actionCounts.pendingReviews > 0) && (
        <div>
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Action Required</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {actionCounts.newLeads > 0 && (
              <button onClick={() => onNavigateTab("leads")} className="flex items-center gap-3 p-3 rounded-lg border border-amber-200 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-950/50 transition-colors text-left">
                <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-amber-800 dark:text-amber-200">{actionCounts.newLeads} new lead{actionCounts.newLeads !== 1 ? "s" : ""} awaiting contact</p>
                  <p className="text-xs text-amber-600 dark:text-amber-400">Click to view leads</p>
                </div>
              </button>
            )}
            {actionCounts.overdueFollowUps > 0 && (
              <button onClick={() => onNavigateTab("followups")} className="flex items-center gap-3 p-3 rounded-lg border border-red-200 bg-red-50 dark:bg-red-950/30 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-950/50 transition-colors text-left">
                <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-red-800 dark:text-red-200">{actionCounts.overdueFollowUps} overdue follow-up{actionCounts.overdueFollowUps !== 1 ? "s" : ""}</p>
                  <p className="text-xs text-red-600 dark:text-red-400">Click to view follow-ups</p>
                </div>
              </button>
            )}
            {actionCounts.pendingReviews > 0 && (
              <button onClick={() => onNavigateTab("reviews")} className="flex items-center gap-3 p-3 rounded-lg border border-blue-200 bg-blue-50 dark:bg-blue-950/30 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-950/50 transition-colors text-left">
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center flex-shrink-0">
                  <Stethoscope className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-blue-800 dark:text-blue-200">{actionCounts.pendingReviews} pending doctor review{actionCounts.pendingReviews !== 1 ? "s" : ""}</p>
                  <p className="text-xs text-blue-600 dark:text-blue-400">Click to view reviews</p>
                </div>
              </button>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <Button variant="outline" size="sm" className="justify-start" onClick={() => onNavigateTab("leads")}>
              <Plus className="w-4 h-4 mr-2" /> View Leads
            </Button>
            <Button variant="outline" size="sm" className="justify-start" onClick={() => onNavigateTab("appointments")}>
              <Calendar className="w-4 h-4 mr-2" /> Appointments
            </Button>
            <Button variant="outline" size="sm" className="justify-start" onClick={() => onNavigateTab("reviews")}>
              <Stethoscope className="w-4 h-4 mr-2" /> Reviews
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Recent Activity</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs" onClick={() => onNavigateTab("auditlogs")}>View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            {auditQuery.isLoading ? (
              <div className="space-y-3">
                {[1,2,3].map(i => <Skeleton key={i} className="h-8 w-full" />)}
              </div>
            ) : auditQuery.data?.data && auditQuery.data.data.length > 0 ? (
              <div className="space-y-2">
                {auditQuery.data.data.map((log: AuditLog) => (
                  <div key={log.id} className="flex items-center gap-3 text-sm py-1.5 border-b last:border-0">
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                      <Activity className="w-3 h-3 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">
                        <span className="font-medium">{log.username || log.userId}</span>
                        {" "}
                        <span className="text-muted-foreground">{log.action}</span>
                        {" on "}
                        <span className="text-muted-foreground">{log.tableName}</span>
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0">
                      {new Date(log.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No recent activity</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function AdminDashboard({ accessToken, onLogout }: { accessToken: string; onLogout: () => void }) {
  const jwtPayload = decodeJwtPayload(accessToken);
  const userRole = (jwtPayload.role || "admin") as UserRole;
  const username = jwtPayload.username || "";

  const allowedTabs = ROLE_TAB_ACCESS[userRole] || ROLE_TAB_ACCESS.admin;

  const [activeTab, setActiveTab] = useState<TabKey>("dashboard");
  const [globalBranchId, setGlobalBranchId] = useState("all");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const branchesQuery = useQuery<Branch[]>({
    queryKey: ["/api/admin/branches"],
    queryFn: async () => {
      const res = await fetch("/api/admin/branches", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
  });

  const statsQuery = useQuery<StatsData>({
    queryKey: ["/api/admin/stats"],
    queryFn: async () => {
      const res = await fetch("/api/admin/stats", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed to fetch stats");
      return res.json();
    },
    refetchInterval: 30000,
  });

  const stats = statsQuery.data;

  const actionCountsQuery = useQuery<{ newLeads: number; overdueFollowUps: number; pendingReviews: number }>({
    queryKey: ["/api/admin/action-counts"],
    queryFn: async () => {
      const res = await fetch("/api/admin/action-counts", { headers: { "Authorization": `Bearer ${accessToken}` } });
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    refetchInterval: 60000,
  });

  const actionCounts = actionCountsQuery.data;

  const handleNavClick = (key: TabKey) => {
    setActiveTab(key);
    setSidebarOpen(false);
  };

  const getBadgeCount = (key: TabKey): number | null => {
    if (!actionCounts) return null;
    if (key === "leads" && actionCounts.newLeads > 0) return actionCounts.newLeads;
    if (key === "followups" && actionCounts.overdueFollowUps > 0) return actionCounts.overdueFollowUps;
    if (key === "reviews" && actionCounts.pendingReviews > 0) return actionCounts.pendingReviews;
    return null;
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <BarChart3 className="w-4 h-4 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <h1 className="font-serif text-base font-bold truncate">Roota Admin</h1>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-2 px-2">
        {SIDEBAR_SECTIONS.map((section) => {
          const visibleItems = section.items.filter(item => allowedTabs.includes(item.key));
          if (visibleItems.length === 0) return null;

          return (
            <div key={section.label} className="mb-1">
              <p className="px-3 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                {section.label}
              </p>
              {visibleItems.map((item) => {
                const isActive = activeTab === item.key;
                const badge = getBadgeCount(item.key);
                return (
                  <button
                    key={item.key}
                    onClick={() => handleNavClick(item.key)}
                    data-testid={`tab-${item.key}`}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-150 group relative ${
                      isActive
                        ? "bg-primary/10 text-primary border-l-[3px] border-primary pl-[9px]"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground border-l-[3px] border-transparent pl-[9px]"
                    }`}
                  >
                    <item.icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`} />
                    <span className="truncate">{item.label}</span>
                    {badge !== null && (
                      <span className="ml-auto bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })}
      </nav>

      <div className="border-t p-3">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-primary uppercase">{(username || "U").charAt(0)}</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium truncate">{username}</p>
            <p className="text-[10px] text-muted-foreground capitalize">{userRole.replace(/_/g, " ")}</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground hover:text-foreground" onClick={onLogout} data-testid="button-admin-logout">
          <LogOut className="w-4 h-4 mr-2" /> Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex">
      <aside className="hidden lg:flex w-64 flex-shrink-0 border-r bg-card flex-col fixed top-0 left-0 h-screen z-40">
        {sidebarContent}
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 bg-card border-r shadow-xl flex flex-col">
            <div className="absolute right-2 top-3 z-10">
              <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex-1 lg:ml-64 min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-md border-b">
          <div className="flex items-center justify-between px-4 py-3 md:px-6">
            <div className="flex items-center gap-3">
              <button className="lg:hidden p-1.5 rounded-md hover:bg-muted" onClick={() => setSidebarOpen(true)}>
                <Menu className="w-5 h-5" />
              </button>
              <h2 className="text-lg font-semibold capitalize">{
                activeTab === "dashboard" ? "Dashboard" :
                activeTab === "auditlogs" ? "Audit Logs" :
                activeTab === "followups" ? "Follow-Ups" :
                activeTab === "contacts" ? "Contact Submissions" :
                SIDEBAR_SECTIONS.flatMap(s => s.items).find(i => i.key === activeTab)?.label || activeTab
              }</h2>
            </div>
            <div className="flex items-center gap-3">
              <Select value={globalBranchId} onValueChange={setGlobalBranchId}>
                <SelectTrigger className="w-44 h-8 text-xs" data-testid="select-global-branch">
                  <MapPin className="w-3 h-3 mr-1" />
                  <SelectValue placeholder="All Branches" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Branches</SelectItem>
                  {(branchesQuery.data || []).filter(b => b.isActive).map((b) => (
                    <SelectItem key={b.id} value={String(b.id)}>{b.name} ({b.city})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Badge variant="outline" className="text-xs capitalize hidden sm:inline-flex" data-testid="badge-admin-role">
                {userRole.replace(/_/g, " ")}
              </Badge>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 overflow-auto">
          {activeTab === "dashboard" && <DashboardOverview accessToken={accessToken} stats={stats} actionCounts={actionCounts} onNavigateTab={setActiveTab} />}
          {activeTab === "leads" && <LeadsTab accessToken={accessToken} globalBranchId={globalBranchId} onNavigateTab={setActiveTab} />}
          {activeTab === "appointments" && <AppointmentsTab accessToken={accessToken} globalBranchId={globalBranchId} onNavigateTab={setActiveTab} />}
          {activeTab === "reviews" && <ReviewsTab accessToken={accessToken} />}
          {activeTab === "parcels" && <ParcelsTab accessToken={accessToken} />}
          {activeTab === "analytics" && <AnalyticsTab accessToken={accessToken} globalBranchId={globalBranchId} />}
          {activeTab === "notifications" && <NotificationsTab accessToken={accessToken} />}
          {activeTab === "testimonials" && <TestimonialsTab accessToken={accessToken} />}
          {activeTab === "content" && <ContentTab accessToken={accessToken} />}
          {activeTab === "followups" && <FollowUpsTab accessToken={accessToken} />}
          {activeTab === "users" && <UsersTab accessToken={accessToken} />}
          {activeTab === "auditlogs" && <AuditLogsTab accessToken={accessToken} />}
          {activeTab === "branches" && <BranchesTab accessToken={accessToken} />}
          {activeTab === "contacts" && <ContactSubmissionsTab accessToken={accessToken} />}
          {activeTab === "billing" && <BillingTab accessToken={accessToken} />}
        </main>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [accessToken, setAccessToken] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      return sessionStorage.getItem("accessToken");
    }
    return null;
  });

  const handleLogin = (token: string) => {
    sessionStorage.setItem("accessToken", token);
    setAccessToken(token);
  };

  const handleLogout = () => {
    if (accessToken) {
      fetch("/api/admin/logout", {
        method: "POST",
        headers: { "Authorization": `Bearer ${accessToken}` },
      }).catch(() => {});
    }
    sessionStorage.removeItem("accessToken");
    setAccessToken(null);
  };

  if (!accessToken) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return <AdminDashboard accessToken={accessToken} onLogout={handleLogout} />;
}
