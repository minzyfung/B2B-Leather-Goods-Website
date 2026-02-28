import { Link } from "react-router";

export function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">
      <div className="text-center">
        <h1 
          className="text-6xl md:text-8xl mb-4 text-primary"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          404
        </h1>
        <h2 
          className="text-2xl md:text-3xl mb-6 text-primary"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          Page Not Found
        </h2>
        <p 
          className="text-base text-muted-foreground mb-8"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          The page you are looking for does not exist.
        </p>
        <Link
          to="/"
          className="inline-block px-8 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
