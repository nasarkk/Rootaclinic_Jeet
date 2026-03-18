import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Search,
  Clock,
  ArrowLeft,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import type { Article } from "@shared/schema";

const fallbackArticles: Partial<Article>[] = [
  { id: 1, title: "Understanding the Root Causes of Hair Fall", slug: "understanding-root-causes-hair-fall", excerpt: "Hair fall can be triggered by multiple factors ranging from genetics to lifestyle. Learn about the most common causes and what you can do about them.", category: "Hair Loss", readTime: 6, featured: true },
  { id: 2, title: "DHT and Hair Loss: The Science Explained", slug: "dht-hair-loss-science-explained", excerpt: "Dihydrotestosterone (DHT) is the primary hormone responsible for pattern hair loss. Understand how it works and what treatments are available.", category: "Science", readTime: 7, featured: true },
  { id: 3, title: "Nutrition and Hair Health: Your Complete Guide", slug: "nutrition-hair-health-complete-guide", excerpt: "What you eat directly impacts your hair. Discover the essential nutrients for healthy hair growth and the best dietary sources.", category: "Nutrition", readTime: 5, featured: false },
  { id: 4, title: "How Stress Affects Your Hair and What To Do About It", slug: "stress-affects-hair-what-to-do", excerpt: "Chronic stress is a leading cause of hair loss. Learn about the stress-hair loss connection and evidence-based strategies to manage it.", category: "Lifestyle", readTime: 5, featured: false },
  { id: 5, title: "Modern Hair Treatment Options: A Comprehensive Overview", slug: "modern-hair-treatment-options-overview", excerpt: "From medications to advanced therapies, explore the full spectrum of scientifically-backed hair treatment options available today.", category: "Treatment", readTime: 8, featured: true },
  { id: 6, title: "Dandruff and Scalp Health: What You Need to Know", slug: "dandruff-scalp-health-guide", excerpt: "A healthy scalp is the foundation for healthy hair. Learn about common scalp conditions and how to maintain optimal scalp health.", category: "Treatment", readTime: 5, featured: false },
];

const categories = [
  "All",
  "Hair Loss",
  "Treatment",
  "Nutrition",
  "Lifestyle",
  "Science",
];

function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/knowledge/${article.slug}`}>
      <Card
        className="hover-elevate active-elevate-2 cursor-pointer h-full"
        data-testid={`card-article-${article.id}`}
      >
        <CardContent className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <Badge variant="secondary" className="text-xs">
              {article.category}
            </Badge>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              {article.readTime} min read
            </span>
          </div>
          <h3
            className="font-serif text-lg font-semibold mb-2 line-clamp-2"
            data-testid={`text-article-title-${article.id}`}
          >
            {article.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-3 flex-1">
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

function ArticleSkeleton() {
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
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      </CardContent>
    </Card>
  );
}

function ArticleDetail({ slug }: { slug: string }) {
  const { data: article, isLoading } = useQuery<Article>({
    queryKey: ["/api/articles", slug],
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 max-w-3xl py-10">
        <Skeleton className="h-8 w-3/4 mb-4" />
        <div className="flex gap-2 mb-8">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-20" />
        </div>
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="container mx-auto px-4 max-w-3xl py-10 text-center">
        <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h2 className="font-serif text-2xl font-semibold mb-2">
          Article Not Found
        </h2>
        <p className="text-muted-foreground mb-6">
          The article you're looking for doesn't exist or has been moved.
        </p>
        <Link href="/knowledge">
          <Button variant="outline" data-testid="button-back-to-articles">
            <ArrowLeft className="w-4 h-4" />
            Back to Knowledge Hub
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div data-testid="page-article-detail">
      <section className="py-10 md:py-14 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link href="/knowledge">
            <Button
              variant="ghost"
              className="mb-6"
              data-testid="button-back-to-knowledge"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Knowledge Hub
            </Button>
          </Link>

          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <Badge variant="secondary">{article.category}</Badge>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="w-3 h-3" />
              {article.readTime} min read
            </span>
          </div>

          <h1
            className="font-serif text-3xl md:text-4xl font-bold tracking-tight mb-4"
            data-testid="text-article-detail-title"
          >
            {article.title}
          </h1>
          <p className="text-lg text-muted-foreground">{article.excerpt}</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div
            className="prose prose-neutral dark:prose-invert max-w-none"
            data-testid="text-article-content"
          >
            {article.content.split("\n\n").map((paragraph, i) => {
              if (paragraph.startsWith("## ")) {
                return (
                  <h2 key={i} className="font-serif text-2xl font-semibold mt-8 mb-4">
                    {paragraph.replace("## ", "")}
                  </h2>
                );
              }
              if (paragraph.startsWith("### ")) {
                return (
                  <h3 key={i} className="font-serif text-xl font-semibold mt-6 mb-3">
                    {paragraph.replace("### ", "")}
                  </h3>
                );
              }
              if (paragraph.startsWith("- ")) {
                const items = paragraph.split("\n").filter((l) => l.startsWith("- "));
                return (
                  <ul key={i} className="space-y-1 my-4">
                    {items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                        <span>{item.replace("- ", "")}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="text-muted-foreground leading-relaxed mb-4">
                  {paragraph}
                </p>
              );
            })}
          </div>

          <div className="mt-12 pt-8 border-t">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <Link href="/knowledge">
                <Button variant="outline" data-testid="button-article-back">
                  <ArrowLeft className="w-4 h-4" />
                  All Articles
                </Button>
              </Link>
              <Link href="/assessment">
                <Button data-testid="button-article-cta">
                  Book Free Assessment
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ArticleListing() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const { data: articles, isLoading } = useQuery<Article[]>({
    queryKey: ["/api/articles"],
  });

  const effectiveArticles = articles && articles.length > 0
    ? articles
    : fallbackArticles as Article[];

  const filteredArticles =
    effectiveArticles.filter((article) => {
      const matchesSearch =
        !searchQuery ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === "All" || article.category === activeCategory;
      return matchesSearch && matchesCategory;
    });

  return (
    <div data-testid="page-knowledge-listing">
      <section className="py-10 md:py-14 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <ScrollReveal variant="fadeUp">
            <h1
              className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-6"
              data-testid="text-knowledge-title"
            >
              Knowledge Hub
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Expert insights on hair health, treatments, and care.
              Evidence-based articles to help you make informed decisions.
            </p>

            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-articles"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <div className="flex gap-2 mb-8 flex-wrap" data-testid="filter-categories">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={activeCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(cat)}
                  data-testid={`button-category-${cat.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </ScrollReveal>

          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <ArticleSkeleton key={i} />
              ))}
            </div>
          ) : filteredArticles.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article, i) => (
                <ScrollReveal key={article.id} variant="fadeUp" delay={0.05 * (i + 1)}>
                  <ArticleCard article={article} />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-2">
                No Articles Found
              </h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery
                  ? "Try adjusting your search terms or browsing by category."
                  : "Articles will be published here soon. Check back later."}
              </p>
              {(searchQuery || activeCategory !== "All") && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("All");
                  }}
                  data-testid="button-clear-filters"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="py-8 md:py-12 bg-gradient-to-r from-primary/90 to-primary">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <ScrollReveal variant="fadeUp">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Have Questions About Your Hair?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              Our experts can help answer your specific questions. Book a
              free consultation today.
            </p>
            <Link href="/assessment">
              <Button
                size="lg"
                variant="secondary"
                data-testid="button-knowledge-cta"
              >
                Book Free Assessment
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

export default function Knowledge() {
  usePageMeta({
    title: "Knowledge Hub - Hair Health Articles",
    description: "Expert articles on hair loss causes, treatments, nutrition, and lifestyle tips. Evidence-based guidance from Roota Hair Clinic's medical team.",
  });

  const [, params] = useRoute("/knowledge/:slug");
  const slug = params?.slug;

  if (slug) {
    return <ArticleDetail slug={slug} />;
  }

  return <ArticleListing />;
}
