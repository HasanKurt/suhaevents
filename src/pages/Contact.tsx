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

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const payload = {
      name: formData.name,
      email: formData.email,
      message: [
        formData.phone ? `Telefoon: ${formData.phone}` : '',
        formData.message,
      ].filter(Boolean).join('\n\n'),
      category: formData.eventType || 'anders',
    };

    try {
      const res = await fetch(
        'https://suhaevents-backend-aqavhbcedug9d8cq.germanywestcentral-01.azurewebsites.net/',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );
      if (!res.ok) throw new Error(`Status ${res.status}`);
      setSubmitted(true);
    } catch (err) {
      setError('Er ging iets mis bij het verzenden. Probeer het opnieuw of neem direct contact op via WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      {/* Header */}
      <section className="pt-32 pb-12 section-padding text-center">
        <ScrollFadeIn>
          <p className="font-body text-sm tracking-wider uppercase text-muted-foreground mb-4">Neem Contact Op</p>
          <h1 className="heading-xl text-foreground mb-6">Contact</h1>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            We horen graag over jouw aankomende evenement. Neem contact op en laten we samen iets moois plannen.
          </p>
        </ScrollFadeIn>
      </section>

      <section className="section-padding pt-0">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <ScrollFadeIn>
            {submitted ? (
              <div className="bg-secondary p-12 text-center">
                <h3 className="heading-md text-foreground mb-4">Bedankt!</h3>
                <p className="body-base text-muted-foreground">
                  We hebben je bericht ontvangen en nemen binnen 24 uur contact met je op.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-body text-sm tracking-wider uppercase text-muted-foreground mb-2">
                    Naam *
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
                    E-mail *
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
                    Telefoon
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
                    Type Evenement
                  </label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full bg-transparent border-b border-border py-3 font-body text-foreground focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">Selecteer een type evenement</option>
                    <option value="bruiloft">Bruiloft</option>
                    <option value="zakelijk">Zakelijk Evenement</option>
                    <option value="verjaardag">Verjaardagsfeest</option>
                    <option value="babyshower">Babyshower</option>
                    <option value="genderreveal">Gender Reveal</option>
                    <option value="verloving">Verloving</option>
                    <option value="anders">Anders</option>
                  </select>
                </div>
                <div>
                  <label className="block font-body text-sm tracking-wider uppercase text-muted-foreground mb-2">
                    Bericht *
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
                {error && (
                  <p className="body-base text-destructive">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-body text-sm tracking-wider uppercase px-10 py-4 hover:opacity-90 transition-opacity duration-300 disabled:opacity-50"
                >
                  <Send size={16} />
                  {submitting ? 'Versturen...' : 'Verstuur Bericht'}
                </button>
              </form>
            )}
          </ScrollFadeIn>

          {/* Contact Info + Map */}
          <ScrollFadeIn delay={200}>
            <div className="space-y-8">
              <div>
                <h3 className="heading-md text-foreground mb-6">Contactgegevens</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-4 body-base text-muted-foreground">
                    <Mail size={18} className="text-primary" /> suhaeventsnl@gmail.com
                  </li>
                  <li className="flex items-center gap-4 body-base text-muted-foreground">
                    <Phone size={18} className="text-primary" /> 06 53 31 97 20
                  </li>
                  <li className="flex items-center gap-4 body-base text-muted-foreground">
                    <MapPin size={18} className="text-primary" /> Ede, Nederland
                  </li>
                </ul>
              </div>

              <div className="flex gap-4">
                <a href="https://instagram.com/suha_events" target="_blank" rel="noopener noreferrer" className="text-primary hover:opacity-70 transition-opacity" aria-label="Instagram">
                  <Instagram size={22} />
                </a>
                <a href="#" className="text-primary hover:opacity-70 transition-opacity" aria-label="Facebook">
                  <Facebook size={22} />
                </a>
              </div>

              {/* Map */}
              <div className="mt-8">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d39267.44073507655!2d5.629444!3d52.0381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c7ab5e8e8c6e3f%3A0x4008e0a3b33b8e0!2sEde%2C%20Nederland!5e0!3m2!1snl!2snl!4v1700000000000!5m2!1snl!2snl"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Locatie kaart"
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