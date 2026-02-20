import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl tracking-widest uppercase mb-4">Suha Events</h3>
            <p className="body-base opacity-80">
              Wij creëren onvergetelijke momenten met elegantie, warmte en oog voor elk detail.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-sm tracking-wider uppercase mb-4 opacity-60">Snelle Links</h4>
            <ul className="space-y-2">
              {[
                { to: "/about", label: "Over Ons" },
                { to: "/services", label: "Diensten" },
                { to: "/portfolio", label: "Gallerij" },
                { to: "/contact", label: "Contact" },
                { to: "/voorwaarden", label: "Algemene Voorwaarden" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="body-base opacity-80 hover:opacity-100 transition-opacity duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-sm tracking-wider uppercase mb-4 opacity-60">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 body-base opacity-80">
                <Mail size={16} /> suhaeventsnl@gmail.com
              </li>
              <li className="flex items-center gap-3 body-base opacity-80">
                <Phone size={16} /> 06 53 31 97 20
              </li>
              <li className="flex items-center gap-3 body-base opacity-80">
                <MapPin size={16} /> Ede, Nederland
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a href="https://instagram.com/suhaevents.nl" target="_blank" rel="noopener noreferrer" className="opacity-80 hover:opacity-100 transition-opacity" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="opacity-80 hover:opacity-100 transition-opacity" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-sm opacity-60">© 2026 Suha Events. Alle rechten voorbehouden.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;