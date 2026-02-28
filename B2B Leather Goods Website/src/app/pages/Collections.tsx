import { CategoryCard } from "../components/CategoryCard";

export function Collections() {
  const handbags = [
    {
      image: "https://images.unsplash.com/photo-1593527658229-95d536591c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Structured Tote",
      description: "Classic silhouette with reinforced construction and custom hardware options"
    },
    {
      image: "https://images.unsplash.com/photo-1772026251816-a6d382c67b3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Soft Shoulder Bag",
      description: "Relaxed silhouette with adjustable straps and minimal detailing"
    },
    {
      image: "https://images.unsplash.com/photo-1593527658229-95d536591c83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Crossbody Bag",
      description: "Compact design with refined proportions and versatile styling"
    }
  ];

  const wallets = [
    {
      image: "https://images.unsplash.com/photo-1760624089496-01ae68a92d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Bi-Fold Wallet",
      description: "Classic bi-fold design with card slots and bill compartment"
    },
    {
      image: "https://images.unsplash.com/photo-1760624089496-01ae68a92d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Card Case",
      description: "Slim profile with card slots and central pocket for bills"
    },
    {
      image: "https://images.unsplash.com/photo-1760624089496-01ae68a92d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Zip-Around Wallet",
      description: "Secure closure with multiple compartments and organizational features"
    }
  ];

  const belts = [
    {
      image: "https://images.unsplash.com/photo-1771153128989-756d9be2ba50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Classic Belt",
      description: "Timeless design with custom buckle options and refined edge finishing"
    },
    {
      image: "https://images.unsplash.com/photo-1771153128989-756d9be2ba50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Reversible Belt",
      description: "Dual-finish design with rotating buckle mechanism"
    }
  ];

  const smallGoods = [
    {
      image: "https://images.unsplash.com/photo-1761275389856-3c4f7d61b623?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Key Holder",
      description: "Compact key organization with snap closure and ring attachment"
    },
    {
      image: "https://images.unsplash.com/photo-1761275389856-3c4f7d61b623?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Cardholder",
      description: "Minimalist design with multiple card slots and pull-tab feature"
    },
    {
      image: "https://images.unsplash.com/photo-1761275389856-3c4f7d61b623?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
      title: "Passport Cover",
      description: "Protective cover with card slots and document pocket"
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
            Collections
          </h1>
          <p 
            className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            A comprehensive range of leather goods categories, each customizable to your brand specifications. 
            From initial concept through sampling and production, we support your development process with material guidance, 
            technical expertise, and quality control.
          </p>
        </div>
      </section>

      {/* Handbags */}
      <section id="handbags" className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="mb-12">
            <h2 
              className="text-3xl md:text-4xl mb-4 text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Handbags
            </h2>
            <p 
              className="text-base text-muted-foreground max-w-2xl"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              From structured totes to soft hobo styles, developed to your specifications with custom hardware, 
              lining options, and branding details.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {handbags.map((item, index) => (
              <CategoryCard key={index} {...item} href="" />
            ))}
          </div>
        </div>
      </section>

      {/* Wallets */}
      <section id="wallets" className="py-16 lg:py-24 bg-secondary/20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="mb-12">
            <h2 
              className="text-3xl md:text-4xl mb-4 text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Wallets
            </h2>
            <p 
              className="text-base text-muted-foreground max-w-2xl"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Bi-fold, tri-fold, and card case designs with refined construction and custom logo placement options.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {wallets.map((item, index) => (
              <CategoryCard key={index} {...item} href="" />
            ))}
          </div>
        </div>
      </section>

      {/* Belts */}
      <section id="belts" className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="mb-12">
            <h2 
              className="text-3xl md:text-4xl mb-4 text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Belts
            </h2>
            <p 
              className="text-base text-muted-foreground max-w-2xl"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Classic and contemporary belt designs with custom buckle development and precise edge finishing.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {belts.map((item, index) => (
              <CategoryCard key={index} {...item} href="" />
            ))}
          </div>
        </div>
      </section>

      {/* Small Leather Goods */}
      <section id="small-leather-goods" className="py-16 lg:py-24 bg-secondary/20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="mb-12">
            <h2 
              className="text-3xl md:text-4xl mb-4 text-primary"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Small Leather Goods
            </h2>
            <p 
              className="text-base text-muted-foreground max-w-2xl"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              Key holders, cardholders, passport covers, and accessories to complete your collection.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {smallGoods.map((item, index) => (
              <CategoryCard key={index} {...item} href="" />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-primary text-primary-foreground">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <h2 
            className="text-2xl md:text-3xl mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Custom Development Available
          </h2>
          <p 
            className="text-base text-primary-foreground/80 max-w-2xl mx-auto mb-8"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            All collections can be adapted to your brand requirements with custom materials, hardware, and detailing.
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
