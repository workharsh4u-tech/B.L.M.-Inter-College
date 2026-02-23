import { useState } from "react";
import { X } from "lucide-react";

const galleryItems = [
  { title: "School Building", category: "Campus" },
  { title: "Computer Lab", category: "Facilities" },
  { title: "NCC Parade", category: "NCC" },
  { title: "Annual Function", category: "Events" },
  { title: "Sports Day", category: "Sports" },
  { title: "Classroom", category: "Campus" },
  { title: "Library", category: "Facilities" },
  { title: "NCC Camp", category: "NCC" },
  { title: "Science Lab", category: "Facilities" },
  { title: "Republic Day", category: "Events" },
  { title: "Playground", category: "Campus" },
  { title: "Prize Distribution", category: "Events" },
];

const categories = ["All", "Campus", "Facilities", "NCC", "Events", "Sports"];

// Deterministic placeholder colors
const colors = [
  "gradient-navy", "gradient-royal", "gradient-gold",
  "gradient-royal", "gradient-navy", "gradient-gold",
  "gradient-navy", "gradient-royal", "gradient-gold",
  "gradient-royal", "gradient-navy", "gradient-gold",
];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === "All" ? galleryItems : galleryItems.filter((g) => g.category === filter);

  return (
    <>
      <section className="gradient-navy py-20">
        <div className="container text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Gallery</h1>
          <p className="text-primary-foreground/70">Moments that define our school's journey</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === c
                    ? "gradient-royal text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((item, i) => {
              const origIndex = galleryItems.indexOf(item);
              return (
                <div
                  key={origIndex}
                  onClick={() => setLightbox(origIndex)}
                  className="group cursor-pointer rounded-xl overflow-hidden shadow-card border border-border/50 hover:shadow-elegant transition-all duration-300"
                >
                  <div className={`aspect-[4/3] ${colors[origIndex % colors.length]} flex items-center justify-center relative`}>
                    <span className="text-primary-foreground/80 font-heading text-lg font-semibold">{item.title}</span>
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-all duration-300 flex items-center justify-center">
                      <span className="text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
                        Click to Preview
                      </span>
                    </div>
                  </div>
                  <div className="p-3 bg-card">
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.category}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-primary/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <div className="max-w-2xl w-full rounded-xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className={`aspect-video ${colors[lightbox % colors.length]} flex items-center justify-center`}>
              <span className="text-primary-foreground font-heading text-2xl font-bold">{galleryItems[lightbox].title}</span>
            </div>
            <div className="bg-card p-4 flex justify-between items-center">
              <div>
                <p className="font-medium text-foreground">{galleryItems[lightbox].title}</p>
                <p className="text-sm text-muted-foreground">{galleryItems[lightbox].category}</p>
              </div>
              <button onClick={() => setLightbox(null)} className="p-2 rounded-full hover:bg-muted transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
