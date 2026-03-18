import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePageMeta } from "@/hooks/use-page-meta";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertContactSchema, type InsertContact } from "@shared/schema";
import {
  Heart,
  Eye,
  Target,
  Shield,
  Users,
  Award,
  MapPin,
  Phone,
  Mail,
  Clock,
  Stethoscope,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import { Link } from "wouter";

const values = [
  {
    icon: Heart,
    title: "Patient-First Care",
    description:
      "Every treatment plan begins with understanding the patient as a whole, not just their hair condition.",
  },
  {
    icon: Shield,
    title: "Clinical Excellence",
    description:
      "We adhere to the highest medical standards with dermatologist-reviewed protocols and evidence-based treatments.",
  },
  {
    icon: Eye,
    title: "Privacy & Dignity",
    description:
      "Hair loss is personal. Our at-home service ensures you receive treatment in the comfort of your own space.",
  },
  {
    icon: Target,
    title: "Personalized Approach",
    description:
      "No two patients are the same. We create customized treatment plans based on thorough diagnosis.",
  },
];

const teamMembers = [
  {
    name: "Dr. Ritesh Safariya",
    role: "MBBS, DVD | Dermatologist & Hair Transplant Surgeon",
    credentials: "22 years in dermatology, trichology, FUE/FUT hair transplant",
    experience: "Specialist in advanced scalp treatments and hair restoration",
    icon: Stethoscope,
  },
  {
    name: "Trichology Team",
    role: "Hair & Scalp Specialists",
    credentials: "Trained clinical technicians and trichologists",
    experience: "Expert at-home assessments and scalp analysis across 25+ cities",
    icon: GraduationCap,
  },
  {
    name: "Patient Care Team",
    role: "Coordination & Follow-Up",
    credentials: "Dedicated support staff for every step",
    experience: "End-to-end care from booking to treatment delivery",
    icon: Award,
  },
];

const stats = [
  { value: "10,000+", label: "Patients Treated" },
  { value: "22", label: "Years Experience" },
  { value: "95%", label: "Patient Satisfaction" },
  { value: "25+", label: "Cities Served" },
];

const contactFormSchema = insertContactSchema.extend({
  name: insertContactSchema.shape.name.min(2, "Name must be at least 2 characters"),
  email: insertContactSchema.shape.email.email("Please enter a valid email"),
  message: insertContactSchema.shape.message.min(10, "Message must be at least 10 characters"),
});

export default function About() {
  usePageMeta({
    title: "About Us & Contact",
    description: "Learn about Roota Hair Clinic's mission to make clinical-grade hair treatment accessible. Meet our team and get in touch with our specialists.",
  });

  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<InsertContact>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      const res = await apiRequest("POST", "/api/contact", data);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      form.reset();
      toast({
        title: "Message Sent",
        description: "We'll get back to you within 24 hours.",
      });
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    },
  });

  function onSubmit(data: InsertContact) {
    contactMutation.mutate(data);
  }

  return (
    <div data-testid="page-about">
      <section className="py-10 md:py-14 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <ScrollReveal variant="fadeUp">
            <h1
              className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-6"
              data-testid="text-about-title"
            >
              About Roota Hair Clinic
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Pioneering the future of hair care by bringing clinical-grade
              treatment to your doorstep. We believe everyone deserves access
              to expert hair restoration, without the hassle.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal variant="slideRight">
              <div>
                <h2 className="font-serif text-3xl font-bold mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  At Roota Hair Clinic, we're on a mission to democratize access
                  to advanced hair care. By combining the expertise of
                  dermatologists with the convenience of at-home service, we've
                  created a model that puts patients first.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We believe that hair loss treatment shouldn't require multiple
                  clinic visits, long wait times, or compromised privacy. Our
                  hybrid approach ensures you receive the same level of clinical
                  care you'd expect from a premium clinic, right at your doorstep.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="slideLeft">
              <div>
                <h2 className="font-serif text-3xl font-bold mb-4">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To become India's most trusted and accessible hair care
                  provider, setting new standards for patient experience through
                  technology, clinical excellence, and compassionate care.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We envision a future where geographical barriers don't limit
                  access to world-class hair treatment. Whether you're in a
                  metro city or a tier-2 town, Roota brings the clinic to you.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-accent/30 dark:bg-accent/50">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Our Values"
              subtitle="The principles that guide every decision we make."
            />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} variant="fadeUp" delay={0.1 * (i + 1)}>
                <Card data-testid={`card-value-${i}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                        <value.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold mb-2">
                          {value.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-primary/5 dark:bg-primary/10">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} variant="fadeUp" delay={0.1 * (i + 1)}>
                <div className="text-center" data-testid={`stat-${i}`}>
                  <p className="font-serif text-3xl md:text-4xl font-bold text-primary mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Our Team"
              subtitle="Led by experienced dermatologists and trichologists dedicated to your hair health."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {teamMembers.map((member, i) => (
              <ScrollReveal key={member.name} variant="fadeUp" delay={0.1 * (i + 1)}>
                <Card data-testid={`card-team-member-${i}`}>
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center mx-auto mb-4">
                      <member.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3
                      className="font-serif text-lg font-semibold mb-1"
                      data-testid={`text-team-name-${i}`}
                    >
                      {member.name}
                    </h3>
                    <p className="text-sm text-primary font-medium mb-3">
                      {member.role}
                    </p>
                    <p className="text-xs text-muted-foreground mb-1">
                      {member.credentials}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {member.experience}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-accent/30 dark:bg-accent/50">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Clinic Information"
              subtitle="Get in touch with us through any of these channels."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal variant="slideRight">
              <div className="space-y-6">
                <div className="flex items-start gap-4" data-testid="info-address">
                  <div className="w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Address</h3>
                    <p className="text-sm text-muted-foreground">
                      A2-104, 1st Floor, Prabhakar CHS Society
                      <br />
                      Shanti Nagar, Sec.4, Mira Road (E), Mumbai 401107
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4" data-testid="info-phone">
                  <div className="w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Phone</h3>
                    <p className="text-sm text-muted-foreground">
                      +91-9699581541
                      <br />
                      +91-9022725969
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4" data-testid="info-email">
                  <div className="w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Email</h3>
                    <p className="text-sm text-muted-foreground">
                      hello@rootahairclinic.com
                      <br />
                      appointments@rootahairclinic.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4" data-testid="info-hours">
                  <div className="w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Hours</h3>
                    <p className="text-sm text-muted-foreground">
                      Mon - Sat: 9:00 AM - 7:00 PM
                      <br />
                      Sunday: By appointment only
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4" data-testid="info-at-home">
                  <div className="w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">At-Home Service</h3>
                    <p className="text-sm text-muted-foreground">
                      Available across Mumbai, Pune, Bangalore, Delhi NCR and
                      25+ cities. Book your slot online.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="slideLeft">
              <Card data-testid="card-contact-form">
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold mb-4">
                    Send Us a Message
                  </h3>

                  {submitted ? (
                    <div className="text-center py-8" data-testid="contact-success">
                      <div className="w-12 h-12 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center mx-auto mb-4">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <h4 className="font-semibold mb-2">Message Sent</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Thank you for reaching out. We'll respond within 24 hours.
                      </p>
                      <Button
                        variant="outline"
                        onClick={() => setSubmitted(false)}
                        data-testid="button-send-another"
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <Form {...form}>
                      <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="space-y-4"
                        data-testid="form-contact"
                      >
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Your name"
                                  {...field}
                                  data-testid="input-contact-name"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input
                                  type="email"
                                  placeholder="your@email.com"
                                  {...field}
                                  data-testid="input-contact-email"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone (optional)</FormLabel>
                              <FormControl>
                                <Input
                                  type="tel"
                                  placeholder="+91-9699581541"
                                  {...field}
                                  value={field.value ?? ""}
                                  data-testid="input-contact-phone"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Message</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="How can we help you?"
                                  className="resize-none"
                                  rows={4}
                                  {...field}
                                  data-testid="input-contact-message"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button
                          type="submit"
                          className="w-full"
                          disabled={contactMutation.isPending}
                          data-testid="button-submit-contact"
                        >
                          {contactMutation.isPending ? "Sending..." : "Send Message"}
                        </Button>
                      </form>
                    </Form>
                  )}
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-gradient-to-r from-primary/90 to-primary">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <ScrollReveal variant="fadeUp">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              Book a free assessment and let our experts guide you toward
              healthier, fuller hair.
            </p>
            <Link href="/assessment">
              <Button
                size="lg"
                variant="secondary"
                data-testid="button-about-cta"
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
