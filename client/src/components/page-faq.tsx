import { useQuery } from "@tanstack/react-query";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Faq {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export function PageFaqSection({ category, title = "Frequently Asked Questions" }: { category: string; title?: string }) {
  const { data: faqs, isLoading } = useQuery<Faq[]>({
    queryKey: ["/api/faqs", category],
    queryFn: async () => {
      const res = await fetch(`/api/faqs?category=${encodeURIComponent(category)}`);
      if (!res.ok) return [];
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="h-8 w-64 bg-muted rounded mx-auto mb-8 animate-pulse" />
          {[1, 2, 3].map(i => (
            <div key={i} className="h-14 bg-muted rounded mb-3 animate-pulse" />
          ))}
        </div>
      </section>
    );
  }

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-center mb-8">{title}</h2>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={`faq-${faq.id}`}
              className="bg-background rounded-lg border px-6"
            >
              <AccordionTrigger className="text-left font-medium py-4 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
