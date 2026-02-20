import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useCallback } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Over Ons" },
  { to: "/services", label: "Diensten" },
  { to: "/portfolio", label: "Gallerij" },
  { to: "/contact", label: "Contact" },
  { to: "/voorwaarden", label: "Voorwaarden" },
];

const homeSections = [
  { id: "about", label: "Over Ons" },
  { id: "services", label: "Diensten" },
  { id: "portfolio", label: "Gallerij" },
  { id: "testimonials", label: "Recensies" },
];

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = location.pathname === "/";

  const scrollToSection = useCallback(
    (id: string) => {
      setMobileOpen(false);
      if (isHome) {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate("/");
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    },
    [isHome, navigate]
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border/50">
      <nav className="flex items-center justify-between px-6 md:px-12 lg:px-24 py-4">
        <Link to="/" className="font-heading text-2xl tracking-widest text-foreground uppercase">
          Suha Events
        </Link>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {isHome ? (
            <>
              <li>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="font-body text-sm tracking-wider uppercase transition-colors duration-300 hover:text-primary text-muted-foreground"
                >
                  Home
                </button>
              </li>
              {homeSections.map((sec) => (
                <li key={sec.id}>
                  <button
                    onClick={() => scrollToSection(sec.id)}
                    className="font-body text-sm tracking-wider uppercase transition-colors duration-300 hover:text-primary text-muted-foreground"
                  >
                    {sec.label}
                  </button>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="font-body text-sm tracking-wider uppercase transition-colors duration-300 hover:text-primary text-muted-foreground"
                >
                  Contact
                </Link>
              </li>
            </>
          ) : (
            navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`font-body text-sm tracking-wider uppercase transition-colors duration-300 hover:text-primary ${
                    location.pathname === link.to ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))
          )}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu openen"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background border-b border-border px-6 pb-6">
          <ul className="flex flex-col gap-4">
            {isHome ? (
              <>
                <li>
                  <button
                    onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); setMobileOpen(false); }}
                    className="font-body text-sm tracking-wider uppercase text-muted-foreground"
                  >
                    Home
                  </button>
                </li>
                {homeSections.map((sec) => (
                  <li key={sec.id}>
                    <button
                      onClick={() => scrollToSection(sec.id)}
                      className="font-body text-sm tracking-wider uppercase text-muted-foreground"
                    >
                      {sec.label}
                    </button>
                  </li>
                ))}
                <li>
                  <Link to="/contact" onClick={() => setMobileOpen(false)} className="font-body text-sm tracking-wider uppercase text-muted-foreground">
                    Contact
                  </Link>
                </li>
              </>
            ) : (
              navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`font-body text-sm tracking-wider uppercase transition-colors duration-300 ${
                      location.pathname === link.to ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;