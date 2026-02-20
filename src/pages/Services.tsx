import { Link } from "react-router-dom";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import suhaHero2 from "@/assets/suha-hero-2.jpg";
import suhaHero3 from "@/assets/suha-hero-3.jpg";
import suhaHero4 from "@/assets/suha-hero-4.jpg";
import suhaIg7 from "@/assets/suha-ig-7.jpg";
import suhaIg8 from "@/assets/suha-ig-8.jpg";

const services = [
  {
    title: "Bruiloften",
    description: "Jullie liefdesverhaal verdient een viering die net zo uniek is als jullie. Van intieme ceremonies tot grootse recepties, wij verzorgen elk detail met zorg — locatiekeuze, bloemdecoratie, catering coördinatie en naadloos dagmanagement.",
    image: suhaHero2,
  },
  {
    title: "Zakelijke Evenementen",
    description: "Versterk je merk met onberispelijk geplande zakelijke evenementen. Wij specialiseren ons in gala's, productlanceringen, conferenties en teamvieringen die de waarden van je bedrijf weerspiegelen.",
    image: suhaHero3,
  },
  {
    title: "Privé Feesten",
    description: "Verjaardagen, jubilea, babyshowers en mijlpalen — wij maken elke persoonlijke viering echt bijzonder met doordacht design en vlekkeloze coördinatie.",
    image: suhaHero4,
  },
  {
    title: "Gender Reveals",
    description: "Het grote moment verdient een prachtige onthulling. Wij creëren adembenemende gender reveal decoraties met ballonnen, confetti en verassingsmomenten die jullie nooit zullen vergeten.",
    image: suhaIg7,
  },
  {
    title: "Babyshowers",
    description: "Vier de komst van jullie kleintje met een stijlvolle babyshower. Van dromerige ballonbogen tot elegante desserttafels — wij zorgen voor een onvergetelijke viering van nieuw leven.",
    image: suhaIg8,
  },
];

const Services = () => {
  return (
    <main>
      {/* Header */}
      <section className="pt-32 pb-16 section-padding text-center">
        <ScrollFadeIn>
          <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Wat Wij Bieden</p>
          <h1 className="heading-xl text-foreground mb-6">Onze Diensten</h1>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            Elk evenement is een meesterwerk dat wacht om zich te ontvouwen. Ontdek hoe wij jouw visie tot leven kunnen brengen.
          </p>
        </ScrollFadeIn>
      </section>

      {/* Services */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          {services.map((service, i) => (
            <ScrollFadeIn key={service.title}>
              <div
                className={`grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 last:mb-0 ${
                  i % 2 !== 0 ? "md:direction-rtl" : ""
                }`}
              >
                <div className={i % 2 !== 0 ? "md:order-2" : ""}>
                  <div className="overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-80 md:h-96 object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
                <div className={i % 2 !== 0 ? "md:order-1" : ""}>
                  <h2 className="heading-lg text-foreground mb-4">{service.title}</h2>
                  <p className="body-base text-muted-foreground mb-8">{service.description}</p>
                  <Link
                    to="/contact"
                    className="inline-block bg-primary text-primary-foreground font-body text-sm tracking-wider uppercase px-8 py-3 hover:opacity-90 transition-opacity duration-300"
                  >
                    Vraag Offerte Aan
                  </Link>
                </div>
              </div>
            </ScrollFadeIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-secondary text-center">
        <ScrollFadeIn>
          <h2 className="heading-lg text-foreground mb-6">Niet Gevonden Wat Je Zoekt?</h2>
          <p className="body-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Wij stemmen elk evenement af op jouw unieke wensen. Neem contact op en laten we jouw droomviering bespreken.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-primary text-primary-foreground font-body text-sm tracking-wider uppercase px-10 py-4 hover:opacity-90 transition-opacity duration-300"
          >
            Neem Contact Op
          </Link>
        </ScrollFadeIn>
      </section>
    </main>
  );
};

export default Services;