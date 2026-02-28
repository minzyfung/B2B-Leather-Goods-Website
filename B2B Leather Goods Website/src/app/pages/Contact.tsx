import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    projectType: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission would be handled here
    console.log("Form submitted:", formData);
    alert("Thank you for your inquiry. We will respond within 24 hours.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      {/* Page Header */}
      <section className="py-16 lg:py-24 bg-secondary/30">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl mb-6 text-primary"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Contact Us
          </h1>
          <p 
            className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            We welcome inquiries from European brands, retailers, and wholesalers. 
            Please provide details about your project requirements and we will respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Information */}
            <div>
              <h2 
                className="text-3xl md:text-4xl mb-8 text-primary"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Get in Touch
              </h2>
              
              <div className="space-y-8 mb-12" style={{ fontFamily: 'var(--font-sans)' }}>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-border text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base mb-1 text-primary">Email</h3>
                    <a href="mailto:contact@ateliercuir.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      contact@ateliercuir.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-border text-primary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base mb-1 text-primary">Phone</h3>
                    <a href="tel:+33123456789" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      +33 1 23 45 67 89
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-border text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base mb-1 text-primary">Office</h3>
                    <address className="text-sm text-muted-foreground not-italic">
                      Paris, France<br />
                      European Union
                    </address>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-secondary/20" style={{ fontFamily: 'var(--font-sans)' }}>
                <h3 className="text-base mb-3 text-primary">Business Hours</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  Monday – Friday: 9:00 – 18:00 CET
                </p>
                <p className="text-sm text-muted-foreground">
                  We respond to all inquiries within 24 business hours
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6" style={{ fontFamily: 'var(--font-sans)' }}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm mb-2 text-primary">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm mb-2 text-primary">
                      Company *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm mb-2 text-primary">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm mb-2 text-primary">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-sm mb-2 text-primary">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">Select project type</option>
                    <option value="new-development">New Product Development</option>
                    <option value="private-label">Private Label / Wholesale</option>
                    <option value="sampling">Sampling Request</option>
                    <option value="corporate-gifting">Corporate Gifting</option>
                    <option value="general-inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm mb-2 text-primary">
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Please provide details about your project including product types, quantities, timeline, and any specific requirements..."
                    className="w-full px-4 py-3 border border-border bg-white focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry</span>
                </button>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to our privacy policy. 
                  We will only use your information to respond to your inquiry.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="py-16 lg:py-24 bg-secondary/20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto">
            <h2 
              className="text-3xl md:text-4xl mb-8 text-primary text-center"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              What to Include in Your Inquiry
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8" style={{ fontFamily: 'var(--font-sans)' }}>
              <div className="space-y-4">
                <h3 className="text-lg text-primary">Product Information</h3>
                <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                  <li>Product categories of interest</li>
                  <li>Estimated quantities per style</li>
                  <li>Material preferences (if known)</li>
                  <li>Hardware and finishing requirements</li>
                  <li>Branding and customization needs</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg text-primary">Project Details</h3>
                <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                  <li>Intended launch or delivery timeline</li>
                  <li>Budget range (if established)</li>
                  <li>Sampling requirements</li>
                  <li>Compliance or certification needs</li>
                  <li>Delivery destination</li>
                </ul>
              </div>
            </div>

            <div className="mt-12 p-6 bg-white text-center">
              <p className="text-sm text-muted-foreground" style={{ fontFamily: 'var(--font-sans)' }}>
                For sampling requests, material swatches, or technical specifications, 
                please mention this in your message and we will provide detailed information and pricing.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
