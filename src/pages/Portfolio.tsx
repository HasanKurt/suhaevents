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
  { src: suhaHero1, category: "Feesten", alt: "Ballondecoratie setup", title: "Blush & Goud Ballonboog", description: "We transformeerden een kale locatie-ingang met een prachtige roze en gouden ballonboog, hanglampen en een op maat gemaakt taartdecor als warm welkom." },
  { src: suhaIg1, category: "Verjaardagen", alt: "Verjaardagsdecoratie", title: "Dromerige Verjaardagsopstelling", description: "We tilden een eenvoudig verjaardagsfeest naar een hoger niveau met een elegante ballonslinger in zachte pasteltinten en een op maat gemaakte desserttafel." },
  { src: suhaHero2, category: "Feesten", alt: "Evenementdecoratie", title: "Elegante Evenementstyling", description: "We ontwierpen een samenhangend decorconcept met cascaderende ballonarrangementen, verse bloemen en warme metallic accenten." },
  { src: suhaIg2, category: "Bruiloften", alt: "Bruiloftdecoratie", title: "Romantische Bruiloftsdecoratie", description: "We creëerden een betoverende bruiloftssfeer met organische balloninstallaties, gedrapeerde stoffen en een romantisch kleurenpalet." },
  { src: suhaIg4, category: "Feesten", alt: "Feestopstelling", title: "Gouden Jubileumviering", description: "We stelden een verfijnd jubileum samen met gouden accenten, weelderig groen en een opvallende ballondisplay." },
  { src: suhaHero3, category: "Verjaardagen", alt: "Verjaardagsopstelling", title: "Magisch Verjaardagswonderland", description: "We brachten een verjaardagsvisie tot leven met een spectaculaire balloncascade, gecoördineerd servies en speelse details." },
  { src: suhaIg5, category: "Feesten", alt: "Evenementstyling", title: "Chic Tuinfeest", description: "We transformeerden een buitenruimte tot een chic tuinfeest met zwevende ballonclusters en sfeerverlichting." },
  { src: suhaIg6, category: "Bruiloften", alt: "Bruiloftopstelling", title: "Luxe Bruiloftsreceptie", description: "We ontwierpen een adembenemende receptieruimte met torenhoge ballonkolommen en op maat gemaakte centerpieces." },
  { src: suhaHero4, category: "Verjaardagen", alt: "Feestdecoratie", title: "Mijlpaal Verjaardagsfeest", description: "We organiseerden een mijlpaalverjaardag met dramatische balloninstallaties en een gepersonaliseerde fotoachtergrond." },
  { src: suhaIg7, category: "Feesten", alt: "Feestdecoratie", title: "Babyshower Gelukzaligheid", description: "We creëerden een dromerige babyshower setting met delicate ballonbogen in zachte tinten en een charmante dessertdisplay." },
  { src: suhaIg8, category: "Feesten", alt: "Evenementdecoratie", title: "Pastel Droom Evenement", description: "We ontwierpen een etherische evenementenruimte met een vloeiende pastel ballonslinger en gecoördineerde bloemstukken." },
  { src: suhaIg9, category: "Verjaardagen", alt: "Verjaardagsviering", title: "Glamoureuze Sweet Sixteen", description: "We tilden een sweet sixteen viering naar een hoger niveau met een dramatische ballonachtergrond en glamoureuze accenten." },
  { src: suhaHero5, category: "Bruiloften", alt: "Bruiloftsceremonie", title: "Betoverende Ceremonieboog", description: "We maakten een adembenemend ceremoniedecor met een organische ballonboog verweven met verse bloemen." },
  { src: suhaIg10, category: "Feesten", alt: "Evenementopstelling", title: "Tropische Viering", description: "We brachten tropische sferen tot leven met levendige ballonarrangementen, weelderig groen en exotische accenten." },
  { src: suhaIg11, category: "Verjaardagen", alt: "Feestopstelling", title: "Elegante Eerste Verjaardag", description: "We ontwierpen een harterwarmende eerste verjaardag met een op maat gemaakte ballondisplay en schattige details." },
  { src: suhaIg12, category: "Feesten", alt: "Viering styling", title: "Perfecte Verlovingsfeest", description: "We zetten het podium voor liefde met een romantische balloninstallatie en warm kaarslicht als perfect decor." },
  { src: suhaIg3, category: "Bruiloften", alt: "Bruiloftstyling", title: "Klassieke Bruiloftselegantie", description: "We verfraaide een klassieke bruiloftslocatie met verfijnd ballondecor, elegante draperie en een tijdloos kleurenschema." },
];

const categories = ["Alles", "Bruiloften", "Verjaardagen", "Feesten"];

const Portfolio = () => {
  const [filter, setFilter] = useState("Alles");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = filter === "Alles" ? allImages : allImages.filter((img) => img.category === filter);

  return (
    <main>
      {/* Header */}
      <section className="pt-32 pb-12 section-padding text-center">
        <ScrollFadeIn>
          <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Ons Werk</p>
          <h1 className="heading-xl text-foreground mb-6">Gallerij</h1>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            Een kijkje in de momenten die wij hebben helpen creëren — elk uniek, elk onvergetelijk.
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
            aria-label="Sluiten"
          >
            <X size={32} />
          </button>
          <img
            src={lightbox}
            alt="Portfolio volledig beeld"
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* CTA */}
      <section className="section-padding bg-primary text-primary-foreground text-center">
        <ScrollFadeIn>
          <h2 className="heading-lg mb-6">Mooi Hè?</h2>
          <p className="body-lg opacity-80 mb-10 max-w-xl mx-auto">
            Laat ons iets even magisch voor jou creëren.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-background text-foreground font-body text-sm tracking-wider uppercase px-10 py-4 hover:opacity-90 transition-opacity duration-300"
          >
            Begin Met Plannen
          </Link>
        </ScrollFadeIn>
      </section>
    </main>
  );
};

export default Portfolio;