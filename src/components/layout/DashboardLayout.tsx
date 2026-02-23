import { useState, ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Users, GraduationCap, CreditCard, ClipboardCheck,
  FileText, Bell, UserPlus, BarChart3, BookOpen, Upload, ChevronLeft,
  ChevronRight, LogOut, Settings, Menu
} from "lucide-react";

type Role = "admin" | "teacher" | "parent";

interface NavItem {
  icon: typeof LayoutDashboard;
  label: string;
  path: string;
}

const navMap: Record<Role, NavItem[]> = {
  admin: [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard/admin" },
    { icon: Users, label: "Students", path: "/dashboard/admin/students" },
    { icon: GraduationCap, label: "Teachers", path: "/dashboard/admin/teachers" },
    { icon: BookOpen, label: "Classes", path: "/dashboard/admin/classes" },
    { icon: CreditCard, label: "Fees", path: "/dashboard/admin/fees" },
    { icon: ClipboardCheck, label: "Attendance", path: "/dashboard/admin/attendance" },
    { icon: FileText, label: "Exams & Results", path: "/dashboard/admin/exams" },
    { icon: Bell, label: "Notices", path: "/dashboard/admin/notices" },
    { icon: UserPlus, label: "Admissions", path: "/dashboard/admin/admissions" },
    { icon: BarChart3, label: "Reports", path: "/dashboard/admin/reports" },
  ],
  teacher: [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard/teacher" },
    { icon: ClipboardCheck, label: "Attendance", path: "/dashboard/teacher/attendance" },
    { icon: Upload, label: "Homework", path: "/dashboard/teacher/homework" },
    { icon: FileText, label: "Results", path: "/dashboard/teacher/results" },
    { icon: Bell, label: "Announcements", path: "/dashboard/teacher/announcements" },
  ],
  parent: [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard/parent" },
    { icon: CreditCard, label: "Fee Status", path: "/dashboard/parent/fees" },
    { icon: ClipboardCheck, label: "Attendance", path: "/dashboard/parent/attendance" },
    { icon: FileText, label: "Results", path: "/dashboard/parent/results" },
    { icon: Bell, label: "Notices", path: "/dashboard/parent/notices" },
    { icon: BookOpen, label: "Homework", path: "/dashboard/parent/homework" },
    { icon: Settings, label: "Profile", path: "/dashboard/parent/profile" },
  ],
};

interface Props {
  role: Role;
  children: ReactNode;
}

export default function DashboardLayout({ role, children }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const items = navMap[role];
  const roleLabel = role === "admin" ? "Admin Panel" : role === "teacher" ? "Teacher Panel" : "Parent Portal";

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-sidebar-primary flex items-center justify-center shrink-0">
          <GraduationCap className="h-5 w-5 text-sidebar-primary-foreground" />
        </div>
        {!collapsed && (
          <div className="leading-tight overflow-hidden">
            <span className="font-heading font-bold text-sm text-sidebar-foreground block truncate">BLM Convent</span>
            <span className="text-xs text-sidebar-foreground/60 truncate">{roleLabel}</span>
          </div>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {items.map((item) => {
          const active = pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-sidebar-border space-y-1">
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent transition-colors"
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {!collapsed && <span>Back to Website</span>}
        </Link>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex bg-muted/30">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 ${
          collapsed ? "w-16" : "w-64"
        }`}
      >
        <SidebarContent />
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-3 border-t border-sidebar-border text-sidebar-foreground/50 hover:text-sidebar-foreground flex justify-center"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-sidebar flex flex-col animate-slide-in-left">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4 lg:px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-muted">
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-heading font-semibold text-lg text-foreground">{roleLabel}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-muted">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive" />
            </button>
            <div className="h-8 w-8 rounded-full gradient-royal flex items-center justify-center text-primary-foreground text-xs font-bold">
              A
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
