import { useState } from "react";
import { Link } from "react-router-dom";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import { X } from "lucide-react";
import suhaHero1 from "@/assets/suha-hero-1.jpg";
import suhaHero2 from "@/assets/suha-hero-2.jpg";
import suhaHero3 from "@/assets/suha-hero-3.jpg";
import suhaHero4 from "@/assets/suha-hero-4.jpg";
import suhaHero5 from "@/assets/suha-hero-5.jpg";
import suhaIg1 from "@/assets/suha-ig-1.jpg";
import suhaIg2 from "@/assets/suha-ig-2.jpg";
import suhaIg3 from "@/assets/suha-ig-3.jpg";
import suhaIg4 from "@/assets/suha-ig-4.jpg";
import suhaIg5 from "@/assets/suha-ig-5.jpg";
import suhaIg6 from "@/assets/suha-ig-6.jpg";
import suhaIg7 from "@/assets/suha-ig-7.jpg";
import suhaIg8 from "@/assets/suha-ig-8.jpg";
import suhaIg9 from "@/assets/suha-ig-9.jpg";
import suhaIg10 from "@/assets/suha-ig-10.jpg";
import suhaIg11 from "@/assets/suha-ig-11.jpg";
import suhaIg12 from "@/assets/suha-ig-12.jpg";

const allImages = [
  { src: suhaHero1, category: "Celebrations", alt: "Balloon decoration setup", title: "Blush & Gold Balloon Arch", description: "We transformed a plain venue entrance with a stunning blush pink and gold balloon arch, adding hanging pendant lights and a custom cake backdrop that created a warm, inviting focal point." },
  { src: suhaIg1, category: "Birthdays", alt: "Birthday decoration", title: "Dreamy Birthday Setup", description: "We elevated a simple birthday party with an elegant balloon garland in soft pastels, a custom dessert table arrangement, and coordinated décor elements that made the celebration picture-perfect." },
  { src: suhaHero2, category: "Celebrations", alt: "Event decoration", title: "Elegant Event Styling", description: "We designed a cohesive décor concept using cascading balloon arrangements, fresh florals, and warm metallic accents that turned a standard space into a stunning celebration venue." },
  { src: suhaIg2, category: "Weddings", alt: "Wedding decoration", title: "Romantic Wedding Décor", description: "We created an enchanting wedding atmosphere with organic balloon installations, draped fabrics, and a romantic color palette that perfectly complemented the couple's love story." },
  { src: suhaIg4, category: "Celebrations", alt: "Celebration setup", title: "Golden Anniversary Celebration", description: "We curated a sophisticated anniversary setup with gold accents, lush greenery, and an eye-catching balloon display that honored years of love with timeless elegance." },
  { src: suhaHero3, category: "Birthdays", alt: "Birthday setup", title: "Whimsical Birthday Wonderland", description: "We brought a birthday vision to life with a show-stopping balloon cascade, coordinated tableware, and playful details that delighted guests of all ages." },
  { src: suhaIg5, category: "Celebrations", alt: "Event styling", title: "Chic Garden Party", description: "We transformed an outdoor area into a chic garden party with floating balloon clusters, rustic-meets-glam table settings, and ambient lighting for an unforgettable evening." },
  { src: suhaIg6, category: "Weddings", alt: "Wedding setup", title: "Luxe Wedding Reception", description: "We designed a breathtaking reception space with towering balloon columns, custom centerpieces, and a harmonious color scheme that created an atmosphere of pure romance." },
  { src: suhaHero4, category: "Birthdays", alt: "Party decoration", title: "Milestone Birthday Bash", description: "We orchestrated a milestone birthday with dramatic balloon installations, a personalized photo backdrop, and coordinated styling that made the guest of honor feel truly special." },
  { src: suhaIg7, category: "Celebrations", alt: "Celebration décor", title: "Baby Shower Bliss", description: "We created a dreamy baby shower setting with delicate balloon arches in soft hues, a charming dessert display, and thoughtful details that celebrated new beginnings beautifully." },
  { src: suhaIg8, category: "Celebrations", alt: "Event decoration", title: "Pastel Dream Event", description: "We designed an ethereal event space with a flowing pastel balloon garland, coordinated floral arrangements, and subtle gold touches that created a warm, magical ambiance." },
  { src: suhaIg9, category: "Birthdays", alt: "Birthday celebration", title: "Glamorous Sweet Sixteen", description: "We elevated a sweet sixteen celebration with a dramatic balloon backdrop, custom lighting design, and glamorous accents that made the birthday girl's dreams come true." },
  { src: suhaHero5, category: "Weddings", alt: "Wedding ceremony", title: "Enchanted Ceremony Arch", description: "We crafted a breathtaking ceremony backdrop with an organic balloon arch intertwined with fresh blooms, creating a magical setting for exchanging vows." },
  { src: suhaIg10, category: "Celebrations", alt: "Event setup", title: "Tropical Celebration", description: "We brought tropical vibes to life with vibrant balloon arrangements, lush greenery, and exotic accents that transported guests to a paradise celebration." },
  { src: suhaIg11, category: "Birthdays", alt: "Party setup", title: "Elegant First Birthday", description: "We designed a heartwarming first birthday with a custom balloon display, coordinated color palette, and adorable details that made baby's big day truly memorable." },
  { src: suhaIg12, category: "Celebrations", alt: "Celebration styling", title: "Engagement Party Perfection", description: "We set the stage for love with a romantic balloon installation, scattered rose petals, and warm candlelight that created the perfect backdrop for a memorable engagement celebration." },
  { src: suhaIg3, category: "Weddings", alt: "Wedding styling", title: "Classic Wedding Elegance", description: "We enhanced a classic wedding venue with refined balloon décor, elegant drapery, and a timeless color scheme that added sophistication without overwhelming the natural beauty of the space." },
];

const categories = ["All", "Weddings", "Birthdays", "Celebrations"];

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
            <ScrollFadeIn key={`${img.alt}-${i}`} delay={i * 80}>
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
