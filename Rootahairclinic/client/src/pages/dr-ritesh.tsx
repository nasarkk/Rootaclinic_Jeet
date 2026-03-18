import { usePageMeta } from "@/hooks/use-page-meta";
import { Link } from "wouter";
import {
  Award,
  GraduationCap,
  Clock,
  MapPin,
  Star,
  Shield,
  Microscope,
  Scissors,
  Heart,
  Users,
  Phone,
  ArrowRight,
  CheckCircle2,
  Quote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import drRiteshImg from "@assets/image_1772217036070.webp";

const credentials = [
  "MBBS",
  "DVD (Diploma in Venereology & Dermatology)",
  "22 years of clinical experience in dermatology and hair restoration",
  "Specialist in FUE & FUT Hair Transplant Surgery",
  "Member — Indian Association of Dermatologists, Venereologists & Leprologists (IADVL)",
  "Certified in Advanced PRP Therapy & Mesotherapy",
];

const specializations = [
  {
    icon: Scissors,
    title: "Hair Transplant Surgery",
    description: "Expert in both FUE and FUT techniques with natural hairline design. Performed thousands of successful procedures with natural-looking, long-lasting results.",
  },
  {
    icon: Microscope,
    title: "Trichology & Hair Analysis",
    description: "Advanced scalp diagnostics using trichoscopy, microscopic analysis, and comprehensive evaluation to identify the exact cause of hair loss.",
  },
  {
    icon: Heart,
    title: "PRP & Regenerative Therapy",
    description: "Platelet-Rich Plasma therapy and mesotherapy for hair regrowth, combining the latest regenerative medicine techniques.",
  },
  {
    icon: Shield,
    title: "Medical Hair Loss Treatment",
    description: "Evidence-based protocols for androgenetic alopecia, alopecia areata, telogen effluvium, and other hair disorders in men, women, and children.",
  },
];

const achievements = [
  { value: "22", label: "Years of Experience" },
  { value: "10,000+", label: "Patients Treated" },
  { value: "5,000+", label: "Transplants Performed" },
  { value: "98%", label: "Patient Satisfaction" },
];

const testimonials = [
  {
    name: "Patient Review",
    text: "Dr Ritesh is extremely good at what he does. If there was one person I would trust in designing my hairline, it would be Dr Ritesh. The office staff, front desk, and post-surgical support services are world class.",
    rating: 5,
  },
  {
    name: "Patient Review",
    text: "Had a procedure and have a perfectly natural hairline. The procedure was painless and recovered quick without a problem. Dr. Ritesh is highly recommended.",
    rating: 5,
  },
  {
    name: "Patient Review",
    text: "I am very happy with the results. Even my hair salon was impressed. Dr. Ritesh is very honest and provides competitive pricing. I would definitely recommend to people with hair loss problems.",
    rating: 5,
  },
  {
    name: "Patient Review",
    text: "Dr. Ritesh and his staff explained the procedure, answered all my questions and attended to my every need. They truly made me feel at home. The results have exceeded my expectations.",
    rating: 5,
  },
];

export default function DrRitesh() {
  usePageMeta({
    title: "Dr. Ritesh Safariya — Dermatologist & Hair Transplant Surgeon | Roota Hair Clinic",
    description: "Meet Dr. Ritesh Safariya (MBBS, DVD), our lead dermatologist and hair transplant surgeon with 22 years of experience. Specializing in FUE, FUT, PRP therapy, and advanced trichology.",
  });

  return (
    <div data-testid="page-dr-ritesh">
      <section className="relative py-10 md:py-14 px-4 md:px-6 bg-gradient-to-br from-[#1a2a2a] via-[#1e3333] to-[#2a3d3d]" data-testid="section-dr-ritesh-hero">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div>
                <Badge className="mb-4 no-default-hover-elevate" data-testid="badge-lead-surgeon">Lead Hair Transplant Surgeon</Badge>
                <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight" data-testid="text-dr-ritesh-name">
                  Dr. Ritesh Safariya
                </h1>
                <p className="mt-2 text-xl text-[hsl(175,45%,55%)] font-medium" data-testid="text-dr-ritesh-title">
                  MBBS, DVD | Dermatologist & Hair Transplant Surgeon
                </p>
                <p className="mt-6 text-white/80 text-lg leading-relaxed" data-testid="text-dr-ritesh-intro">
                  With 22 years of dedicated experience in dermatology and hair restoration, 
                  Dr. Ritesh Safariya is one of India's most trusted hair transplant surgeons. His expertise 
                  spans FUE and FUT hair transplant techniques, PRP therapy, and advanced trichology — 
                  delivering natural, long-lasting results to thousands of patients across the country.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/assessment" data-testid="link-dr-ritesh-consult">
                    <Button size="lg" className="text-base px-8">
                      Book Consultation
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                  <a href="tel:+919699581541" data-testid="link-dr-ritesh-call">
                    <Button size="lg" variant="outline" className="text-base px-8 bg-white/10 text-white border-white/20">
                      <Phone className="w-4 h-4 mr-2" />
                      Call Now
                    </Button>
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  <img
                    src={drRiteshImg}
                    alt="Dr. Ritesh Safariya — Dermatologist & Hair Transplant Surgeon"
                    className="w-80 md:w-96 rounded-2xl shadow-2xl object-cover"
                    data-testid="img-dr-ritesh"
                  />
                  <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground px-6 py-3 rounded-xl shadow-lg">
                    <div className="text-2xl font-bold" data-testid="text-dr-ritesh-experience">22</div>
                    <div className="text-sm">Years Experience</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 px-4 md:px-6" data-testid="section-achievements">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <Card className="text-center" data-testid={`card-achievement-${i}`}>
                  <CardContent className="pt-6 pb-6">
                    <div className="text-3xl md:text-4xl font-bold text-primary font-serif" data-testid={`text-achievement-value-${i}`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 px-4 md:px-6 bg-muted/30" data-testid="section-credentials">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <SectionHeading
              title="Qualifications & Credentials"
              subtitle="Extensive training in India and abroad, with internationally recognized certifications."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {credentials.map((cred, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="flex items-start gap-3 p-4 rounded-lg bg-card border" data-testid={`credential-${i}`}>
                  <GraduationCap className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm font-medium">{cred}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 px-4 md:px-6" data-testid="section-specializations">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <SectionHeading
              title="Areas of Expertise"
              subtitle="Comprehensive hair restoration solutions combining surgical precision with medical excellence."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {specializations.map((spec, i) => (
              <ScrollReveal key={spec.title} delay={i * 0.1}>
                <Card className="h-full" data-testid={`card-specialization-${i}`}>
                  <CardContent className="pt-6 pb-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <spec.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold mb-3" data-testid={`text-specialization-${i}`}>
                      {spec.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{spec.description}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 px-4 md:px-6 bg-muted/30" data-testid="section-approach">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <SectionHeading
              title="Dr. Ritesh Safariya's Approach"
              subtitle="Every patient receives a personalized, ethical, and transparent treatment journey."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Users,
                title: "Patient-First Philosophy",
                description: "Every treatment plan begins with understanding the patient's concerns, expectations, and medical history. Honest assessments without unnecessary procedures.",
              },
              {
                icon: Award,
                title: "Natural-Looking Results",
                description: "Artistic hairline design that complements facial features. Known for creating undetectable, natural transplant results even colleagues admire.",
              },
              {
                icon: Clock,
                title: "Long-Term Care",
                description: "Treatment doesn't end with the procedure. Comprehensive post-op care, regular follow-ups, and ongoing support for the best possible outcomes.",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.15}>
                <Card className="text-center h-full" data-testid={`card-approach-${i}`}>
                  <CardContent className="pt-6 pb-6">
                    <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 px-4 md:px-6" data-testid="section-dr-testimonials">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <SectionHeading
              title="What Patients Say"
              subtitle="Real reviews from real patients who trusted Dr. Ritesh Safariya with their hair restoration journey."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <Card className="h-full" data-testid={`card-testimonial-${i}`}>
                  <CardContent className="pt-6 pb-6">
                    <Quote className="w-8 h-8 text-primary/20 mb-3" />
                    <p className="text-muted-foreground leading-relaxed italic mb-4">
                      "{t.text}"
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{t.name}</span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 px-4 md:px-6 bg-muted/30" data-testid="section-services-offered">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <SectionHeading
              title="Services Offered"
              subtitle="Comprehensive hair and scalp treatment services under Dr. Ritesh Safariya's care."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {[
              "FUE Hair Transplant",
              "FUT Hair Transplant",
              "PRP Therapy for Hair",
              "Mesotherapy for Hair",
              "Hair Fall Treatment",
              "Scalp Analysis & Trichoscopy",
              "Androgenetic Alopecia Treatment",
              "Alopecia Areata Management",
              "Hair Thinning Solutions",
              "Dandruff & Scalp Treatment",
              "Nutritional Hair Therapy",
              "Post-Transplant Care",
            ].map((service, i) => (
              <ScrollReveal key={service} delay={i * 0.05}>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-card border" data-testid={`service-${i}`}>
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="font-medium text-sm">{service}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14 px-4 md:px-6" data-testid="section-clinic-info">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 text-muted-foreground mb-4">
              <MapPin className="w-5 h-5" />
              <span className="text-sm">Mira Road & Bhayandar, Mumbai, Maharashtra</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4" data-testid="text-cta-heading">
              Ready to Start Your
              <span className="text-primary"> Hair Restoration Journey?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Book a consultation with Dr. Ritesh Safariya and take the first step towards 
              restoring your confidence with natural, lasting results.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/assessment" data-testid="link-dr-ritesh-cta">
                <Button size="lg" className="text-base px-8">
                  Book Free Assessment
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <a href="tel:+919699581541" data-testid="link-dr-ritesh-phone-cta">
                <Button size="lg" variant="outline" className="text-base px-8">
                  <Phone className="w-4 h-4 mr-2" />
                  +91 96995 81541
                </Button>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
