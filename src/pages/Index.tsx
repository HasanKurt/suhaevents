import { Link } from "react-router-dom";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import heroImage from "@/assets/suha-hero-1.jpg";
import founderImage from "@/assets/suha-founder.jpg";
import suhaHero2 from "@/assets/suha-hero-2.jpg";
import suhaHero3 from "@/assets/suha-hero-3.jpg";
import suhaHero4 from "@/assets/suha-hero-4.jpg";
import suhaIg1 from "@/assets/suha-ig-1.jpg";
import suhaIg4 from "@/assets/suha-ig-4.jpg";
import suhaIg5 from "@/assets/suha-ig-5.jpg";
import suhaIg6 from "@/assets/suha-ig-6.jpg";
import { Star } from "lucide-react";

const services = [
  { title: "Bruiloften", description: "Van intieme ceremonies tot grootse feesten, wij creëren jouw perfecte dag.", image: suhaHero2 },
  { title: "Zakelijke Evenementen", description: "Indrukwekkende zakelijke bijeenkomsten die een blijvende indruk achterlaten.", image: suhaHero3 },
  { title: "Privé Feesten", description: "Verjaardagen, jubilea en mijlpalen met liefde vormgegeven.", image: suhaHero4 },
];

const testimonials = [
  { name: "Sophie & Mark", text: "Suha Events heeft onze bruiloft absoluut magisch gemaakt. Elk detail was perfect, ver boven onze verwachtingen.", event: "Bruiloft" },
  { name: "Laura van Dijk", text: "De aandacht voor detail was buitengewoon. Ons bedrijfsfeest was maandenlang het gesprek van de dag.", event: "Bedrijfsgala" },
  { name: "Anna de Vries", text: "Ze hebben mijn visie werkelijkheid gemaakt met zoveel elegantie en gratie. Echt een droomteam.", event: "Verjaardagsfeest" },
];

const portfolioImages = [suhaIg1, suhaIg4, suhaIg5, suhaIg6];

const Index = () => {
  return (
    <main>
      {/* Hero */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Luxe evenement decoratie" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/40" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="heading-xl text-primary-foreground mb-6">
            Momenten Creëren <br className="hidden md:block" />Die Voor Altijd Blijven
          </h1>
          <p className="body-lg text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
            Op maat gemaakte evenementstyling met elegantie, warmte en oog voor elk prachtig detail.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-background text-foreground font-body text-sm tracking-wider uppercase px-10 py-4 hover:bg-accent transition-colors duration-300"
          >
            Plan Jouw Evenement
          </Link>
        </div>
      </section>

      {/* About Preview */}
      <section id="about" className="section-padding scroll-mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <ScrollFadeIn>
            <img
              src={founderImage}
              alt="Suheyla van Suha Events"
              className="w-full h-[500px] object-cover"
            />
          </ScrollFadeIn>
          <ScrollFadeIn delay={200}>
            <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Over Ons</p>
            <h2 className="heading-lg text-foreground mb-6">Waar Elegantie Emotie Ontmoet</h2>
            <p className="body-lg text-muted-foreground mb-8">
              Bij Suha Events geloven we dat elke gelegenheid het verdient om bijzonder te zijn. Met een passie voor design en toewijding aan perfectie, transformeren wij jouw visie in een onvergetelijke ervaring.
            </p>
            <Link
              to="/about"
              className="inline-block font-body text-sm tracking-wider uppercase text-primary border-b border-primary pb-1 hover:opacity-70 transition-opacity duration-300"
            >
              Lees Meer
            </Link>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section-padding bg-secondary scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeIn>
            <div className="text-center mb-16">
              <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Wat Wij Doen</p>
              <h2 className="heading-lg text-foreground">Onze Diensten</h2>
            </div>
          </ScrollFadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <ScrollFadeIn key={service.title} delay={i * 150}>
                <div className="group cursor-pointer">
                  <div className="overflow-hidden mb-6">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="heading-md text-foreground mb-3">{service.title}</h3>
                  <p className="body-base text-muted-foreground">{service.description}</p>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
          <ScrollFadeIn delay={500}>
            <div className="text-center mt-12">
              <Link
                to="/services"
                className="inline-block font-body text-sm tracking-wider uppercase text-primary border-b border-primary pb-1 hover:opacity-70 transition-opacity duration-300"
              >
                Bekijk Alle Diensten
              </Link>
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section id="portfolio" className="section-padding scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeIn>
            <div className="text-center mb-16">
              <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Ons Werk</p>
              <h2 className="heading-lg text-foreground">Gallerij</h2>
            </div>
          </ScrollFadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {portfolioImages.map((img, i) => (
              <ScrollFadeIn key={i} delay={i * 100}>
                <div className="overflow-hidden group">
                  <img
                    src={img}
                    alt={`Portfolio afbeelding ${i + 1}`}
                    className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </ScrollFadeIn>
            ))}
          </div>
          <ScrollFadeIn delay={500}>
            <div className="text-center mt-12">
              <Link
                to="/portfolio"
                className="inline-block font-body text-sm tracking-wider uppercase text-primary border-b border-primary pb-1 hover:opacity-70 transition-opacity duration-300"
              >
                Bekijk Volledige Gallerij
              </Link>
            </div>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="section-padding bg-secondary scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <ScrollFadeIn>
            <div className="text-center mb-16">
              <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Lieve Woorden</p>
              <h2 className="heading-lg text-foreground">Wat Onze Klanten Zeggen</h2>
            </div>
          </ScrollFadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <ScrollFadeIn key={i} delay={i * 150}>
                <div className="bg-background p-8 text-center">
                  <div className="flex justify-center gap-1 mb-4 text-gold">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p className="body-base text-muted-foreground italic mb-6">"{t.text}"</p>
                  <p className="font-heading text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.event}</p>
                </div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="section-padding text-center scroll-mt-20">
        <ScrollFadeIn>
          <div className="max-w-2xl mx-auto">
            <h2 className="heading-lg text-foreground mb-6">Klaar Om Iets Moois Te Creëren?</h2>
            <p className="body-lg text-muted-foreground mb-10">
              Laten we jouw visie tot leven brengen. Elk detail, elk moment — perfect gepland.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-primary text-primary-foreground font-body text-sm tracking-wider uppercase px-10 py-4 hover:opacity-90 transition-opacity duration-300"
            >
              Neem Contact Op
            </Link>
          </div>
        </ScrollFadeIn>
      </section>
    </main>
  );
};

export default Index;