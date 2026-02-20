import { Link } from "react-router-dom";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import weddingImage from "@/assets/wedding-service.jpg";
import corporateImage from "@/assets/corporate-service.jpg";
import privateImage from "@/assets/private-service.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";

const services = [
  {
    title: "Weddings",
    description: "Your love story deserves a celebration as unique as you are. From intimate elopements to grand receptions, we handle every detail with grace — venue selection, floral design, catering coordination, and seamless day-of management.",
    image: weddingImage,
  },
  {
    title: "Corporate Events",
    description: "Elevate your brand with impeccably planned corporate events. We specialize in galas, product launches, conferences, and team celebrations that reflect your company's values and leave a lasting impression.",
    image: corporateImage,
  },
  {
    title: "Private Celebrations",
    description: "Birthdays, anniversaries, baby showers, and milestone moments — we make every personal celebration feel truly special with thoughtful design and flawless coordination.",
    image: privateImage,
  },
  {
    title: "Luxury Dinner Parties",
    description: "Intimate gatherings elevated to art. From table styling to menu curation, we create dining experiences that engage all the senses in the most elegant settings.",
    image: portfolio4,
  },
  {
    title: "Destination Events",
    description: "Dream beyond borders. We plan and execute breathtaking events in stunning locations, handling every logistical detail so you can focus on enjoying the moment.",
    image: portfolio6,
  },
];

const Services = () => {
  return (
    <main>
      {/* Header */}
      <section className="pt-32 pb-16 section-padding text-center">
        <ScrollFadeIn>
          <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">What We Offer</p>
          <h1 className="heading-xl text-foreground mb-6">Our Services</h1>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            Every event is a masterpiece waiting to unfold. Discover how we can bring your vision to life.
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
                    Request a Quote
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
          <h2 className="heading-lg text-foreground mb-6">Don't See What You're Looking For?</h2>
          <p className="body-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            We tailor every event to your unique needs. Reach out and let's discuss your dream celebration.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-primary text-primary-foreground font-body text-sm tracking-wider uppercase px-10 py-4 hover:opacity-90 transition-opacity duration-300"
          >
            Get in Touch
          </Link>
        </ScrollFadeIn>
      </section>
    </main>
  );
};

export default Services;
