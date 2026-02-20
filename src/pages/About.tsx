import { Link } from "react-router-dom";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import aboutHeader from "@/assets/suha-hero-5.jpg";
import founderImage from "@/assets/suha-founder.jpg";

const About = () => {
  return (
    <main>
      {/* Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={aboutHeader} alt="Elegante decoratie" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/40" />
        </div>
        <div className="relative z-10 text-center px-6">
          <h1 className="heading-xl text-primary-foreground">Over Ons</h1>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <ScrollFadeIn>
            <img src={founderImage} alt="Suheyla, oprichtster van Suha Events" className="w-full h-[550px] object-cover" />
          </ScrollFadeIn>
          <ScrollFadeIn delay={200}>
            <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Ons Verhaal</p>
            <h2 className="heading-lg text-foreground mb-6">Geboren Uit Passie voor Mooie Momenten</h2>
            <p className="body-base text-muted-foreground mb-4">
              Hoi, ik ben Suheyla, trotse eigenaresse van Suha Events! Samen met mijn man Hasan, die mij ondersteunt bij alle decoraties, run ik met veel passie ons bedrijf. De naam Suha draagt een speciale betekenis: het is niet alleen een weerspiegeling van mijn eigen naam, maar ook van Hasan, die een onmisbare rol speelt in alles wat we doen.
            </p>
            <p className="body-base text-muted-foreground">
              Met een liefde voor verfijnde details en een streven naar perfectie, werk ik toegewijd aan het creëren van onvergetelijke evenementen. Of het nu gaat om een intieme bruiloft, een stijlvolle babyshower, of een groots jubileum — mijn doel is om elke gelegenheid uniek en magisch te maken.
            </p>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-secondary">
        <div className="max-w-5xl mx-auto text-center">
          <ScrollFadeIn>
            <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Onze Filosofie</p>
            <h2 className="heading-lg text-foreground mb-8">Missie & Visie</h2>
          </ScrollFadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left mt-8">
            <ScrollFadeIn delay={100}>
              <div className="bg-background p-8">
                <h3 className="heading-md text-foreground mb-4">Onze Missie</h3>
                <p className="body-base text-muted-foreground">
                  Onvergetelijke ervaringen creëren die mensen samenbrengen, liefde vieren en de meest betekenisvolle momenten van het leven eren — alles met gratie, schoonheid en onberispelijke uitvoering.
                </p>
              </div>
            </ScrollFadeIn>
            <ScrollFadeIn delay={250}>
              <div className="bg-background p-8">
                <h3 className="heading-md text-foreground mb-4">Onze Visie</h3>
                <p className="body-base text-muted-foreground">
                  De meest vertrouwde naam worden in evenementendecoratie, bekend om onze persoonlijke aanpak, tijdloze ontwerpen en het vermogen om dromen in adembenemende werkelijkheid te veranderen.
                </p>
              </div>
            </ScrollFadeIn>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollFadeIn>
            <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Het Hart Achter Alles</p>
            <h2 className="heading-lg text-foreground mb-6">Maak Kennis met de Oprichtster</h2>
            <p className="body-lg text-muted-foreground mb-8">
              Bij Suha Events geloven we dat elk detail telt. Van het selecteren van een passend thema tot het uitvoeren van prachtige decoraties die je verwachtingen overtreffen — wij zetten alles op alles om jouw dag onvergetelijk te maken. Het is onze missie om jouw droomvisie werkelijkheid te laten worden!
            </p>
          </ScrollFadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-primary-foreground text-center">
        <ScrollFadeIn>
          <h2 className="heading-lg mb-6">Laten We Samen Iets Bijzonders Creëren</h2>
          <p className="body-lg opacity-80 mb-10 max-w-xl mx-auto">
            We horen graag jouw verhaal en helpen je feest tot leven te brengen.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-background text-foreground font-body text-sm tracking-wider uppercase px-10 py-4 hover:opacity-90 transition-opacity duration-300"
          >
            Neem Contact Op
          </Link>
        </ScrollFadeIn>
      </section>
    </main>
  );
};

export default About;