import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Download, Mail } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/collections", label: "Collections" },
    { path: "/craft-materials", label: "Craft & Materials" },
    { path: "/quality-compliance", label: "Quality & Compliance" },
    { path: "/case-studies", label: "Case Studies" },
    { path: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center" style={{ fontFamily: 'var(--font-serif)' }}>
            <span className="text-xl lg:text-2xl tracking-tight text-primary">Atelier Cuir</span>
          </Link>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2" style={{ fontFamily: 'var(--font-sans)' }}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm tracking-wide transition-colors ${
                  isActive(link.path)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3" style={{ fontFamily: 'var(--font-sans)' }}>
            <Link
              to="/contact"
              className="flex items-center gap-2 px-4 py-2 text-sm border border-border hover:bg-secondary transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Request Quote</span>
            </Link>
            <button className="flex items-center gap-2 px-4 py-2 text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
              <Download className="w-4 h-4" />
              <span>Catalog</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-6 border-t border-border mt-2" style={{ fontFamily: 'var(--font-sans)' }}>
            <nav className="flex flex-col gap-4 pt-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm tracking-wide transition-colors ${
                    isActive(link.path)
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-3 mt-6">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-3 text-sm border border-border hover:bg-secondary transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Request Quote</span>
              </Link>
              <button className="flex items-center justify-center gap-2 px-4 py-3 text-sm bg-primary text-primary-foreground">
                <Download className="w-4 h-4" />
                <span>Download Catalog</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
