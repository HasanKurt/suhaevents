import { useState } from "react";
import { Link } from "react-router-dom";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import { X } from "lucide-react";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";
import heroImage from "@/assets/hero-event.jpg";
import weddingImage from "@/assets/wedding-service.jpg";
import corporateImage from "@/assets/corporate-service.jpg";

const allImages = [
  { src: portfolio1, category: "Events", alt: "Outdoor evening event" },
  { src: heroImage, category: "Weddings", alt: "Wedding table setting" },
  { src: portfolio2, category: "Details", alt: "Gold cutlery detail" },
  { src: portfolio3, category: "Details", alt: "Floral centerpiece" },
  { src: weddingImage, category: "Weddings", alt: "Wedding ceremony" },
  { src: portfolio4, category: "Events", alt: "Grand venue entrance" },
  { src: portfolio5, category: "Details", alt: "Champagne toast" },
  { src: corporateImage, category: "Corporate", alt: "Corporate gala" },
  { src: portfolio6, category: "Events", alt: "Outdoor lounge" },
];

const categories = ["All", "Weddings", "Events", "Corporate", "Details"];

const Portfolio = () => {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = filter === "All" ? allImages : allImages.filter((img) => img.category === filter);

  return (
    <main>
      {/* Header */}
      <section className="pt-32 pb-12 section-padding text-center">
        <ScrollFadeIn>
          <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Our Work</p>
          <h1 className="heading-xl text-foreground mb-6">Portfolio</h1>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            A glimpse into the moments we've helped create — each one unique, each one unforgettable.
          </p>
        </ScrollFadeIn>
      </section>

      {/* Filter */}
      <div className="flex justify-center gap-4 mb-12 px-6 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`font-body text-sm tracking-wider uppercase px-4 py-2 transition-all duration-300 ${
              filter === cat
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-primary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery - Masonry-style */}
      <section className="px-6 md:px-12 lg:px-24 pb-20">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 max-w-7xl mx-auto">
          {filtered.map((img, i) => (
            <ScrollFadeIn key={`${img.src}-${i}`} delay={i * 80}>
              <div
                className="mb-4 overflow-hidden cursor-pointer group break-inside-avoid"
                onClick={() => setLightbox(img.src)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-primary-foreground hover:opacity-70 transition-opacity"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
          >
            <X size={32} />
          </button>
          <img
            src={lightbox}
            alt="Portfolio full view"
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* CTA */}
      <section className="section-padding bg-primary text-primary-foreground text-center">
        <ScrollFadeIn>
          <h2 className="heading-lg mb-6">Love What You See?</h2>
          <p className="body-lg opacity-80 mb-10 max-w-xl mx-auto">
            Let us create something equally magical for you.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-background text-foreground font-body text-sm tracking-wider uppercase px-10 py-4 hover:opacity-90 transition-opacity duration-300"
          >
            Start Planning
          </Link>
        </ScrollFadeIn>
      </section>
    </main>
  );
};

export default Portfolio;
