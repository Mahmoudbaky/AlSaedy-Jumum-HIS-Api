import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="text-text-faint">This page doesn't exist.</p>
      <Link to="/" className="font-semibold text-primary">
        Back to the API Library
      </Link>
    </div>
  );
}
