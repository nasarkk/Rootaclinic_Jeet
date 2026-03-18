import { Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  usePageMeta({
    title: "Page Not Found | Roota Hair Clinic",
    description: "The page you're looking for doesn't exist. Return to the homepage to explore our hair treatment services.",
  });

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 md:px-6" data-testid="page-not-found">
      <div className="max-w-md text-center">
        <div className="text-8xl font-serif font-bold text-primary/20 mb-4" data-testid="text-404">
          404
        </div>
        <h1 className="font-serif text-3xl font-bold mb-3" data-testid="text-not-found-title">
          Page Not Found
        </h1>
        <p className="text-muted-foreground mb-8">
          The page you're looking for doesn't exist or has been moved. 
          Let us help you find what you need.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/" data-testid="link-not-found-home">
            <Button size="lg" className="gap-2">
              <Home className="w-4 h-4" />
              Go to Homepage
            </Button>
          </Link>
          <Link href="/assessment" data-testid="link-not-found-assessment">
            <Button size="lg" variant="outline" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Book Hair Diagnosis
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
