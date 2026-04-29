import { Link } from "react-router-dom";
import { Globe2, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Globe2 className="text-[var(--primary)] w-6 h-6" />
              <span className="font-display font-bold text-xl">
                Viza<span className="text-[var(--accent)]">Elite</span>
              </span>
            </div>
            <p className="text-foreground-muted text-sm leading-relaxed max-w-xs font-body">
              A premium immigration consultancy delivering expertly crafted visa
              solutions for individuals and businesses across 60+ countries.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[var(--primary)] mb-5 font-body font-medium">
              Navigation
            </h4>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Case Studies", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      to={`/${item === "Home" ? "" : item.toLowerCase().replace(" ", "-")}`}
                      className="text-sm text-foreground-muted hover:text-[var(--primary)] transition-colors font-body"
                    >
                      {item}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[var(--primary)] mb-5 font-body font-medium">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-foreground-muted font-body">
                <MapPin className="w-4 h-4 text-[var(--primary)] mt-0.5 flex-shrink-0" />
                <span>
                  Level 12, Empire Tower
                  <br />
                  Business Bay, Dubai, UAE
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-foreground-muted font-body">
                <Phone className="w-4 h-4 text-[var(--primary)]" />
                +971 4 000 0000
              </li>
              <li className="flex items-center gap-3 text-sm text-foreground-muted font-body">
                <Mail className="w-4 h-4 text-[var(--primary)]" />
                hello@vizaelite.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground-muted font-body">
            © {new Date().getFullYear()} VizaElite Consultancy. All rights
            reserved.
          </p>
          <p className="text-xs text-foreground/20 font-body">
            Privacy Policy · Terms of Service · Cookie Policy
          </p>
        </div>
      </div>
    </footer>
  );
}
