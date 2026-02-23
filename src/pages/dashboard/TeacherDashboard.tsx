import DashboardLayout from "@/components/layout/DashboardLayout";
import { Users, ClipboardCheck, BookOpen, Bell, CheckCircle, Clock } from "lucide-react";

const stats = [
  { icon: Users, label: "My Classes", value: "4", color: "gradient-royal" },
  { icon: ClipboardCheck, label: "Attendance Marked", value: "3/4", color: "gradient-gold" },
  { icon: BookOpen, label: "Homework Assigned", value: "6", color: "gradient-navy" },
];

const classes = [
  { name: "Class 10-A", subject: "Mathematics", time: "8:00 AM", attendance: "Done" },
  { name: "Class 8-B", subject: "Mathematics", time: "9:00 AM", attendance: "Done" },
  { name: "Class 12-A", subject: "Mathematics", time: "10:30 AM", attendance: "Done" },
  { name: "Class 6-C", subject: "Mathematics", time: "12:00 PM", attendance: "Pending" },
];

export default function TeacherDashboard() {
  return (
    <DashboardLayout role="teacher">
      <div className="space-y-8">
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground">Teacher Dashboard</h2>
          <p className="text-sm text-muted-foreground mt-1">Good morning! Here's your schedule for today.</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="bg-card rounded-xl p-5 shadow-sm border border-border/50">
              <div className={`h-10 w-10 rounded-lg ${s.color} flex items-center justify-center mb-3`}>
                <s.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-xl p-6 shadow-sm border border-border/50">
          <h3 className="font-heading font-semibold text-foreground mb-5">Today's Classes</h3>
          <div className="space-y-3">
            {classes.map((c, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-secondary w-20">{c.time}</span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.subject}</p>
                  </div>
                </div>
                <span className={`flex items-center gap-1 text-xs font-medium ${
                  c.attendance === "Done" ? "text-green-600" : "text-accent"
                }`}>
                  {c.attendance === "Done" ? <CheckCircle className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
                  {c.attendance}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
