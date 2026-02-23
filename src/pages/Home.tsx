import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  GraduationCap, Shield, Monitor, BookOpen, Users, Award,
  ChevronRight, Star, MapPin, Phone, ArrowRight
} from "lucide-react";
import heroImage from "@/assets/hero-school.jpg";

const facilities = [
  { icon: Shield, title: "NCC Training", desc: "National Cadet Corps training for discipline and leadership" },
  { icon: Monitor, title: "Computer Lab", desc: "Modern computer lab with latest technology" },
  { icon: Users, title: "Expert Faculty", desc: "Experienced and dedicated teaching staff" },
  { icon: BookOpen, title: "NCERT Pattern", desc: "Comprehensive NCERT-based curriculum" },
  { icon: Award, title: "Discipline First", desc: "Strong focus on discipline and character building" },
  { icon: GraduationCap, title: "Nursery to 12th", desc: "Complete education from foundation to senior secondary" },
];

const stats = [
  { value: "1000+", label: "Students Enrolled" },
  { value: "50+", label: "Expert Teachers" },
  { value: "95%", label: "Pass Rate" },
  { value: "15+", label: "Years of Excellence" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <img src={heroImage} alt="B L M Convent School Campus" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 gradient-hero" />
        <div className="container relative z-10 py-20">
          <div className="max-w-2xl animate-fade-in">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 text-gold text-sm font-semibold mb-6 backdrop-blur-sm border border-gold/30">
              <Star className="h-4 w-4" /> Admissions Open 2026–27
            </span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              B L M Convent<br />
              <span className="text-gradient-gold">School & Inter College</span>
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5" /> Virat Nagar, Ahirwan, Kanpur, U.P.
            </p>
            <p className="text-primary-foreground/70 text-base mb-8 max-w-lg">
              Shaping the future through quality education, discipline, and holistic development. NCERT pattern curriculum from Nursery to Class 12.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/admissions">Apply Now <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button variant="outline-light" size="lg" asChild>
                <Link to="/about">Explore School <ChevronRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="gradient-royal py-6">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-primary-foreground">
          {stats.map((s, i) => (
            <div key={i} className="animate-count-up" style={{ animationDelay: `${i * 100}ms` }}>
              <div className="text-3xl md:text-4xl font-heading font-bold">{s.value}</div>
              <div className="text-sm text-primary-foreground/70 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center mb-14">
            <span className="text-sm font-semibold text-secondary uppercase tracking-wider">What We Offer</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-2">Our Key Facilities</h2>
            <div className="w-16 h-1 gradient-gold mx-auto mt-4 rounded-full" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((f, i) => (
              <div
                key={i}
                className="bg-card rounded-xl p-6 shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 border border-border/50 group"
              >
                <div className="h-12 w-12 rounded-lg gradient-royal flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <f.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-primary mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Classes */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-14">
            <span className="text-sm font-semibold text-secondary uppercase tracking-wider">Academic Structure</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-2">Classes We Offer</h2>
            <div className="w-16 h-1 gradient-gold mx-auto mt-4 rounded-full" />
          </div>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { level: "Pre-Primary", classes: "Nursery, LKG, UKG", color: "gradient-gold" },
              { level: "Primary & Middle", classes: "Class 1 to 8", color: "gradient-royal" },
              { level: "Secondary & Sr. Sec.", classes: "Class 9 to 12", color: "gradient-navy" },
            ].map((c, i) => (
              <div key={i} className={`${c.color} rounded-xl p-8 text-center text-primary-foreground shadow-card`}>
                <h3 className="font-heading text-xl font-bold mb-2">{c.level}</h3>
                <p className="text-sm text-primary-foreground/80">{c.classes}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-navy">
        <div className="container text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Begin Your Child's Journey With Us
          </h2>
          <p className="text-primary-foreground/70 max-w-xl mx-auto mb-8">
            Admissions are open for session 2026–27. Secure your child's future with quality education and holistic development.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="hero" size="lg" asChild>
              <Link to="/admissions">Apply for Admission</Link>
            </Button>
            <Button variant="outline-light" size="lg" asChild>
              <Link to="/contact">
                <Phone className="mr-2 h-4 w-4" /> Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
