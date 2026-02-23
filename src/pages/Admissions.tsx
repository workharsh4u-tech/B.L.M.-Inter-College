import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ClipboardList, FileText, UserPlus, CheckCircle, ArrowRight, Star } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "Inquiry", desc: "Fill out the admission inquiry form or visit the school office." },
  { icon: FileText, title: "Submit Documents", desc: "Provide required documents including birth certificate and previous records." },
  { icon: UserPlus, title: "Registration", desc: "Complete the registration process and pay the registration fee." },
  { icon: CheckCircle, title: "Confirmation", desc: "Receive admission confirmation and class assignment." },
];

const documents = [
  "Birth Certificate",
  "Aadhaar Card (Student & Parent)",
  "Previous Class Marksheet",
  "Transfer Certificate (TC)",
  "4 Passport Size Photos",
  "Address Proof",
  "Caste Certificate (if applicable)",
  "Medical Fitness Certificate",
];

export default function Admissions() {
  return (
    <>
      {/* Banner */}
      <section className="gradient-navy py-20">
        <div className="container text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 text-gold text-sm font-semibold mb-6 border border-gold/30">
            <Star className="h-4 w-4" /> Session 2026–27
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Admissions Open</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">Join B L M Convent School & Inter College for a journey of academic excellence and holistic growth.</p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20">
        <div className="container max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">Admission Process</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={i} className="text-center">
                <div className="h-14 w-14 rounded-full gradient-royal flex items-center justify-center mx-auto mb-4 relative">
                  <s.icon className="h-7 w-7 text-primary-foreground" />
                  <span className="absolute -top-2 -right-2 h-6 w-6 rounded-full gradient-gold text-xs font-bold flex items-center justify-center text-primary-foreground">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-primary mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="py-20 bg-muted/50">
        <div className="container max-w-3xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">Required Documents</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {documents.map((d, i) => (
              <div key={i} className="flex items-center gap-3 bg-card rounded-lg p-4 shadow-sm border border-border/50">
                <CheckCircle className="h-5 w-5 text-secondary shrink-0" />
                <span className="text-sm text-foreground">{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-20">
        <div className="container max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-primary text-center mb-8">Admission Inquiry</h2>
          <form className="bg-card rounded-xl p-8 shadow-card border border-border/50 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Student Name</label>
                <input className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Full name" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Class Applying For</label>
                <select className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  <option>Select Class</option>
                  <option>Nursery</option><option>LKG</option><option>UKG</option>
                  {Array.from({ length: 12 }, (_, i) => <option key={i}>Class {i + 1}</option>)}
                </select>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Parent/Guardian Name</label>
                <input className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Full name" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Phone Number</label>
                <input className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="+91" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Message (Optional)</label>
              <textarea className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring h-24 resize-none" placeholder="Any additional information..." />
            </div>
            <Button variant="hero" size="lg" className="w-full">
              Submit Inquiry <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}
