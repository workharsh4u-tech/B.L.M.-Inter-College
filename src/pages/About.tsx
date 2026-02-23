import { Eye, Target, BookOpen, Heart, Award, Users } from "lucide-react";

const values = [
  { icon: BookOpen, title: "Academic Excellence", desc: "Commitment to highest educational standards" },
  { icon: Heart, title: "Character Building", desc: "Developing ethical and moral values" },
  { icon: Award, title: "Discipline", desc: "Structured environment for focused growth" },
  { icon: Users, title: "Inclusive Education", desc: "Equal opportunity for all students" },
];

const timeline = [
  { year: "Established", desc: "Founded with a vision to provide quality education in Kanpur" },
  { year: "Growth", desc: "Expanded to include classes up to 12th with NCC training" },
  { year: "Today", desc: "A trusted institution serving 1000+ students with modern facilities" },
  { year: "Future", desc: "Aiming to be a benchmark school in Uttar Pradesh" },
];

export default function About() {
  return (
    <>
      {/* Banner */}
      <section className="gradient-navy py-20">
        <div className="container text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">About Our School</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">Dedicated to nurturing young minds through quality education, discipline, and holistic development.</p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20">
        <div className="container grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-card rounded-xl p-8 shadow-card border border-border/50">
            <div className="h-12 w-12 rounded-lg gradient-royal flex items-center justify-center mb-4">
              <Eye className="h-6 w-6 text-primary-foreground" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-primary mb-3">Our Vision</h2>
            <p className="text-muted-foreground leading-relaxed">
              To be a premier educational institution that inspires academic excellence, instills strong values, and prepares students to become responsible global citizens.
            </p>
          </div>
          <div className="bg-card rounded-xl p-8 shadow-card border border-border/50">
            <div className="h-12 w-12 rounded-lg gradient-gold flex items-center justify-center mb-4">
              <Target className="h-6 w-6 text-primary-foreground" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-primary mb-3">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              To provide comprehensive education following NCERT patterns, fostering intellectual growth, discipline, and leadership through programs like NCC training.
            </p>
          </div>
        </div>
      </section>

      {/* Principal Message */}
      <section className="py-20 bg-muted/50">
        <div className="container max-w-4xl mx-auto">
          <div className="bg-card rounded-xl p-10 shadow-card border border-border/50">
            <h2 className="font-heading text-2xl font-bold text-primary mb-6 text-center">Principal's Message</h2>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-32 h-32 rounded-xl gradient-navy shrink-0 flex items-center justify-center mx-auto md:mx-0">
                <Users className="h-12 w-12 text-gold" />
              </div>
              <div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  "At B L M Convent School & Inter College, we believe every child carries the potential to achieve greatness. Our dedicated team works tirelessly to create an environment where academic excellence meets character building."
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  "With a strong NCERT-based curriculum and programs like NCC, we prepare our students not just for examinations but for life. Welcome to our family."
                </p>
                <p className="font-heading font-semibold text-primary mt-4">— The Principal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container max-w-3xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">Our Journey</h2>
          <div className="space-y-8">
            {timeline.map((t, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="shrink-0 w-20 text-right">
                  <span className="font-heading font-bold text-secondary text-sm">{t.year}</span>
                </div>
                <div className="relative">
                  <div className="h-4 w-4 rounded-full gradient-gold mt-1" />
                  {i < timeline.length - 1 && <div className="absolute top-5 left-1.5 w-0.5 h-full bg-border" />}
                </div>
                <p className="text-muted-foreground pb-8">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {values.map((v, i) => (
              <div key={i} className="bg-card rounded-xl p-6 text-center shadow-card border border-border/50">
                <div className="h-12 w-12 rounded-full gradient-royal flex items-center justify-center mx-auto mb-4">
                  <v.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-semibold text-primary mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
