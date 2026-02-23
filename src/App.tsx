import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PublicLayout from "@/components/layout/PublicLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Academics from "./pages/Academics";
import Facilities from "./pages/Facilities";
import Admissions from "./pages/Admissions";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import StudentManagement from "./pages/dashboard/StudentManagement";
import FeeManagement from "./pages/dashboard/FeeManagement";
import ParentDashboard from "./pages/dashboard/ParentDashboard";
import TeacherDashboard from "./pages/dashboard/TeacherDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const PublicPage = ({ children }: { children: React.ReactNode }) => (
  <PublicLayout>{children}</PublicLayout>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<PublicPage><Home /></PublicPage>} />
          <Route path="/about" element={<PublicPage><About /></PublicPage>} />
          <Route path="/academics" element={<PublicPage><Academics /></PublicPage>} />
          <Route path="/facilities" element={<PublicPage><Facilities /></PublicPage>} />
          <Route path="/admissions" element={<PublicPage><Admissions /></PublicPage>} />
          <Route path="/gallery" element={<PublicPage><Gallery /></PublicPage>} />
          <Route path="/contact" element={<PublicPage><Contact /></PublicPage>} />

          {/* Dashboard - Admin */}
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/dashboard/admin/students" element={<StudentManagement />} />
          <Route path="/dashboard/admin/fees" element={<FeeManagement />} />
          {/* Dashboard - Teacher */}
          <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
          {/* Dashboard - Parent */}
          <Route path="/dashboard/parent" element={<ParentDashboard />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
