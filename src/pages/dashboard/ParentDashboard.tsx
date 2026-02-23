import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  CreditCard, ClipboardCheck, FileText, Bell, BookOpen, User,
  CheckCircle, Clock
} from "lucide-react";

const quickStats = [
  { icon: CreditCard, label: "Fee Status", value: "₹35,000 Paid", sub: "₹5,000 pending", color: "gradient-royal" },
  { icon: ClipboardCheck, label: "Attendance", value: "92.5%", sub: "This month", color: "gradient-gold" },
  { icon: FileText, label: "Last Exam", value: "82%", sub: "Half Yearly", color: "gradient-navy" },
];

const notices = [
  { title: "PTM on 25th February", date: "Feb 20", type: "Important" },
  { title: "Annual Function Rehearsal", date: "Feb 22", type: "Event" },
  { title: "Winter Uniform from March", date: "Feb 18", type: "General" },
];

const homework = [
  { subject: "Mathematics", topic: "Chapter 8 - Quadratic Equations", due: "Feb 24", status: "Pending" },
  { subject: "English", topic: "Essay Writing - My School", due: "Feb 23", status: "Submitted" },
  { subject: "Science", topic: "Lab Report - Photosynthesis", due: "Feb 25", status: "Pending" },
];

export default function ParentDashboard() {
  return (
    <DashboardLayout role="parent">
      <div className="space-y-8">
        {/* Student Info */}
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border/50 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="h-14 w-14 rounded-full gradient-navy flex items-center justify-center">
            <User className="h-7 w-7 text-gold" />
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-foreground">Aarav Sharma</h2>
            <p className="text-sm text-muted-foreground">Class 10-A | Roll No. 15 | ID: BLM001</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-4">
          {quickStats.map((s, i) => (
            <div key={i} className="bg-card rounded-xl p-5 shadow-sm border border-border/50">
              <div className={`h-10 w-10 rounded-lg ${s.color} flex items-center justify-center mb-3`}>
                <s.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="text-xl font-bold text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Notices */}
          <div className="bg-card rounded-xl p-6 shadow-sm border border-border/50">
            <div className="flex items-center gap-2 mb-5">
              <Bell className="h-5 w-5 text-secondary" />
              <h3 className="font-heading font-semibold text-foreground">Notices</h3>
            </div>
            <div className="space-y-3">
              {notices.map((n, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="text-sm font-medium text-foreground">{n.title}</p>
                    <p className="text-xs text-muted-foreground">{n.date}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    n.type === "Important" ? "bg-destructive/10 text-destructive" :
                    n.type === "Event" ? "bg-royal-light text-secondary" :
                    "bg-muted text-muted-foreground"
                  }`}>{n.type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Homework */}
          <div className="bg-card rounded-xl p-6 shadow-sm border border-border/50">
            <div className="flex items-center gap-2 mb-5">
              <BookOpen className="h-5 w-5 text-secondary" />
              <h3 className="font-heading font-semibold text-foreground">Homework</h3>
            </div>
            <div className="space-y-3">
              {homework.map((h, i) => (
                <div key={i} className="p-3 rounded-lg bg-muted/50">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-sm font-medium text-foreground">{h.subject}</span>
                    <span className={`flex items-center gap-1 text-xs font-medium ${
                      h.status === "Submitted" ? "text-green-600" : "text-accent"
                    }`}>
                      {h.status === "Submitted" ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                      {h.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{h.topic}</p>
                  <p className="text-xs text-muted-foreground mt-1">Due: {h.due}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
