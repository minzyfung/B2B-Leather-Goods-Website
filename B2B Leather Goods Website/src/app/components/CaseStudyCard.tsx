interface CaseStudyCardProps {
  clientType: string;
  projectTitle: string;
  description: string;
  image: string;
}

export function CaseStudyCard({ clientType, projectTitle, description, image }: CaseStudyCardProps) {
  return (
    <div className="group">
      <div className="aspect-[4/3] overflow-hidden bg-secondary mb-6">
        <img
          src={image}
          alt={projectTitle}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
      </div>
      <div style={{ fontFamily: 'var(--font-sans)' }}>
        <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3">
          {clientType}
        </p>
        <h3 className="text-base tracking-wide mb-3 text-primary leading-relaxed">
          {projectTitle}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
