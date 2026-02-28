import { Link } from "react-router";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-border" style={{ fontFamily: 'var(--font-sans)' }}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Collections */}
          <div>
            <h3 className="text-sm tracking-wider uppercase mb-6 text-primary">Collections</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/collections#handbags" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Handbags
                </Link>
              </li>
              <li>
                <Link to="/collections#wallets" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Wallets
                </Link>
              </li>
              <li>
                <Link to="/collections#belts" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Belts
                </Link>
              </li>
              <li>
                <Link to="/collections#small-leather-goods" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Small Leather Goods
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm tracking-wider uppercase mb-6 text-primary">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Request a Quote
                </Link>
              </li>
              <li>
                <button className="text-sm text-muted-foreground hover:text-primary transition-colors text-left">
                  Download Catalog
                </button>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/craft-materials" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Sampling Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm tracking-wider uppercase mb-6 text-primary">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/craft-materials" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Craft & Materials
                </Link>
              </li>
              <li>
                <Link to="/quality-compliance" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Quality & Compliance
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Case Studies
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm tracking-wider uppercase mb-6 text-primary">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 text-muted-foreground" />
                <a href="mailto:contact@ateliercuir.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  contact@ateliercuir.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 text-muted-foreground" />
                <a href="tel:+33123456789" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  +33 1 23 45 67 89
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground" />
                <address className="text-sm text-muted-foreground not-italic">
                  Paris, France
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div style={{ fontFamily: 'var(--font-serif)' }}>
              <span className="text-lg tracking-tight text-primary">Atelier Cuir</span>
            </div>
            <div className="flex gap-6 text-xs text-muted-foreground">
              <Link to="/" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link to="/" className="hover:text-primary transition-colors">Terms & Conditions</Link>
              <span>© 2026 Atelier Cuir</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
