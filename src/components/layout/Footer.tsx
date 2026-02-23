import { Link } from "react-router-dom";
import { GraduationCap, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="gradient-navy text-primary-foreground">
      <div className="container py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-full bg-gold/20 flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-gold" />
              </div>
              <div>
                <span className="font-heading font-bold text-lg block">B L M Convent</span>
                <span className="text-sm text-primary-foreground/60">School & Inter College</span>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Nurturing young minds with quality education, discipline, and values since establishment. NCERT pattern curriculum from Nursery to 12th.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/70">
              {[
                { label: "About Us", path: "/about" },
                { label: "Academics", path: "/academics" },
                { label: "Admissions", path: "/admissions" },
                { label: "Facilities", path: "/facilities" },
                { label: "Gallery", path: "/gallery" },
                { label: "Contact", path: "/contact" },
              ].map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="hover:text-gold transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-gold mb-4">ERP Access</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/70">
              <li><Link to="/dashboard/admin" className="hover:text-gold transition-colors">Admin Panel</Link></li>
              <li><Link to="/dashboard/parent" className="hover:text-gold transition-colors">Parent Portal</Link></li>
              <li><Link to="/dashboard/teacher" className="hover:text-gold transition-colors">Teacher Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-gold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-gold" />
                Virat Nagar, Ahirwan, Kanpur, Uttar Pradesh
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                +91 XXXXX XXXXX
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                info@blmconvent.edu.in
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center text-sm text-primary-foreground/50">
          © {new Date().getFullYear()} B L M Convent School & Inter College. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
