interface CapabilityCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export function CapabilityCard({ icon, title, description }: CapabilityCardProps) {
  return (
    <div className="group">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-border text-primary">
          {icon}
        </div>
        <div style={{ fontFamily: 'var(--font-sans)' }}>
          <h3 className="text-base tracking-wide mb-2 text-primary">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
}
