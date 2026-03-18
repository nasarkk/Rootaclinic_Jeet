import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Stethoscope, AlertTriangle, CreditCard, ShieldAlert, Ban, RefreshCw, Gavel } from "lucide-react";
import { usePageMeta } from "@/hooks/use-page-meta";

const sections = [
  {
    icon: FileText,
    title: "Service Description",
    content: [
      "Roota Hair Clinic provides hybrid hair health services combining at-home diagnostic visits with clinical-grade treatments and remote doctor consultations.",
      "Our services include personalised hair health assessments, Hair Health Score generation, at-home technician visits for scalp and hair analysis, doctor consultations and treatment planning, and delivery of prescribed treatment packages.",
      "Roota Hair Clinic operates as a health-tech platform connecting patients with licensed dermatologists and trichologists. We are not a hospital or emergency medical service.",
      "Service availability is subject to geographic coverage areas. At-home visits are currently available in select cities across India.",
    ],
  },
  {
    icon: Stethoscope,
    title: "Medical Disclaimers",
    content: [
      "The Hair Health Score and assessment results are indicative tools designed to help you understand your hair health. They do not constitute a medical diagnosis.",
      "All medical diagnoses, prescriptions, and treatment plans are provided by licensed medical professionals (dermatologists and trichologists) and not by the platform itself.",
      "Treatment outcomes vary from person to person. Results shown in testimonials and case studies are individual experiences and are not guaranteed for every patient.",
      "Our services are not a substitute for emergency medical care. If you experience sudden, severe hair loss or scalp conditions, please consult a local physician immediately.",
      "Information provided on our website, including articles in the Knowledge Hub and the Science page, is for educational purposes only and should not replace professional medical advice.",
      "Patients with underlying medical conditions should disclose their full medical history during the assessment for safe and effective treatment planning.",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Limitation of Liability",
    content: [
      "Roota Hair Clinic shall not be held liable for any adverse reactions to treatments that were not disclosed during the assessment process or that arise from pre-existing conditions not reported by the patient.",
      "We are not responsible for delays in service caused by factors beyond our control, including but not limited to natural disasters, pandemics, government regulations, or courier service disruptions.",
      "The platform is provided 'as is' without warranties of any kind. While we strive for accuracy, we do not guarantee that all information on the website is error-free at all times.",
      "Our total liability for any claim arising from the use of our services shall not exceed the amount paid by the patient for the specific service in question.",
      "We are not liable for any indirect, incidental, or consequential damages resulting from the use of our services or website.",
    ],
  },
  {
    icon: CreditCard,
    title: "Payments & Cancellations",
    content: [
      "Initial hair health assessments via our online form are provided free of charge.",
      "Fees for at-home visits, doctor consultations, and treatment packages will be communicated clearly before any payment is required.",
      "Payments are processed securely through our authorised payment partners.",
      "Cancellations of scheduled appointments must be made at least 24 hours in advance. Late cancellations may be subject to a rescheduling fee.",
      "Refund requests for treatment packages are subject to our Refund Policy and must be initiated within the specified timeframe.",
    ],
  },
  {
    icon: ShieldAlert,
    title: "Patient Responsibilities",
    content: [
      "Patients must provide accurate, complete, and truthful information during the assessment and throughout the treatment process.",
      "Patients are responsible for following the prescribed treatment plan and reporting any adverse reactions promptly.",
      "Patients must ensure a safe and accessible environment for at-home technician visits.",
      "Sharing your account credentials, assessment results, or prescribed treatments with others is done at your own risk.",
      "Patients must be 18 years or older to use our services independently. Minors require parental or guardian consent.",
    ],
  },
  {
    icon: Ban,
    title: "Prohibited Conduct",
    content: [
      "Misrepresenting your identity or providing false health information during the assessment process.",
      "Attempting to obtain prescription medications or treatments for someone other than yourself.",
      "Using our platform to solicit, advertise, or promote competing services.",
      "Interfering with the normal operation of our website or services through automated bots, scraping, or other technical means.",
      "Harassing, threatening, or behaving inappropriately toward our staff, technicians, or medical professionals.",
    ],
  },
  {
    icon: RefreshCw,
    title: "Modifications to Terms",
    content: [
      "Roota Hair Clinic reserves the right to update or modify these Terms of Service at any time.",
      "Material changes will be communicated via email or a prominent notice on our website at least 14 days before they take effect.",
      "Your continued use of our services after changes are posted constitutes acceptance of the revised terms.",
      "We encourage you to review this page periodically to stay informed about our terms and conditions.",
    ],
  },
  {
    icon: Gavel,
    title: "Governing Law & Dispute Resolution",
    content: [
      "These Terms of Service are governed by and construed in accordance with the laws of India.",
      "Any disputes arising from the use of our services shall first be resolved through good-faith negotiation between the parties.",
      "If negotiation fails, disputes shall be submitted to binding arbitration in Mumbai, Maharashtra, India, in accordance with the Arbitration and Conciliation Act, 1996.",
      "The courts of Mumbai, Maharashtra shall have exclusive jurisdiction over any legal proceedings.",
    ],
  },
];

export default function Terms() {
  usePageMeta({
    title: "Terms of Service",
    description: "Roota Hair Clinic's terms of service. Understand our service agreement, medical disclaimers, and patient responsibilities.",
  });

  return (
    <div data-testid="page-terms" className="min-h-screen bg-background">
      <div className="bg-gradient-to-b from-primary/5 to-transparent py-10 pb-4">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <ScrollReveal variant="fadeUp">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Gavel className="w-6 h-6 text-primary" />
            </div>
            <SectionHeading
              title="Terms of Service"
              subtitle="Please read these terms carefully before using Roota Hair Clinic's services. By using our platform, you agree to be bound by these terms."
            />
            <p className="text-sm text-muted-foreground" data-testid="text-terms-effective-date">
              Effective Date: January 1, 2025 | Last Updated: January 1, 2025
            </p>
          </ScrollReveal>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 pb-24">
        <div className="space-y-6">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <ScrollReveal key={section.title} variant="fadeUp" delay={index * 0.05}>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3
                          className="font-serif text-lg font-semibold mb-3"
                          data-testid={`text-terms-section-${index}`}
                        >
                          {section.title}
                        </h3>
                        <ul className="space-y-2">
                          {section.content.map((item, i) => (
                            <li
                              key={i}
                              className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-primary/40 mt-1.5 shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal variant="fadeUp" delay={0.2}>
          <Card className="mt-8">
            <CardContent className="p-6">
              <h3 className="font-serif text-lg font-semibold mb-3" data-testid="text-terms-contact">
                Questions About These Terms?
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                If you have any questions or concerns about these Terms of Service, please contact us:
              </p>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>Email: legal@rootahairclinic.com</p>
                <p>Phone: +91 99999 99999</p>
                <p>Address: Mumbai, Maharashtra, India</p>
              </div>
            </CardContent>
          </Card>
        </ScrollReveal>
      </div>
    </div>
  );
}
