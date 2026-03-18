import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Clock, ArrowRight, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import type { Article } from "@shared/schema";

const fallbackArticles: Partial<Article>[] = [
  {
    id: 101,
    title: "Why Hair Falls: The Complete Science",
    slug: "why-hair-falls-complete-science",
    excerpt: "Explore the biological mechanisms behind hair loss — from follicle miniaturization to hormonal triggers — and what modern science reveals about prevention.",
    category: "Science",
    readTime: 7,
    featured: true,
  },
  {
    id: 102,
    title: "DHT and Hair Loss: Understanding the Connection",
    slug: "dht-hair-loss-understanding-connection",
    excerpt: "Dihydrotestosterone (DHT) is the primary driver of pattern hair loss. Learn how it shrinks follicles and what treatments effectively block its action.",
    category: "Science",
    readTime: 6,
    featured: true,
  },
  {
    id: 103,
    title: "Scalp Microbiome: The Foundation of Hair Health",
    slug: "scalp-microbiome-foundation-hair-health",
    excerpt: "Your scalp hosts billions of microorganisms that directly influence hair growth. Discover how maintaining a balanced microbiome supports healthier hair.",
    category: "Science",
    readTime: 5,
    featured: false,
  },
  {
    id: 104,
    title: "Nutrition and Hair: Your Complete Guide",
    slug: "nutrition-hair-complete-guide",
    excerpt: "From biotin to iron, zinc to omega-3s — learn which nutrients are essential for strong hair growth and the best dietary sources to include in your routine.",
    category: "Nutrition",
    readTime: 6,
    featured: false,
  },
];

function ArticleCardPreview({ article }: { article: Partial<Article> }) {
  return (
    <Link href={`/knowledge/${article.slug}`}>
      <Card
        className="hover-elevate active-elevate-2 cursor-pointer h-full"
        data-testid={`card-research-article-${article.id}`}
      >
        <CardContent className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <Badge variant="secondary" className="text-xs">
              {article.category}
            </Badge>
            {article.readTime && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {article.readTime} min read
              </span>
            )}
          </div>
          <h3 className="font-serif text-lg font-semibold mb-2 line-clamp-2">
            {article.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 flex-1">
            {article.excerpt}
          </p>
          <div className="mt-4 flex items-center text-sm text-primary font-medium">
            Read More
            <ArrowRight className="w-3 h-3 ml-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function ArticleSkeletonCard() {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex gap-2 mb-3">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-20" />
        </div>
        <Skeleton className="h-5 w-full mb-2" />
        <Skeleton className="h-5 w-3/4 mb-4" />
        <div className="space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      </CardContent>
    </Card>
  );
}

export function ResearchLibrary() {
  const { data: articles, isLoading } = useQuery<Article[]>({
    queryKey: ["/api/articles"],
  });

  const displayArticles: Partial<Article>[] =
    articles && articles.length > 0
      ? articles.slice(0, 4)
      : fallbackArticles;

  return (
    <section className="py-10 md:py-14 px-4 md:px-6" data-testid="section-research-library">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Hair Science Research Library"
            subtitle="Evidence-based articles and insights from our medical team to help you understand your hair health."
          />
        </ScrollReveal>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <ArticleSkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {displayArticles.map((article, i) => (
              <ScrollReveal key={article.id} delay={i * 0.1}>
                <ArticleCardPreview article={article} />
              </ScrollReveal>
            ))}
          </div>
        )}

        <ScrollReveal delay={0.4}>
          <div className="text-center mt-8">
            <Link href="/knowledge">
              <Button size="lg" variant="outline" className="gap-2">
                <BookOpen className="w-4 h-4" />
                View All Articles
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
