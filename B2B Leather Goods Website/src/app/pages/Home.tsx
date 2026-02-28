import { Link } from "react-router";
import { HeroCarousel } from "../components/HeroCarousel";
import { CategoryCard } from "../components/CategoryCard";
import { CapabilityCard } from "../components/CapabilityCard";
import { CaseStudyCard } from "../components/CaseStudyCard";
import { 
  Package, 
  Palette, 
  Settings, 
  ClipboardCheck, 
  Shield, 
  Plane,
  Mail,
  Download
} from "lucide-react";

export function Home() {
  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1772026251816-a6d382c67b3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
      label: "Finished Products",
      description: "Refined leather goods, thoughtfully constructed"
    },
    {
      image: "https://images.unsplash.com/photo-1762610685343-c3b059026121?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
      label: "Hardware Details",
      description: "Premium metal finishes and custom fixtures"
    },
    {
      image: "https://images.unsplash.com/photo-1763674292700-317879c2038c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
      label: "Craftsmanship",
      description: "Precision stitching and edge finishing"
    },
    {
      image: "https://images.unsplash.com/photo-1771153689015-cfc0db48ae27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
      label: "Materials",
      description: "Carefully selected leather textures and tones"
    }
  ];

  const categories = [
    {
      image: "https://images.unsplash.com/photo-1593527658229-95d536591c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Handbags",
      description: "From structured totes to soft hobo styles, developed to your specifications"
    },
    {
      image: "https://images.unsplash.com/photo-1760624089496-01ae68a92d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Wallets",
      description: "Bi-fold, tri-fold, card cases — refined silhouettes with custom branding"
    },
    {
      image: "https://images.unsplash.com/photo-1771153128989-756d9be2ba50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Belts",
      description: "Classic and contemporary belt designs with custom hardware options"
    },
    {
      image: "https://images.unsplash.com/photo-1761275389856-3c4f7d61b623?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Small Leather Goods",
      description: "Key holders, cardholders, and accessories to complete your collection"
    }
  ];

  const craftMaterials = [
    {
      image: "https://images.unsplash.com/photo-1595066989325-465d1db69c99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Materials",
      description: "Full-grain, top-grain, and specialty leathers sourced from certified tanneries"
    },
    {
      image: "https://images.unsplash.com/photo-1760085160766-ed473efe941e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Hardware & Finishes",
      description: "Custom buckles, zippers, and fittings in brass, nickel, and antiqued finishes"
    },
    {
      image: "https://images.unsplash.com/photo-1682718619781-252f23e21132?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Craft Details",
      description: "Hand-stitching, edge painting, embossing, and precision construction techniques"
    }
  ];

  const caseStudies = [
    {
      clientType: "European Fashion Label",
      projectTitle: "Seasonal capsule development for a European fashion label",
      description: "Supported design, sampling, and production of a 12-piece leather goods capsule, delivered in time for seasonal launch with full compliance documentation.",
      image: "https://images.unsplash.com/photo-1760287363707-851f4780b98c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
    },
    {
      clientType: "Boutique Retail Program",
      projectTitle: "Private-label wallets for a boutique retail program",
      description: "Developed custom wallet designs with embossed branding, coordinated leather selection, and managed production through quality control and export.",
      image: "https://images.unsplash.com/photo-1765371513492-264506c3ad09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
    },
    {
      clientType: "Corporate Gifting",
      projectTitle: "Leather gifting program with branded packaging",
      description: "Created bespoke leather accessories with logo embossing and coordinated luxury packaging for a corporate client's annual gifting program.",
      image: "https://images.unsplash.com/photo-1765887986673-953fccf56464?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section>
        <HeroCarousel slides={heroSlides} />
        
        {/* Hero Content */}
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Where Leather Takes Shape with Intention
            </h1>
            <p 
              className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Supporting European brands, retailers, and wholesalers with custom leather goods development, 
              material coordination, sampling support, and export-ready production.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center" style={{ fontFamily: 'var(--font-sans)' }}>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Request a Quote</span>
              </Link>
              <button className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border hover:bg-secondary transition-colors">
                <Download className="w-4 h-4" />
                <span>Download Catalog</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Preview */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl mb-4 text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Collections
            </h2>
            <p 
              className="text-base text-muted-foreground max-w-2xl mx-auto"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Explore our range of leather goods categories, each customizable to your brand specifications
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {categories.map((category, index) => (
              <CategoryCard key={index} {...category} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/collections"
              className="inline-block text-sm tracking-wide border-b border-primary pb-1 hover:border-primary/50 transition-colors"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              View All Collections
            </Link>
          </div>
        </div>
      </section>

      {/* Our Approach / Capabilities */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl mb-4 text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Development & Production Capabilities
            </h2>
            <p 
              className="text-base text-muted-foreground max-w-2xl mx-auto"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              A comprehensive approach to leather goods development, from concept to delivery
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            <CapabilityCard
              icon={<Package className="w-6 h-6" />}
              title="Custom Development"
              description="Collaborative design development from initial concept through sampling and final production"
            />
            <CapabilityCard
              icon={<Palette className="w-6 h-6" />}
              title="Material Coordination"
              description="Access to certified tanneries and leather suppliers with guidance on selection and sourcing"
            />
            <CapabilityCard
              icon={<Settings className="w-6 h-6" />}
              title="Hardware & Logo Customization"
              description="Custom buckles, zippers, and brand embossing or embroidery to your specifications"
            />
            <CapabilityCard
              icon={<ClipboardCheck className="w-6 h-6" />}
              title="Sampling Support"
              description="Multiple sampling rounds with detailed feedback integration and refinement"
            />
            <CapabilityCard
              icon={<Shield className="w-6 h-6" />}
              title="Quality Control"
              description="Rigorous inspection protocols aligned with European retail and compliance standards"
            />
            <CapabilityCard
              icon={<Plane className="w-6 h-6" />}
              title="Export Support"
              description="Documentation, logistics coordination, and delivery to European distribution points"
            />
          </div>
          <div className="text-center mt-12">
            <Link
              to="/craft-materials"
              className="inline-block text-sm tracking-wide border-b border-primary pb-1 hover:border-primary/50 transition-colors"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Learn More About Our Process
            </Link>
          </div>
        </div>
      </section>

      {/* Craft & Materials Preview */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl mb-4 text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Craft & Materials
            </h2>
            <p 
              className="text-base text-muted-foreground max-w-2xl mx-auto"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Detail-oriented material selection and construction techniques that define our work
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {craftMaterials.map((item, index) => (
              <CategoryCard key={index} {...item} href="/craft-materials" />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/craft-materials"
              className="inline-block text-sm tracking-wide border-b border-primary pb-1 hover:border-primary/50 transition-colors"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Explore Materials & Techniques
            </Link>
          </div>
        </div>
      </section>

      {/* Quality & Compliance */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 
              className="text-3xl md:text-4xl mb-6 text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Quality & Compliance
            </h2>
            <p 
              className="text-base text-muted-foreground mb-12"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Our production processes are certified and documented to support European sourcing requirements
            </p>
            
            {/* Certifications */}
            <div className="flex flex-wrap justify-center gap-12 mb-12">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 border border-border flex items-center justify-center">
                  <span className="text-sm font-medium" style={{ fontFamily: 'var(--font-sans)' }}>ISO 9001</span>
                </div>
                <p className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>Quality Management</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 border border-border flex items-center justify-center">
                  <span className="text-sm font-medium" style={{ fontFamily: 'var(--font-sans)' }}>C-TPAT</span>
                </div>
                <p className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>Supply Chain Security</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 border border-border flex items-center justify-center">
                  <span className="text-sm font-medium" style={{ fontFamily: 'var(--font-sans)' }}>SMETA</span>
                </div>
                <p className="text-xs text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>Ethical Audit</p>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mb-8" style={{ fontFamily: 'var(--font-sans)' }}>
              Compliance and quality documentation available upon request. Built to support structured sourcing and export requirements.
            </p>
            
            <Link
              to="/quality-compliance"
              className="inline-block text-sm tracking-wide border-b border-primary pb-1 hover:border-primary/50 transition-colors"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              View Compliance Details
            </Link>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl mb-4 text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Case Highlights
            </h2>
            <p 
              className="text-base text-muted-foreground max-w-2xl mx-auto"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Examples of recent collaborations with European brands and retailers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {caseStudies.map((study, index) => (
              <CaseStudyCard key={index} {...study} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/case-studies"
              className="inline-block text-sm tracking-wide border-b border-primary pb-1 hover:border-primary/50 transition-colors"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              View All Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl mb-6"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Let's Discuss Your Next Leather Goods Project
          </h2>
          <p 
            className="text-base md:text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-10"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            We support custom development, sourcing coordination, and export-ready delivery for European brands and retailers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center" style={{ fontFamily: 'var(--font-sans)' }}>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Request a Quote</span>
            </Link>
            <button className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
              <Download className="w-4 h-4" />
              <span>Download Catalog</span>
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
