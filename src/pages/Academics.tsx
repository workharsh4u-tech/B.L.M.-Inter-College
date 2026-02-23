import { BookOpen, FlaskConical, Palette, Calculator, Calendar } from "lucide-react";

const classes = [
  { group: "Pre-Primary", items: ["Nursery", "LKG", "UKG"], color: "gradient-gold" },
  { group: "Primary", items: ["Class 1", "Class 2", "Class 3", "Class 4", "Class 5"], color: "gradient-royal" },
  { group: "Middle", items: ["Class 6", "Class 7", "Class 8"], color: "gradient-royal" },
  { group: "Secondary", items: ["Class 9", "Class 10"], color: "gradient-navy" },
  { group: "Senior Secondary", items: ["Class 11", "Class 12"], color: "gradient-navy" },
];

const streams = [
  { icon: FlaskConical, title: "Science", subjects: "Physics, Chemistry, Biology/Maths, English" },
  { icon: Calculator, title: "Commerce", subjects: "Accountancy, Business Studies, Economics, English" },
  { icon: Palette, title: "Arts", subjects: "Hindi, History, Political Science, Geography, English" },
];

const calendarItems = [
  { month: "April", event: "New Session Begins" },
  { month: "July", event: "First Unit Test" },
  { month: "September", event: "Half Yearly Exams" },
  { month: "October", event: "Sports Day" },
  { month: "January", event: "Annual Function" },
  { month: "March", event: "Final Examinations" },
];

export default function Academics() {
  return (
    <>
      <section className="gradient-navy py-20">
        <div className="container text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Academics</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">Comprehensive NCERT-based curriculum designed for academic excellence and holistic development.</p>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-20">
        <div className="container max-w-4xl mx-auto text-center">
          <div className="inline-flex h-14 w-14 rounded-lg gradient-royal items-center justify-center mb-6">
            <BookOpen className="h-7 w-7 text-primary-foreground" />
          </div>
          <h2 className="font-heading text-3xl font-bold text-primary mb-4">NCERT Pattern Curriculum</h2>
          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Our curriculum follows the NCERT pattern, ensuring a standardized, high-quality education. We focus on conceptual understanding, practical learning, and skill development.
          </p>
        </div>
      </section>

      {/* Class Structure */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">Class Structure</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {classes.map((c, i) => (
              <div key={i} className="bg-card rounded-xl p-6 shadow-card border border-border/50">
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold text-primary-foreground ${c.color} mb-4`}>
                  {c.group}
                </div>
                <div className="flex flex-wrap gap-2">
                  {c.items.map((item) => (
                    <span key={item} className="px-3 py-1.5 rounded-md bg-muted text-sm text-foreground">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Streams */}
      <section className="py-20">
        <div className="container">
          <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">Streams (Class 11–12)</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {streams.map((s, i) => (
              <div key={i} className="bg-card rounded-xl p-6 shadow-card border border-border/50 text-center">
                <div className="h-12 w-12 rounded-full gradient-gold flex items-center justify-center mx-auto mb-4">
                  <s.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-primary mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.subjects}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendar */}
      <section className="py-20 bg-muted/50">
        <div className="container max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-12">
            <Calendar className="h-6 w-6 text-secondary" />
            <h2 className="font-heading text-3xl font-bold text-primary">Academic Calendar</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {calendarItems.map((c, i) => (
              <div key={i} className="flex items-center gap-4 bg-card rounded-lg p-4 shadow-sm border border-border/50">
                <span className="font-heading font-bold text-secondary w-20 shrink-0">{c.month}</span>
                <span className="text-sm text-muted-foreground">{c.event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
