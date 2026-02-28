import { CaseStudyCard } from "../components/CaseStudyCard";

export function CaseStudies() {
  const caseStudies = [
    {
      clientType: "European Fashion Label",
      projectTitle: "Seasonal capsule development for a European fashion label",
      description: "Supported design, sampling, and production of a 12-piece leather goods capsule. Collaborated on material selection, hardware customization, and branding details. Delivered production in time for seasonal launch with full ISO 9001 quality documentation and compliance certificates for European import.",
      image: "https://images.unsplash.com/photo-1760287363707-851f4780b98c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
    },
    {
      clientType: "Boutique Retail Program",
      projectTitle: "Private-label wallets for a boutique retail program",
      description: "Developed custom wallet designs with embossed branding for a boutique retailer's private label program. Coordinated leather color matching to brand standards, managed three sampling rounds with refinements, and produced 2,500 units with quality control inspection and export documentation to France.",
      image: "https://images.unsplash.com/photo-1765371513492-264506c3ad09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
    },
    {
      clientType: "Corporate Gifting",
      projectTitle: "Leather gifting program with branded packaging",
      description: "Created bespoke leather accessories including cardholders and key fobs with logo embossing for a corporate client's annual gifting program. Coordinated luxury packaging with custom inserts and branding. Delivered 1,000 gift sets with individual quality inspection and white-glove packaging.",
      image: "https://images.unsplash.com/photo-1765887986673-953fccf56464?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
    },
    {
      clientType: "Wholesale Collection",
      projectTitle: "Belt collection for European wholesaler",
      description: "Designed and produced a 6-style belt collection for a European accessories wholesaler. Developed custom buckle designs with antiqued brass finish, coordinated vegetable-tanned leather sourcing, and managed production of 3,000 units across multiple sizes. Delivered with full material traceability documentation.",
      image: "https://images.unsplash.com/photo-1771153128989-756d9be2ba50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
    },
    {
      clientType: "Handbag Brand",
      projectTitle: "Structured tote development for emerging brand",
      description: "Partnered with an emerging handbag brand to develop their signature structured tote. Provided technical guidance on construction methods, recommended appropriate leather weight and finish, sourced custom hardware, and supported three prototype rounds before production. Delivered 500 units for their launch collection.",
      image: "https://images.unsplash.com/photo-1593527658229-95d536591c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
    },
    {
      clientType: "Luxury Retailer",
      projectTitle: "Small leather goods program for luxury department store",
      description: "Developed a curated range of small leather goods for a European luxury department store's private label. Included wallets, cardholders, and passport covers with refined construction details. Coordinated logo embossing, edge painting, and premium lining selections. Produced 4,000 units with SKU-level traceability and compliance documentation.",
      image: "https://images.unsplash.com/photo-1761275389856-3c4f7d61b623?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
    }
  ];

  return (
    <div>
      {/* Page Header */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl mb-6 text-primary"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Case Studies
          </h1>
          <p 
            className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Examples of recent collaborations with European brands, retailers, and wholesalers. 
            Each project represents a partnership approach to custom leather goods development, 
            from initial concept through production and delivery.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {caseStudies.map((study, index) => (
              <CaseStudyCard key={index} {...study} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-16 lg:py-24 bg-secondary/20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 
              className="text-3xl md:text-4xl mb-6 text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Collaborative Development Process
            </h2>
            <p 
              className="text-base text-muted-foreground mb-12"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Each project follows a structured development process with clear milestones and communication
            </p>
            
            <div className="grid md:grid-cols-4 gap-8 text-left">
              <div>
                <div className="text-3xl mb-3 text-primary" style={{ fontFamily: 'var(--font-serif)' }}>01</div>
                <h3 className="text-base mb-2 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>Discovery</h3>
                <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                  Initial consultation to understand requirements, timeline, and budget
                </p>
              </div>
              <div>
                <div className="text-3xl mb-3 text-primary" style={{ fontFamily: 'var(--font-serif)' }}>02</div>
                <h3 className="text-base mb-2 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>Development</h3>
                <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                  Material selection, technical specs, and prototype development
                </p>
              </div>
              <div>
                <div className="text-3xl mb-3 text-primary" style={{ fontFamily: 'var(--font-serif)' }}>03</div>
                <h3 className="text-base mb-2 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>Sampling</h3>
                <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                  Multiple sampling rounds with feedback integration
                </p>
              </div>
              <div>
                <div className="text-3xl mb-3 text-primary" style={{ fontFamily: 'var(--font-serif)' }}>04</div>
                <h3 className="text-base mb-2 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>Production</h3>
                <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                  Quality-controlled production and export delivery
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-primary text-primary-foreground">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h2 
            className="text-2xl md:text-3xl mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Start Your Project
          </h2>
          <p 
            className="text-base text-primary-foreground/80 max-w-2xl mx-auto mb-8"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Discuss your leather goods development requirements with our team.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-colors"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Request a Quote
          </a>
        </div>
      </section>
    </div>
  );
}
