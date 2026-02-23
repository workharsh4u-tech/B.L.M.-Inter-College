import DashboardLayout from "@/components/layout/DashboardLayout";
import { Search, Plus, Filter, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const students = [
  { id: "BLM001", name: "Aarav Sharma", class: "10-A", father: "Rajesh Sharma", phone: "9876543210", status: "Active" },
  { id: "BLM002", name: "Priya Gupta", class: "8-B", father: "Sunil Gupta", phone: "9876543211", status: "Active" },
  { id: "BLM003", name: "Rahul Singh", class: "12-A", father: "Vijay Singh", phone: "9876543212", status: "Active" },
  { id: "BLM004", name: "Ananya Verma", class: "6-C", father: "Amit Verma", phone: "9876543213", status: "Inactive" },
  { id: "BLM005", name: "Karan Patel", class: "9-A", father: "Dinesh Patel", phone: "9876543214", status: "Active" },
  { id: "BLM006", name: "Sneha Yadav", class: "11-B", father: "Ravi Yadav", phone: "9876543215", status: "Active" },
];

export default function StudentManagement() {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground">Student Management</h2>
            <p className="text-sm text-muted-foreground mt-1">Manage all enrolled students</p>
          </div>
          <Button variant="royal">
            <Plus className="mr-2 h-4 w-4" /> Add Student
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Search students..." />
          </div>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" /> Filter
          </Button>
        </div>

        <div className="bg-card rounded-xl shadow-sm border border-border/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">ID</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Class</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Father's Name</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Phone</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider"></th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 text-sm font-mono text-muted-foreground">{s.id}</td>
                    <td className="py-3 px-4 text-sm font-medium text-foreground">{s.name}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{s.class}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{s.father}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{s.phone}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        s.status === "Active" ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"
                      }`}>{s.status}</span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="p-1 rounded hover:bg-muted"><MoreHorizontal className="h-4 w-4 text-muted-foreground" /></button>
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
