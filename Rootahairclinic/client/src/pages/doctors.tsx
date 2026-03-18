import { Link } from "wouter";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";
import medicalTeamImg from "@assets/medical-team.webp";
import {
  UserRound,
  CircleUser,
  Award,
  GraduationCap,
  Stethoscope,
  ClipboardCheck,
  FileSearch,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  Star,
  Clock,
  Users,
  TrendingUp,
  Heart,
} from "lucide-react";

const doctors = [
  {
    name: "Dr. Ananya Sharma",
    specialty: "Dermatology & Trichology",
    experience: 14,
    credentials: ["MD Dermatology (AIIMS)", "Fellowship in Trichology", "Member, Indian Association of Dermatologists"],
    bio: "Dr. Sharma specializes in androgenetic alopecia and scalp disorders. She has treated over 5,000 patients and published research on DHT-mediated hair loss in leading journals.",
  },
  {
    name: "Dr. Rajesh Verma",
    specialty: "Hair Restoration Medicine",
    experience: 18,
    credentials: ["MBBS, MD (Skin & VD)", "Diploma in Trichology (UK)", "Board Certified Dermatologist"],
    bio: "With 18 years of experience, Dr. Verma leads our clinical protocols for PRP therapy and advanced hair restoration. He pioneered the at-home diagnostic model used at Roota.",
  },
  {
    name: "Dr. Meera Patel",
    specialty: "Clinical Nutrition & Hair Health",
    experience: 10,
    credentials: ["MD Internal Medicine", "PG Diploma in Clinical Nutrition", "Certified Trichologist"],
    bio: "Dr. Patel focuses on the nutritional aspects of hair health, creating personalized dietary and supplement plans that address the root causes of hair thinning and loss.",
  },
  {
    name: "Dr. Arjun Iyer",
    specialty: "Scalp Dermatology",
    experience: 12,
    credentials: ["MD Dermatology (KEM Hospital)", "Advanced Training in Dermoscopy", "Member, European Hair Research Society"],
    bio: "Dr. Iyer is an expert in scalp conditions including psoriasis, seborrheic dermatitis, and folliculitis. He uses advanced dermoscopy to diagnose and treat complex scalp disorders.",
  },
];

const supportTeam = [
  { name: "Kavitha S.", role: "Senior Trichology Technician", experience: 8, specialization: "Scalp Analysis & Sample Collection" },
  { name: "Ravi Kumar", role: "Clinical Nutritionist", experience: 6, specialization: "Hair Health Nutrition & Supplement Plans" },
  { name: "Deepa Nair", role: "Patient Care Coordinator", experience: 5, specialization: "Treatment Scheduling & Follow-ups" },
  { name: "Suresh M.", role: "Lab Technician", experience: 7, specialization: "Microscopy & Hair Analysis" },
  { name: "Anjali R.", role: "Therapy Specialist", experience: 4, specialization: "PRP & Mesotherapy Administration" },
  { name: "Vikram P.", role: "Home Visit Coordinator", experience: 3, specialization: "Logistics & Patient Comfort" },
];

const clinicStats = [
  { icon: Clock, label: "15+ Years Combined Experience" },
  { icon: Users, label: "5000+ Patients Treated" },
  { icon: Star, label: "4.8/5 Average Rating" },
  { icon: Heart, label: "98% Patient Retention" },
];

const reviewProcess = [
  {
    icon: FileSearch,
    title: "Sample Analysis",
    description: "Your hair and scalp samples collected during the home visit are examined under advanced dermoscopy and microscopy.",
  },
  {
    icon: ClipboardCheck,
    title: "Medical Review",
    description: "A senior dermatologist reviews your complete profile including medical history, lifestyle factors, and diagnostic results.",
  },
  {
    icon: Stethoscope,
    title: "Diagnosis & Plan",
    description: "Your assigned doctor formulates a precise diagnosis and creates a multi-modal treatment plan tailored to your condition.",
  },
  {
    icon: MessageSquare,
    title: "Ongoing Support",
    description: "Regular follow-ups with your doctor to track progress, adjust treatment, and ensure optimal results over time.",
  },
];

export default function Doctors() {
  usePageMeta({
    title: "Our Expert Dermatologists & Trichologists",
    description: "Meet Roota Hair Clinic's board-certified dermatologists and trichologists. Expert diagnosis, personalized treatment plans, and ongoing care from India's top hair specialists.",
  });

  return (
    <div data-testid="page-doctors">
      <section className="py-10 md:py-14 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <ScrollReveal variant="fadeUp">
            <h1
              className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-6"
              data-testid="text-doctors-title"
            >
              Our Medical Team
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Board-certified dermatologists and trichologists dedicated to
              restoring your hair health with evidence-based treatment plans.
            </p>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.2}>
            <img
              src={medicalTeamImg}
              alt="Roota Hair Clinic Medical Team"
              className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg mt-8"
              data-testid="img-medical-team"
            />
          </ScrollReveal>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {doctors.map((doctor, index) => (
              <ScrollReveal key={doctor.name} variant="fadeUp" delay={index * 0.1}>
                <Card className="h-full" data-testid={`card-doctor-${index}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <UserRound className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <h3
                          className="font-serif text-lg font-semibold"
                          data-testid={`text-doctor-name-${index}`}
                        >
                          {doctor.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Clock className="w-3.5 h-3.5 text-primary" />
                          <span className="text-xs text-muted-foreground">
                            {doctor.experience} years experience
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {doctor.bio}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {doctor.credentials.map((cred) => (
                        <Badge
                          key={cred}
                          variant="secondary"
                          className="text-xs no-default-hover-elevate"
                        >
                          <GraduationCap className="w-3 h-3 mr-1" />
                          {cred}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-card">
        <div className="container mx-auto px-4 max-w-6xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Our Support Team"
              subtitle="Dedicated professionals who work alongside our doctors to deliver comprehensive hair care."
            />
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6" data-testid="grid-support-team">
            {supportTeam.map((member, index) => (
              <ScrollReveal key={member.name} variant="fadeUp" delay={index * 0.1}>
                <Card className="h-full" data-testid={`card-support-${index}`}>
                  <CardContent className="p-4 md:p-5 text-center">
                    <div className="mx-auto w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                      <CircleUser className="w-5 h-5 text-primary" />
                    </div>
                    <h4
                      className="font-semibold text-sm mb-1.5"
                      data-testid={`text-support-name-${index}`}
                    >
                      {member.name}
                    </h4>
                    <Badge
                      variant="secondary"
                      className="mb-2 no-default-hover-elevate text-xs"
                      data-testid={`badge-support-role-${index}`}
                    >
                      {member.role}
                    </Badge>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <Clock className="w-3 h-3 text-primary" />
                      <span
                        className="text-xs text-muted-foreground"
                        data-testid={`text-support-experience-${index}`}
                      >
                        {member.experience} years
                      </span>
                    </div>
                    <p
                      className="text-xs text-muted-foreground leading-relaxed"
                      data-testid={`text-support-specialization-${index}`}
                    >
                      {member.specialization}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Clinic Statistics"
              subtitle="Numbers that reflect our commitment to excellence in hair care."
            />
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6" data-testid="grid-clinic-stats">
            {clinicStats.map((stat, index) => (
              <ScrollReveal key={stat.label} variant="fadeUp" delay={index * 0.1}>
                <Card className="text-center h-full" data-testid={`card-stat-${index}`}>
                  <CardContent className="p-5 md:p-6">
                    <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                      <stat.icon className="w-5 h-5 text-primary" />
                    </div>
                    <p
                      className="font-semibold text-sm leading-snug"
                      data-testid={`text-stat-label-${index}`}
                    >
                      {stat.label}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-card">
        <div className="container mx-auto px-4 max-w-5xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="The Doctor Review Process"
              subtitle="Every patient receives a thorough, multi-step evaluation by our medical team to ensure accurate diagnosis and effective treatment."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviewProcess.map((step, index) => (
              <ScrollReveal key={step.title} variant="fadeUp" delay={index * 0.1}>
                <Card className="text-center h-full" data-testid={`card-review-step-${index}`}>
                  <CardContent className="p-6">
                    <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <step.icon className="w-5 h-5 text-primary" />
                    </div>
                    <Badge variant="secondary" className="mb-3 no-default-hover-elevate">
                      Step {index + 1}
                    </Badge>
                    <h3 className="font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <ScrollReveal variant="fadeUp">
            <SectionHeading
              title="Why Trust Our Doctors?"
              subtitle="Our medical team combines deep expertise with a patient-first philosophy."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: Award,
                title: "Board Certified",
                description: "All doctors are board-certified with advanced training in trichology and hair restoration.",
              },
              {
                icon: Star,
                title: "Proven Track Record",
                description: "Collectively treated over 15,000 patients with a 94% satisfaction rate.",
              },
              {
                icon: ShieldCheck,
                title: "Evidence Based",
                description: "Treatment protocols are grounded in peer-reviewed research and clinical evidence.",
              },
            ].map((item, index) => (
              <ScrollReveal key={item.title} variant="fadeUp" delay={index * 0.1}>
                <div className="text-center" data-testid={`text-trust-${index}`}>
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-gradient-to-r from-primary/90 to-primary">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <ScrollReveal variant="fadeUp">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Get Expert Care at Home
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              Book a free assessment and let our medical team create a
              personalized treatment plan for your hair health.
            </p>
            <Link href="/assessment">
              <Button
                size="lg"
                variant="secondary"
                data-testid="button-doctors-cta"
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
