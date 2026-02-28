export function CraftMaterials() {
  const materials = [
    {
      name: "Full-Grain Leather",
      description: "The highest quality leather with natural grain intact, sourced from certified tanneries. Available in multiple colors and finishes."
    },
    {
      name: "Top-Grain Leather",
      description: "Refined surface with consistent texture and appearance. Ideal for products requiring uniformity and durability."
    },
    {
      name: "Nubuck & Suede",
      description: "Soft-touch finishes with distinctive texture. Suitable for contemporary designs and special collections."
    },
    {
      name: "Exotic Leathers",
      description: "Python, crocodile, and ostrich options available with full CITES compliance documentation."
    }
  ];

  const hardware = [
    {
      name: "Buckles & Closures",
      description: "Custom buckle development in brass, nickel, and antiqued finishes. Logo engraving and custom plating available."
    },
    {
      name: "Zippers",
      description: "YKK and branded zipper options in multiple metals and colors. Custom zipper pulls can be developed."
    },
    {
      name: "Rivets & Studs",
      description: "Decorative and functional hardware elements in various shapes, sizes, and finishes."
    },
    {
      name: "Chains & Straps",
      description: "Metal chains and adjustable strap hardware to complement bag designs."
    }
  ];

  const techniques = [
    {
      name: "Edge Painting",
      description: "Hand-applied or machine edge paint in custom colors for a refined finish."
    },
    {
      name: "Stitching",
      description: "Precision machine stitching or hand saddle-stitching for premium constructions."
    },
    {
      name: "Embossing",
      description: "Logo embossing, debossing, and hot stamping for brand customization."
    },
    {
      name: "Lining Options",
      description: "Fabric, suede, or leather linings with custom color matching and logo printing."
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
            Craft & Materials
          </h1>
          <p 
            className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Detail-oriented material selection and construction techniques define our approach. 
            We work with certified leather suppliers and provide technical guidance throughout the development process.
          </p>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 
                className="text-3xl md:text-4xl mb-6 text-primary"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Leather Materials
              </h2>
              <p 
                className="text-base text-muted-foreground mb-8 leading-relaxed"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                We source from certified tanneries with documented traceability and quality standards. 
                Material selection support is provided during development, with guidance on appropriate 
                leather types, weights, and finishes for your product requirements.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1595066989325-465d1db69c99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
                alt="Leather materials"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {materials.map((item, index) => (
              <div key={index} className="border-l-2 border-primary pl-6">
                <h3 
                  className="text-lg mb-2 text-primary"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {item.name}
                </h3>
                <p 
                  className="text-sm text-muted-foreground leading-relaxed"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hardware Section */}
      <section className="py-16 lg:py-24 bg-secondary/20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1760085160766-ed473efe941e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
                alt="Metal hardware"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 
                className="text-3xl md:text-4xl mb-6 text-primary"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Hardware & Finishes
              </h2>
              <p 
                className="text-base text-muted-foreground mb-8 leading-relaxed"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                Custom buckles, zippers, and metal fittings in brass, nickel, and antiqued finishes. 
                Logo engraving and custom plating options available to match your brand specifications.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {hardware.map((item, index) => (
              <div key={index} className="border-l-2 border-primary pl-6">
                <h3 
                  className="text-lg mb-2 text-primary"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {item.name}
                </h3>
                <p 
                  className="text-sm text-muted-foreground leading-relaxed"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Techniques Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 
                className="text-3xl md:text-4xl mb-6 text-primary"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Construction Techniques
              </h2>
              <p 
                className="text-base text-muted-foreground mb-8 leading-relaxed"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                Precision construction methods including edge painting, saddle stitching, and custom embossing. 
                Each technique is selected based on product requirements and brand aesthetic.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1682718619781-252f23e21132?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
                alt="Leather crafting"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {techniques.map((item, index) => (
              <div key={index} className="border-l-2 border-primary pl-6">
                <h3 
                  className="text-lg mb-2 text-primary"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {item.name}
                </h3>
                <p 
                  className="text-sm text-muted-foreground leading-relaxed"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sampling Process */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 
              className="text-3xl md:text-4xl mb-6 text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Sampling & Development Process
            </h2>
            <p 
              className="text-base text-muted-foreground mb-12"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              We support multiple sampling rounds with detailed feedback integration. Material swatches, 
              hardware samples, and construction prototypes are provided throughout the development cycle.
            </p>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div>
                <div className="text-4xl mb-4 text-primary" style={{ fontFamily: 'var(--font-serif)' }}>01</div>
                <h3 className="text-lg mb-2 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>Initial Consultation</h3>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
                  Review design requirements, material preferences, and technical specifications
                </p>
              </div>
              <div>
                <div className="text-4xl mb-4 text-primary" style={{ fontFamily: 'var(--font-serif)' }}>02</div>
                <h3 className="text-lg mb-2 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>Sample Development</h3>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
                  Create initial samples with feedback rounds and refinement
                </p>
              </div>
              <div>
                <div className="text-4xl mb-4 text-primary" style={{ fontFamily: 'var(--font-serif)' }}>03</div>
                <h3 className="text-lg mb-2 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>Production</h3>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
                  Quality-controlled production with inspection and export documentation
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
            Request Material Samples
          </h2>
          <p 
            className="text-base text-primary-foreground/80 max-w-2xl mx-auto mb-8"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Leather swatches, hardware samples, and construction references available upon request.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-colors"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
