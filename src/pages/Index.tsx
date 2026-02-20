import { Link } from "react-router-dom";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import heroImage from "@/assets/hero-event.jpg";
import founderImage from "@/assets/about-founder.jpg";
import weddingImage from "@/assets/wedding-service.jpg";
import corporateImage from "@/assets/corporate-service.jpg";
import privateImage from "@/assets/private-service.jpg";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import { Star } from "lucide-react";

const services = [
  { title: "Weddings", description: "From intimate ceremonies to grand celebrations, we create your perfect day.", image: weddingImage },
  { title: "Corporate Events", description: "Impactful corporate gatherings that leave lasting impressions.", image: corporateImage },
  { title: "Private Celebrations", description: "Birthdays, anniversaries, and milestones crafted with love.", image: privateImage },
];

const testimonials = [
  { name: "Sophie & Mark", text: "Élara made our wedding absolutely magical. Every detail was perfect, beyond what we could have imagined.", event: "Wedding" },
  { name: "Laura van Dijk", text: "The attention to detail was extraordinary. Our corporate gala was the talk of the industry for months.", event: "Corporate Gala" },
  { name: "Anna de Vries", text: "They turned my vision into reality with such elegance and grace. Truly a dream team.", event: "Birthday Celebration" },
];

const portfolioImages = [portfolio1, portfolio2, portfolio3, portfolio4];

const Index = () => {
  return (
    <main>
      {/* Hero */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Luxury event table setting" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/40" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="heading-xl text-primary-foreground mb-6">
            Creating Moments <br className="hidden md:block" />That Last Forever
          </h1>
          <p className="body-lg text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
            Bespoke event planning with elegance, warmth, and an eye for every beautiful detail.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-background text-foreground font-body text-sm tracking-wider uppercase px-10 py-4 hover:bg-accent transition-colors duration-300"
          >
            Plan Your Event
          </Link>
        </div>
      </section>

      {/* About Preview */}
      <section id="about" className="section-padding scroll-mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <ScrollFadeIn>
            <img
              src={founderImage}
              alt="Event planner at work"
              className="w-full h-[500px] object-cover"
            />
          </ScrollFadeIn>
          <ScrollFadeIn delay={200}>
            <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">About Us</p>
            <h2 className="heading-lg text-foreground mb-6">Where Elegance Meets Emotion</h2>
            <p className="body-lg text-muted-foreground mb-8">
              At Élara Events, we believe every occasion deserves to be extraordinary. With a passion for design and a dedication to perfection, we transform your vision into an unforgettable experience.
            </p>
            <Link
              to="/about"
              className="inline-block font-body text-sm tracking-wider uppercase text-primary border-b border-primary pb-1 hover:opacity-70 transition-opacity duration-300"
            >
              Learn More
            </Link>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section-padding bg-secondary scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <ScrollFadeIn>
            <div className="text-center mb-16">
              <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">What We Do</p>
              <h2 className="heading-lg text-foreground">Our Services</h2>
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
                View All Services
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
              <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Our Work</p>
              <h2 className="heading-lg text-foreground">Portfolio</h2>
            </div>
          </ScrollFadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {portfolioImages.map((img, i) => (
              <ScrollFadeIn key={i} delay={i * 100}>
                <div className="overflow-hidden group">
                  <img
                    src={img}
                    alt={`Portfolio image ${i + 1}`}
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
                See Full Portfolio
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
              <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Kind Words</p>
              <h2 className="heading-lg text-foreground">What Our Clients Say</h2>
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
            <h2 className="heading-lg text-foreground mb-6">Ready to Create Something Beautiful?</h2>
            <p className="body-lg text-muted-foreground mb-10">
              Let's bring your vision to life. Every detail, every moment — perfectly planned.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-primary text-primary-foreground font-body text-sm tracking-wider uppercase px-10 py-4 hover:opacity-90 transition-opacity duration-300"
            >
              Get in Touch
            </Link>
          </div>
        </ScrollFadeIn>
      </section>
    </main>
  );
};

export default Index;
