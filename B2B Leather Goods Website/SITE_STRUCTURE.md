# Atelier Cuir - B2B Leather Goods Website Structure

## Design Philosophy
Premium B2B leather goods website with quiet luxury aesthetic inspired by Hermès, Louis Vuitton, and Prada, adapted for OEM/wholesale/private label supplier serving European brands, retailers, and wholesalers.

## Color Palette
- Background: Warm white (#fafaf8)
- Primary text: Deep brown (#2a2721)
- Secondary backgrounds: Stone/neutral (#e8e6e1, #f5f4f0)
- Accent: Warm beige (#d4cfc4)

## Typography
- Serif: Playfair Display (headers, hero titles)
- Sans-serif: Inter (body text, navigation, captions)

## Website Structure

### Navigation
Main menu (centered):
- Home
- Collections
- Craft & Materials
- Quality & Compliance
- Case Studies
- Contact

Right-side actions:
- Request a Quote
- Download Catalog

### Pages

#### 1. Homepage (`/`)
**Hero Section**
- 4-slide carousel showcasing:
  - Finished bag close-up
  - Metal hardware detail
  - Craft detail (stitching)
  - Leather material texture
- Main title: "Where Leather Takes Shape with Intention"
- Subtitle explaining B2B services
- CTAs: Request Quote, Download Catalog

**Collections Preview**
- 4 categories: Handbags, Wallets, Belts, Small Leather Goods
- Links to Collections page

**Development & Production Capabilities**
- 6 capability points:
  - Custom Development
  - Material Coordination
  - Hardware & Logo Customization
  - Sampling Support
  - Quality Control
  - Export Support

**Craft & Materials Preview**
- 3 cards: Materials, Hardware & Finishes, Craft Details
- Links to Craft & Materials page

**Quality & Compliance**
- ISO 9001, C-TPAT, SMETA certifications displayed elegantly
- Links to Quality & Compliance page

**Case Highlights**
- 3 case study cards
- Links to Case Studies page

**Bottom CTA Section**
- Final call-to-action before footer

**Footer**
- 4 columns: Collections, Services, Company, Contact
- Links to all pages and legal info

#### 2. Collections (`/collections`)
Full catalog organized by category:
- Handbags section (#handbags)
- Wallets section (#wallets)
- Belts section (#belts)
- Small Leather Goods section (#small-leather-goods)

Each section contains product category cards with descriptions.

#### 3. Craft & Materials (`/craft-materials`)
Detailed information about:
- **Leather Materials**: Full-grain, Top-grain, Nubuck & Suede, Exotic leathers
- **Hardware & Finishes**: Buckles, Zippers, Rivets, Chains
- **Construction Techniques**: Edge painting, Stitching, Embossing, Lining options
- **Sampling & Development Process**: 3-step process explained

#### 4. Quality & Compliance (`/quality-compliance`)
- **Certifications**: ISO 9001, C-TPAT, SMETA detailed
- **Quality Control Process**: 4-stage inspection protocol
- **Material Compliance**: Leather sourcing, Chemical compliance, CITES, Packaging
- **Export Support**: Documentation and logistics coordination

#### 5. Case Studies (`/case-studies`)
6 detailed case studies:
1. European Fashion Label - Seasonal capsule
2. Boutique Retail Program - Private-label wallets
3. Corporate Gifting - Branded accessories
4. Wholesale Collection - Belt collection
5. Handbag Brand - Structured tote development
6. Luxury Retailer - Small leather goods program

#### 6. Contact (`/contact`)
- Contact form with fields:
  - Name, Company, Email, Phone
  - Project Type (dropdown)
  - Project Details (textarea)
- Contact information: Email, Phone, Office location
- Business hours
- Guidance on what to include in inquiry

#### 7. 404 Not Found (`/*`)
- Simple, elegant 404 page
- Link back to homepage

## Reusable Components

### Layout Components
- **Header** (`/src/app/components/Header.tsx`)
  - Sticky header with centered navigation
  - Desktop and mobile responsive
  - Logo, nav links, CTA buttons
  
- **Footer** (`/src/app/components/Footer.tsx`)
  - 4-column layout
  - Links to all pages
  - Contact information

### Content Components
- **HeroCarousel** (`/src/app/components/HeroCarousel.tsx`)
  - Auto-rotating carousel with navigation
  - Smooth transitions
  - Dot indicators

- **CategoryCard** (`/src/app/components/CategoryCard.tsx`)
  - Product category display
  - Image with hover effect
  - Title and description

- **CapabilityCard** (`/src/app/components/CapabilityCard.tsx`)
  - Service/capability display
  - Icon, title, description

- **CaseStudyCard** (`/src/app/components/CaseStudyCard.tsx`)
  - Case study preview
  - Client type, title, description, image

## Responsive Breakpoints
- Mobile: 390px (base)
- Tablet: 834px (md breakpoint)
- Desktop: 1440px (max-width container)

## Key Features
1. **Multi-page routing** using React Router
2. **Responsive design** for desktop, tablet, mobile
3. **Premium imagery** from Unsplash
4. **Quiet luxury aesthetic** with refined typography
5. **B2B focus** without cheap factory feel
6. **Clear CTAs** for RFQ and catalog download
7. **Trust markers** (certifications, case studies)
8. **Professional contact form**

## Technical Stack
- React 18.3.1
- React Router 7.13.0
- Tailwind CSS 4.1.12
- Lucide React icons
- Google Fonts (Playfair Display, Inter)
