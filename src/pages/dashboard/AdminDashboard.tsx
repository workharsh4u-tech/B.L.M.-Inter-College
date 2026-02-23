import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  Users, GraduationCap, CreditCard, ClipboardCheck, Bell,
  TrendingUp, ArrowUpRight, ArrowDownRight
} from "lucide-react";

const stats = [
  { icon: Users, label: "Total Students", value: "1,247", change: "+12%", up: true, color: "gradient-royal" },
  { icon: CreditCard, label: "Fees Collected", value: "₹24.5L", change: "+8%", up: true, color: "gradient-gold" },
  { icon: CreditCard, label: "Pending Fees", value: "₹3.2L", change: "-5%", up: false, color: "gradient-navy" },
  { icon: ClipboardCheck, label: "Attendance Today", value: "94.2%", change: "+1.5%", up: true, color: "gradient-royal" },
];

const notices = [
  { title: "Annual Function Rehearsal", date: "Feb 20, 2026", priority: "high" },
  { title: "PTM Scheduled for Class 10", date: "Feb 25, 2026", priority: "medium" },
  { title: "NCC Camp Registration Open", date: "Mar 01, 2026", priority: "low" },
  { title: "Half Yearly Report Cards Ready", date: "Mar 05, 2026", priority: "medium" },
];

const recentAdmissions = [
  { name: "Aarav Sharma", class: "Class 1", date: "Feb 18, 2026", status: "Confirmed" },
  { name: "Priya Gupta", class: "Nursery", date: "Feb 17, 2026", status: "Pending" },
  { name: "Rahul Singh", class: "Class 6", date: "Feb 16, 2026", status: "Confirmed" },
  { name: "Ananya Verma", class: "Class 9", date: "Feb 15, 2026", status: "Review" },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-8">
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground">Dashboard Overview</h2>
          <p className="text-sm text-muted-foreground mt-1">Welcome back! Here's what's happening at your school today.</p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="bg-card rounded-xl p-5 shadow-sm border border-border/50">
              <div className="flex justify-between items-start mb-3">
                <div className={`h-10 w-10 rounded-lg ${s.color} flex items-center justify-center`}>
                  <s.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className={`text-xs font-medium flex items-center gap-0.5 ${s.up ? "text-green-600" : "text-destructive"}`}>
                  {s.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {s.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Chart Placeholder */}
          <div className="bg-card rounded-xl p-6 shadow-sm border border-border/50">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-heading font-semibold text-foreground">Fee Collection Trend</h3>
              <TrendingUp className="h-5 w-5 text-secondary" />
            </div>
            <div className="h-48 gradient-royal/5 rounded-lg flex items-center justify-center border border-border/30">
              <div className="text-center text-muted-foreground">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 text-secondary" />
                <p className="text-sm">Analytics Chart</p>
                <p className="text-xs">Monthly fee collection data</p>
              </div>
            </div>
          </div>

          {/* Notices */}
          <div className="bg-card rounded-xl p-6 shadow-sm border border-border/50">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-heading font-semibold text-foreground">Recent Notices</h3>
              <Bell className="h-5 w-5 text-secondary" />
            </div>
            <div className="space-y-3">
              {notices.map((n, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${
                      n.priority === "high" ? "bg-destructive" : n.priority === "medium" ? "bg-accent" : "bg-secondary"
                    }`} />
                    <div>
                      <p className="text-sm font-medium text-foreground">{n.title}</p>
                      <p className="text-xs text-muted-foreground">{n.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Admissions Table */}
        <div className="bg-card rounded-xl p-6 shadow-sm border border-border/50">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-heading font-semibold text-foreground">Recent Admissions</h3>
            <GraduationCap className="h-5 w-5 text-secondary" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Student</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Class</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentAdmissions.map((a, i) => (
                  <tr key={i} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium text-foreground">{a.name}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{a.class}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{a.date}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        a.status === "Confirmed" ? "bg-green-100 text-green-700" :
                        a.status === "Pending" ? "bg-gold-light text-accent" :
                        "bg-royal-light text-secondary"
                      }`}>
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
