import { Link } from "react-router";

interface CategoryCardProps {
  image: string;
  title: string;
  description: string;
  href?: string;
}

export function CategoryCard({ image, title, description, href = "/collections" }: CategoryCardProps) {
  const content = (
    <>
      <div className="aspect-[3/4] overflow-hidden bg-secondary">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
      </div>
      <div className="mt-6" style={{ fontFamily: 'var(--font-sans)' }}>
        <h3 className="text-lg tracking-wide mb-2 text-primary">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </>
  );

  if (href) {
    return (
      <Link to={href} className="group block">
        {content}
      </Link>
    );
  }

  return <div className="group">{content}</div>;
}
