import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, ExternalLink, Star, Sparkles } from "lucide-react";
import { PageFaqSection } from "@/components/page-faq";

interface Product {
  id: number;
  name: string;
  description: string | null;
  price: string;
  originalPrice: string | null;
  image: string | null;
  category: string;
  inStock: boolean;
  externalUrl: string | null;
  featured: boolean;
  sortOrder: number;
}

const categoryLabels: Record<string, string> = {
  all: "All Products",
  serum: "Serums",
  shampoo: "Shampoo & Conditioner",
  supplement: "Supplements",
  oil: "Hair Oils",
  treatment: "Treatments",
  kit: "Kits & Combos",
};

const categoryGradients: Record<string, string> = {
  serum: "from-teal-500/10 to-cyan-500/10",
  shampoo: "from-blue-500/10 to-indigo-500/10",
  supplement: "from-green-500/10 to-emerald-500/10",
  oil: "from-amber-500/10 to-yellow-500/10",
  treatment: "from-purple-500/10 to-violet-500/10",
  kit: "from-rose-500/10 to-pink-500/10",
};

export default function ProductsPage() {
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProducts = products?.filter(
    (p) => selectedCategory === "all" || p.category === selectedCategory
  );

  const categories = ["all", ...new Set(products?.map((p) => p.category) || [])];

  return (
    <>
      <section className="relative py-10 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="mb-4">
            <Sparkles className="w-3 h-3 mr-1" />
            Doctor Recommended
          </Badge>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Hair Care Products</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Clinically formulated products recommended by our dermatologists. Each product is selected to complement your personalized treatment plan.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
                className="rounded-full"
              >
                {categoryLabels[cat] || cat}
              </Button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-muted rounded-t-lg" />
                  <CardContent className="p-4 space-y-3">
                    <div className="h-4 bg-muted rounded w-3/4" />
                    <div className="h-3 bg-muted rounded w-full" />
                    <div className="h-3 bg-muted rounded w-1/2" />
                    <div className="h-8 bg-muted rounded w-1/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredProducts && filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground/40 mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-2">No Products Found</h3>
              <p className="text-muted-foreground">
                {selectedCategory !== "all"
                  ? "No products in this category yet. Try selecting a different category."
                  : "Products will be available soon."}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">
            Need Personalized Recommendations?
          </h2>
          <p className="text-muted-foreground mb-6">
            Our dermatologists can recommend the right products based on your hair condition. Book a free assessment to get a customized treatment plan.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/assessment">
              <Button size="lg" className="w-full sm:w-auto">Book Free Assessment</Button>
            </a>
            <a
              href="https://wa.me/919699581541?text=Hi%2C%20I%20need%20help%20choosing%20the%20right%20hair%20products"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="lg" className="w-full sm:w-auto">Ask on WhatsApp</Button>
            </a>
          </div>
        </div>
      </section>

      <PageFaqSection category="pricing" title="Product & Pricing FAQs" />
    </>
  );
}

function ProductCard({ product }: { product: Product }) {
  const gradient = categoryGradients[product.category] || "from-gray-500/10 to-slate-500/10";
  const hasDiscount = product.originalPrice && product.originalPrice !== product.price;

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col">
      <div className={`relative h-48 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <ShoppingBag className="w-16 h-16 text-muted-foreground/30" />
        )}
        {product.featured && (
          <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
            <Star className="w-3 h-3 mr-1 fill-current" />
            Bestseller
          </Badge>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
            <Badge variant="secondary">Out of Stock</Badge>
          </div>
        )}
        {hasDiscount && (
          <Badge variant="destructive" className="absolute top-3 right-3">
            Sale
          </Badge>
        )}
      </div>
      <CardContent className="p-4 flex flex-col flex-1">
        <Badge variant="outline" className="w-fit mb-2 text-xs">
          {categoryLabels[product.category] || product.category}
        </Badge>
        <h3 className="font-semibold text-base mb-1 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2 flex-1">
            {product.description}
          </p>
        )}
        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-lg font-bold text-primary">{product.price}</span>
            {hasDiscount && (
              <span className="text-sm text-muted-foreground line-through">
                {product.originalPrice}
              </span>
            )}
          </div>
          {product.externalUrl ? (
            <a href={product.externalUrl} target="_blank" rel="noopener noreferrer">
              <Button className="w-full gap-2" disabled={!product.inStock}>
                <ExternalLink className="w-4 h-4" />
                Buy Now
              </Button>
            </a>
          ) : (
            <a
              href="https://wa.me/919699581541?text=Hi%2C%20I%27m%20interested%20in%20buying%20the%20product%3A%20"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="w-full gap-2" disabled={!product.inStock}>
                <ShoppingBag className="w-4 h-4" />
                Enquire Now
              </Button>
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
