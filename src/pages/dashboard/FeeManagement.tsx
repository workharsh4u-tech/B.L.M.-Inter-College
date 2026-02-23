import DashboardLayout from "@/components/layout/DashboardLayout";
import { CreditCard, ArrowUpRight, IndianRupee, Clock, CheckCircle } from "lucide-react";

const feeSummary = [
  { icon: IndianRupee, label: "Total Fees", value: "₹45,00,000", color: "gradient-navy" },
  { icon: CheckCircle, label: "Collected", value: "₹38,50,000", color: "gradient-royal" },
  { icon: Clock, label: "Pending", value: "₹6,50,000", color: "gradient-gold" },
];

const feeRecords = [
  { student: "Aarav Sharma", class: "10-A", total: "₹35,000", paid: "₹35,000", due: "₹0", status: "Paid" },
  { student: "Priya Gupta", class: "8-B", total: "₹30,000", paid: "₹20,000", due: "₹10,000", status: "Partial" },
  { student: "Rahul Singh", class: "12-A", total: "₹40,000", paid: "₹40,000", due: "₹0", status: "Paid" },
  { student: "Ananya Verma", class: "6-C", total: "₹28,000", paid: "₹0", due: "₹28,000", status: "Unpaid" },
  { student: "Karan Patel", class: "9-A", total: "₹32,000", paid: "₹16,000", due: "₹16,000", status: "Partial" },
];

export default function FeeManagement() {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        <h2 className="font-heading text-2xl font-bold text-foreground">Fee Management</h2>

        <div className="grid sm:grid-cols-3 gap-4">
          {feeSummary.map((s, i) => (
            <div key={i} className="bg-card rounded-xl p-5 shadow-sm border border-border/50">
              <div className={`h-10 w-10 rounded-lg ${s.color} flex items-center justify-center mb-3`}>
                <s.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-xl shadow-sm border border-border/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  {["Student", "Class", "Total Fee", "Paid", "Due", "Status"].map((h) => (
                    <th key={h} className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {feeRecords.map((r, i) => (
                  <tr key={i} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium text-foreground">{r.student}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{r.class}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{r.total}</td>
                    <td className="py-3 px-4 text-sm text-green-600 font-medium">{r.paid}</td>
                    <td className="py-3 px-4 text-sm text-destructive font-medium">{r.due}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        r.status === "Paid" ? "bg-green-100 text-green-700" :
                        r.status === "Partial" ? "bg-gold-light text-accent" :
                        "bg-destructive/10 text-destructive"
                      }`}>{r.status}</span>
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
