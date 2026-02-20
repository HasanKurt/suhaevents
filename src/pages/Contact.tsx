import { useState } from "react";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import { Mail, Phone, MapPin, Instagram, Facebook, Send } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      {/* Header */}
      <section className="pt-32 pb-12 section-padding text-center">
        <ScrollFadeIn>
          <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Get in Touch</p>
          <h1 className="heading-xl text-foreground mb-6">Contact Us</h1>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            We'd love to hear about your upcoming event. Reach out and let's start planning something beautiful.
          </p>
        </ScrollFadeIn>
      </section>

      <section className="section-padding pt-0">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <ScrollFadeIn>
            {submitted ? (
              <div className="bg-secondary p-12 text-center">
                <h3 className="heading-md text-foreground mb-4">Thank You!</h3>
                <p className="body-base text-muted-foreground">
                  We've received your message and will get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-body text-sm tracking-wider uppercase text-muted-foreground mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-transparent border-b border-border py-3 font-body text-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-body text-sm tracking-wider uppercase text-muted-foreground mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={255}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-transparent border-b border-border py-3 font-body text-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-body text-sm tracking-wider uppercase text-muted-foreground mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    maxLength={20}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-transparent border-b border-border py-3 font-body text-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-body text-sm tracking-wider uppercase text-muted-foreground mb-2">
                    Event Type
                  </label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full bg-transparent border-b border-border py-3 font-body text-foreground focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">Select an event type</option>
                    <option value="wedding">Wedding</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="private">Private Celebration</option>
                    <option value="dinner">Luxury Dinner Party</option>
                    <option value="destination">Destination Event</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block font-body text-sm tracking-wider uppercase text-muted-foreground mb-2">
                    Message *
                  </label>
                  <textarea
                    required
                    maxLength={1000}
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-transparent border-b border-border py-3 font-body text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-body text-sm tracking-wider uppercase px-10 py-4 hover:opacity-90 transition-opacity duration-300"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </ScrollFadeIn>

          {/* Contact Info + Map */}
          <ScrollFadeIn delay={200}>
            <div className="space-y-8">
              <div>
                <h3 className="heading-md text-foreground mb-6">Contact Information</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-4 body-base text-muted-foreground">
                    <Mail size={18} className="text-primary" /> hello@elaraevents.com
                  </li>
                  <li className="flex items-center gap-4 body-base text-muted-foreground">
                    <Phone size={18} className="text-primary" /> +31 6 12 34 56 78
                  </li>
                  <li className="flex items-center gap-4 body-base text-muted-foreground">
                    <MapPin size={18} className="text-primary" /> Amsterdam, Netherlands
                  </li>
                </ul>
              </div>

              <div className="flex gap-4">
                <a href="#" className="text-primary hover:opacity-70 transition-opacity" aria-label="Instagram">
                  <Instagram size={22} />
                </a>
                <a href="#" className="text-primary hover:opacity-70 transition-opacity" aria-label="Facebook">
                  <Facebook size={22} />
                </a>
              </div>

              {/* Map */}
              <div className="mt-8">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d155959.3531755799!2d4.764167955078157!3d52.354738899999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c63fb5949a7755%3A0x6600fd4cb7c0af8d!2sAmsterdam%2C%20Netherlands!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Location map"
                  className="grayscale opacity-80"
                />
              </div>
            </div>
          </ScrollFadeIn>
        </div>
      </section>
    </main>
  );
};

export default Contact;
