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
  { src: portfolio1, category: "Events", alt: "Outdoor evening event", title: "Garden Soirée — Anniversary Celebration", description: "We transformed a plain garden into an enchanting evening venue with draped linens, warm string lights, and an intimate champagne bar that set the perfect tone for a 25th anniversary." },
  { src: heroImage, category: "Weddings", alt: "Wedding table setting", title: "Golden Hour — Luxury Wedding Reception", description: "We elevated the dining experience with gold candelabras, lush white floral arrangements, and a warm candlelit ambiance that turned a standard banquet hall into a romantic haven." },
  { src: portfolio2, category: "Details", alt: "Gold cutlery detail", title: "The Art of Detail — Bespoke Table Styling", description: "We replaced generic tableware with curated gold cutlery, hand-lettered place cards, and crystal stemware, creating an intimate and refined dining experience for each guest." },
  { src: portfolio3, category: "Details", alt: "Floral centerpiece", title: "Bloom & Glow — Floral Design", description: "We designed a stunning white rose centerpiece in a glass bowl surrounded by soft candlelight, turning a simple table into a breathtaking focal point of elegance." },
  { src: weddingImage, category: "Weddings", alt: "Wedding ceremony", title: "Sunset Vows — Outdoor Ceremony", description: "We designed a dreamy outdoor ceremony with a flowing white draped arch, rose petal aisle, and golden hour timing that made the venue feel like a fairy tale setting." },
  { src: portfolio4, category: "Events", alt: "Grand venue entrance", title: "Grand Entrance — Venue Transformation", description: "We reimagined a classic ballroom entrance with a cascading floral arch, draped champagne fabric, and crystal chandelier accents that left guests in awe from the first step." },
  { src: portfolio5, category: "Details", alt: "Champagne toast", title: "Cheers to Perfection — Celebration Moments", description: "We curated a signature champagne moment with crystal flutes and golden bokeh lighting, creating an unforgettable toast setting that felt effortlessly luxurious." },
  { src: corporateImage, category: "Corporate", alt: "Corporate gala", title: "Black Tie Elegance — Annual Corporate Gala", description: "We transformed a convention space into a sophisticated gala with round table seating, crystal chandeliers, and warm ambient lighting that impressed 300+ executives." },
  { src: portfolio6, category: "Events", alt: "Outdoor lounge", title: "Twilight Lounge — Private Garden Party", description: "We created an outdoor living room experience with plush white seating, cascading candles, and draped canopies that turned a backyard into a five-star retreat." },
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
                className="mb-4 overflow-hidden cursor-pointer group break-inside-avoid relative"
                onClick={() => setLightbox(img.src)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/60 transition-all duration-500 flex items-end">
                  <div className="p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <h3 className="font-heading text-lg text-primary-foreground mb-1">{img.title}</h3>
                    <p className="font-body text-sm text-primary-foreground/80 leading-relaxed">{img.description}</p>
                  </div>
                </div>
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
