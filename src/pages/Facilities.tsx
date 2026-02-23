import { Shield, Monitor, BookOpen, TreePine, Tv, Library } from "lucide-react";

const facilities = [
  {
    icon: Shield,
    title: "NCC Training",
    desc: "Our NCC (National Cadet Corps) program develops discipline, leadership, and patriotism among students. Regular parades, camps, and training sessions build character.",
  },
  {
    icon: Monitor,
    title: "Computer Lab",
    desc: "State-of-the-art computer laboratory equipped with modern systems and internet connectivity for practical learning and digital literacy.",
  },
  {
    icon: Library,
    title: "Library",
    desc: "Extensive library with a vast collection of textbooks, reference materials, journals, and periodicals to support academic research.",
  },
  {
    icon: TreePine,
    title: "Playground",
    desc: "Spacious playground for sports and physical education. Facilities for cricket, football, athletics, and other outdoor activities.",
  },
  {
    icon: Tv,
    title: "Smart Classrooms",
    desc: "Interactive smart classrooms with digital boards and audio-visual aids for engaging and effective teaching methodology.",
  },
  {
    icon: BookOpen,
    title: "Science Labs",
    desc: "Well-equipped physics, chemistry, and biology laboratories for hands-on experiments and practical learning experience.",
  },
];

export default function Facilities() {
  return (
    <>
      <section className="gradient-navy py-20">
        <div className="container text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Our Facilities</h1>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto">World-class infrastructure and resources to support holistic education and all-round development.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((f, i) => (
              <div
                key={i}
                className="group bg-card rounded-xl overflow-hidden shadow-card border border-border/50 hover:shadow-elegant transition-all duration-300 hover:-translate-y-1"
              >
                <div className="gradient-royal p-6 flex items-center gap-4 group-hover:opacity-90 transition-opacity">
                  <div className="h-14 w-14 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                    <f.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-primary-foreground">{f.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
