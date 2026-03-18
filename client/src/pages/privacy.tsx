import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Eye, Lock, UserCheck, FileText, Server, Bell, Scale } from "lucide-react";
import { usePageMeta } from "@/hooks/use-page-meta";

const sections = [
  {
    icon: Eye,
    title: "Information We Collect",
    content: [
      "Personal identification information: name, email address, phone number, age, gender, and residential address.",
      "Health-related information: hair condition details, medical history, current treatments, lifestyle factors (diet, stress levels, sleep patterns), and assessment results including your Hair Health Score.",
      "Appointment and scheduling data: preferred dates, times, and visit notes.",
      "Technical data: browser type, IP address, device information, and cookies when you use our website.",
      "Communication records: messages exchanged via WhatsApp, email, or our contact forms.",
    ],
  },
  {
    icon: FileText,
    title: "How We Use Your Information",
    content: [
      "To provide personalised hair health assessments and generate your Hair Health Score.",
      "To schedule and manage at-home technician visits and clinic appointments.",
      "To facilitate doctor consultations, diagnoses, and treatment plan creation.",
      "To process and ship treatment packages to your address.",
      "To communicate appointment confirmations, reminders, and treatment updates.",
      "To improve our services, conduct internal research, and enhance the patient experience.",
      "To comply with applicable legal and regulatory requirements in healthcare.",
    ],
  },
  {
    icon: Lock,
    title: "Data Security",
    content: [
      "We implement industry-standard encryption (TLS/SSL) for all data transmitted between your device and our servers.",
      "Patient health records are stored in encrypted databases with strict access controls.",
      "Access to personal and health data is limited to authorised medical professionals and staff on a need-to-know basis.",
      "We conduct regular security audits and vulnerability assessments to protect your information.",
      "All staff members are trained in data protection and patient confidentiality protocols.",
    ],
  },
  {
    icon: UserCheck,
    title: "Your Rights",
    content: [
      "Right to Access: You may request a copy of all personal and health data we hold about you.",
      "Right to Rectification: You can ask us to correct any inaccurate or incomplete information.",
      "Right to Erasure: You may request deletion of your personal data, subject to legal retention requirements for medical records.",
      "Right to Restrict Processing: You can ask us to limit how we use your data in certain circumstances.",
      "Right to Data Portability: You may request your data in a structured, commonly used, machine-readable format.",
      "Right to Withdraw Consent: You can withdraw your consent for data processing at any time by contacting us.",
    ],
  },
  {
    icon: Server,
    title: "Data Retention",
    content: [
      "Personal and health data is retained for as long as necessary to provide our services and comply with medical record-keeping regulations.",
      "Assessment data and treatment records are kept for a minimum of 7 years as required by Indian medical regulations.",
      "You may request earlier deletion of non-essential data by contacting our data protection team.",
      "Anonymised data may be retained indefinitely for statistical and research purposes.",
    ],
  },
  {
    icon: Bell,
    title: "Third-Party Sharing",
    content: [
      "We do not sell, trade, or rent your personal information to third parties.",
      "Health data may be shared with partner doctors and specialists involved in your treatment, with your consent.",
      "We may share data with courier services solely for the purpose of delivering treatment packages.",
      "We may disclose information when required by law, court order, or regulatory authority.",
      "Anonymised, aggregated data may be used for research and published in medical literature without identifying you.",
    ],
  },
  {
    icon: Scale,
    title: "Cookies & Tracking",
    content: [
      "Our website uses essential cookies to ensure proper functionality and maintain your session.",
      "Analytics cookies help us understand how visitors interact with our site so we can improve the experience.",
      "You can control cookie preferences through your browser settings at any time.",
      "We do not use advertising or tracking cookies for third-party marketing purposes.",
    ],
  },
];

export default function Privacy() {
  usePageMeta({
    title: "Privacy Policy",
    description: "Roota Hair Clinic's privacy policy. Learn how we collect, use, and protect your personal and health information.",
  });

  return (
    <div data-testid="page-privacy" className="min-h-screen bg-background">
      <div className="bg-gradient-to-b from-primary/5 to-transparent py-10 pb-4">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <ScrollReveal variant="fadeUp">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <SectionHeading
              title="Privacy Policy"
              subtitle="Your privacy matters to us. This policy explains how Roota Hair Clinic collects, uses, protects, and handles your personal and health information."
            />
            <p className="text-sm text-muted-foreground" data-testid="text-privacy-effective-date">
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
                          data-testid={`text-privacy-section-${index}`}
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
              <h3 className="font-serif text-lg font-semibold mb-3" data-testid="text-privacy-contact">
                Contact Our Data Protection Team
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                If you have any questions about this privacy policy, wish to exercise your rights, or have concerns about how your data is handled, please contact us:
              </p>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>Email: privacy@rootahairclinic.com</p>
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
