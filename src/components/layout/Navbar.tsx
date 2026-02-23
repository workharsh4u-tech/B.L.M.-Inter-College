import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Academics", path: "/academics" },
  { label: "Facilities", path: "/facilities" },
  { label: "Admissions", path: "/admissions" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <>
      {/* Top Bar */}
      <div className="gradient-navy text-primary-foreground text-sm py-2 hidden md:block">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> +91 XXXXX XXXXX</span>
            <span className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> info@blmconvent.edu.in</span>
          </div>
          <Link to="/dashboard/admin" className="hover:text-gold transition-colors font-medium">
            ERP Login →
          </Link>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b shadow-elegant">
        <div className="container flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-10 w-10 md:h-12 md:w-12 rounded-full gradient-navy flex items-center justify-center">
              <GraduationCap className="h-6 w-6 md:h-7 md:w-7 text-gold" />
            </div>
            <div className="leading-tight">
              <span className="font-heading font-bold text-base md:text-lg text-primary block">B L M Convent</span>
              <span className="text-xs text-muted-foreground">School & Inter College</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  pathname === l.path
                    ? "text-secondary font-semibold"
                    : "text-foreground/80 hover:text-secondary"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Button variant="hero" size="lg" asChild>
              <Link to="/admissions">Apply Now</Link>
            </Button>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden p-2">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden border-t bg-background p-4 animate-fade-in">
            {navLinks.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                onClick={() => setOpen(false)}
                className={`block px-4 py-3 rounded-md text-sm font-medium ${
                  pathname === l.path ? "text-secondary bg-royal-light" : "text-foreground/80"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-4 px-4">
              <Button variant="hero" className="w-full" asChild>
                <Link to="/admissions" onClick={() => setOpen(false)}>Apply Now</Link>
              </Button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
