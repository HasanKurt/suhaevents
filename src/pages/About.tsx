import { Link } from "react-router-dom";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import aboutHeader from "@/assets/about-header.jpg";
import founderImage from "@/assets/about-founder.jpg";

const About = () => {
  return (
    <main>
      {/* Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={aboutHeader} alt="Elegant floral arrangement" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/40" />
        </div>
        <div className="relative z-10 text-center px-6">
          <h1 className="heading-xl text-primary-foreground">About Us</h1>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <ScrollFadeIn>
            <img src={founderImage} alt="Founder arranging flowers" className="w-full h-[550px] object-cover" />
          </ScrollFadeIn>
          <ScrollFadeIn delay={200}>
            <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Our Story</p>
            <h2 className="heading-lg text-foreground mb-6">Born From a Passion for Beautiful Moments</h2>
            <p className="body-base text-muted-foreground mb-4">
              Élara Events was founded with a simple belief: every celebration deserves to feel extraordinary. What started as a love for design and hospitality has blossomed into a boutique event planning studio known for its warmth, creativity, and meticulous attention to detail.
            </p>
            <p className="body-base text-muted-foreground">
              From intimate dinner parties to grand celebrations, we pour our heart into every project, ensuring each event tells a unique and beautiful story.
            </p>
          </ScrollFadeIn>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-secondary">
        <div className="max-w-5xl mx-auto text-center">
          <ScrollFadeIn>
            <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Our Philosophy</p>
            <h2 className="heading-lg text-foreground mb-8">Mission & Vision</h2>
          </ScrollFadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left mt-8">
            <ScrollFadeIn delay={100}>
              <div className="bg-background p-8">
                <h3 className="heading-md text-foreground mb-4">Our Mission</h3>
                <p className="body-base text-muted-foreground">
                  To create unforgettable experiences that bring people together, celebrate love, and honor life's most meaningful moments — all with grace, beauty, and impeccable execution.
                </p>
              </div>
            </ScrollFadeIn>
            <ScrollFadeIn delay={250}>
              <div className="bg-background p-8">
                <h3 className="heading-md text-foreground mb-4">Our Vision</h3>
                <p className="body-base text-muted-foreground">
                  To be the most trusted name in luxury event planning, known for our personal approach, timeless designs, and the ability to turn dreams into breathtaking reality.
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
            <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">The Heart Behind It All</p>
            <h2 className="heading-lg text-foreground mb-6">Meet the Founder</h2>
            <p className="body-lg text-muted-foreground mb-8">
              With over a decade of experience in luxury hospitality and event design, our founder brings a unique blend of creativity, warmth, and professionalism to every project. Her eye for aesthetics and genuine care for clients has made Élara Events a beloved name among those who seek something truly special.
            </p>
          </ScrollFadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-primary-foreground text-center">
        <ScrollFadeIn>
          <h2 className="heading-lg mb-6">Let's Create Together</h2>
          <p className="body-lg opacity-80 mb-10 max-w-xl mx-auto">
            We'd love to hear your story and help bring your celebration to life.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-background text-foreground font-body text-sm tracking-wider uppercase px-10 py-4 hover:opacity-90 transition-opacity duration-300"
          >
            Contact Us
          </Link>
        </ScrollFadeIn>
      </section>
    </main>
  );
};

export default About;
