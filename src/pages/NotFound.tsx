import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="page-missing">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <a className="button primary" href="/"><ArrowLeft size={18} /> Back to Wayne’s portfolio</a>
    </main>
  );
}
