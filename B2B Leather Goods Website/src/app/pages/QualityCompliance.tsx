import { Shield, FileCheck, Truck, CheckCircle } from "lucide-react";

export function QualityCompliance() {
  const certifications = [
    {
      name: "ISO 9001",
      description: "Quality Management System",
      details: "Our production facility is ISO 9001 certified, ensuring consistent quality management processes from raw material inspection through final product delivery."
    },
    {
      name: "C-TPAT",
      description: "Customs-Trade Partnership Against Terrorism",
      details: "C-TPAT certified facility with documented supply chain security measures for efficient customs clearance and export to North America and Europe."
    },
    {
      name: "SMETA",
      description: "Sedex Members Ethical Trade Audit",
      details: "SMETA audit report available upon request. Covers labor standards, health and safety, environmental practices, and business ethics."
    }
  ];

  const qualityStandards = [
    {
      icon: <FileCheck className="w-6 h-6" />,
      title: "Material Inspection",
      description: "All incoming leather and components are inspected for quality, color consistency, and compliance with specifications before production."
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "In-Process Quality Control",
      description: "Regular inspections during production ensure consistency in stitching, edge finishing, hardware installation, and assembly."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Final Inspection",
      description: "100% final inspection before packing, including dimensional checks, functionality tests, and cosmetic evaluation."
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: "Export Documentation",
      description: "Complete documentation package including commercial invoice, packing list, certificates of origin, and compliance reports as required."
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
            Quality & Compliance
          </h1>
          <p 
            className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Our production processes are certified and documented to support European sourcing requirements. 
            We maintain rigorous quality control standards and provide comprehensive compliance documentation for all shipments.
          </p>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl mb-4 text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Certifications & Standards
            </h2>
            <p 
              className="text-base text-muted-foreground max-w-2xl mx-auto"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Our facility maintains internationally recognized certifications to support structured sourcing programs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-16">
            {certifications.map((cert, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 mx-auto mb-6 border-2 border-primary flex items-center justify-center">
                  <span className="text-xl font-medium text-primary" style={{ fontFamily: 'var(--font-sans)' }}>
                    {cert.name}
                  </span>
                </div>
                <h3 className="text-lg mb-3 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>
                  {cert.description}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                  {cert.details}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center p-8 bg-secondary/30">
            <p className="text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
              Certification documents and audit reports available upon request for qualified sourcing inquiries.
            </p>
          </div>
        </div>
      </section>

      {/* Quality Control Process */}
      <section className="py-16 lg:py-24 bg-secondary/20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl mb-4 text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Quality Control Process
            </h2>
            <p 
              className="text-base text-muted-foreground max-w-2xl mx-auto"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Multi-stage inspection protocol designed to meet European retail quality standards
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {qualityStandards.map((standard, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center border border-primary text-primary">
                  {standard.icon}
                </div>
                <div>
                  <h3 className="text-lg mb-2 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>
                    {standard.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                    {standard.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Material Compliance */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto">
            <h2 
              className="text-3xl md:text-4xl mb-6 text-primary text-center"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Material Compliance & Traceability
            </h2>
            <p 
              className="text-base text-muted-foreground mb-12 text-center"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              All materials are sourced from certified suppliers with documented traceability
            </p>

            <div className="space-y-6">
              <div className="border-l-2 border-primary pl-6">
                <h3 className="text-lg mb-2 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>
                  Leather Sourcing
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                  All leather is sourced from LWG (Leather Working Group) certified tanneries where available. 
                  Tannery certificates and material declarations provided for compliance requirements.
                </p>
              </div>

              <div className="border-l-2 border-primary pl-6">
                <h3 className="text-lg mb-2 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>
                  Chemical Compliance
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                  Testing available for REACH, California Prop 65, and other chemical compliance standards. 
                  Test reports from accredited laboratories provided as needed.
                </p>
              </div>

              <div className="border-l-2 border-primary pl-6">
                <h3 className="text-lg mb-2 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>
                  CITES Documentation
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                  For exotic leather products, full CITES permit documentation and export licenses arranged. 
                  Experience with international regulations for protected species materials.
                </p>
              </div>

              <div className="border-l-2 border-primary pl-6">
                <h3 className="text-lg mb-2 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>
                  Packaging Materials
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed" style={{ fontFamily: 'var(--font-sans)' }}>
                  Sustainable packaging options available including FSC-certified boxes and recycled content materials. 
                  Custom packaging development supported.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Export & Logistics */}
      <section className="py-16 lg:py-24 bg-secondary/20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 
              className="text-3xl md:text-4xl mb-6 text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Export Support
            </h2>
            <p 
              className="text-base text-muted-foreground mb-8"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              We coordinate complete export documentation and logistics for delivery to European distribution points. 
              Our team manages customs requirements, freight forwarding, and delivery coordination to ensure smooth 
              receipt of your goods.
            </p>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="p-6 bg-white">
                <h3 className="text-lg mb-2 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>
                  Documentation Package
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1" style={{ fontFamily: 'var(--font-sans)' }}>
                  <li>• Commercial Invoice</li>
                  <li>• Packing List</li>
                  <li>• Certificate of Origin</li>
                  <li>• Compliance Declarations</li>
                  <li>• Test Reports (as required)</li>
                </ul>
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-lg mb-2 text-primary" style={{ fontFamily: 'var(--font-sans)' }}>
                  Logistics Coordination
                </h3>
                <ul className="text-sm text-muted-foreground space-y-1" style={{ fontFamily: 'var(--font-sans)' }}>
                  <li>• Freight forwarding arrangement</li>
                  <li>• Customs clearance support</li>
                  <li>• Delivery to EU distribution</li>
                  <li>• Shipment tracking</li>
                  <li>• Insurance coverage</li>
                </ul>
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
            Request Compliance Documentation
          </h2>
          <p 
            className="text-base text-primary-foreground/80 max-w-2xl mx-auto mb-8"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Certificates, audit reports, and test documentation available for qualified sourcing inquiries.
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
