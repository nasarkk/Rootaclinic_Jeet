import { Link } from "wouter";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { SiInstagram, SiFacebook, SiYoutube, SiLinkedin } from "react-icons/si";
import { Button } from "@/components/ui/button";
import rootaLogo from "@assets/Roota-Hair-Clinic-Logo-white-blue-03-scaled-1__4_-removebg-pre_1773160905900.png";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "At-Home Service", href: "/at-home" },
  { label: "Science", href: "/science" },
  { label: "Results", href: "/results" },
  { label: "Knowledge Hub", href: "/knowledge" },
  { label: "Pricing", href: "/pricing" },
  { label: "Doctors & Team", href: "/doctors" },
  { label: "Dr. Ritesh Safariya", href: "/dr-ritesh" },
];

const hairLossLinks = [
  { label: "Male Hair Loss", href: "/hair-loss/male" },
  { label: "Female Hair Loss", href: "/hair-loss/female" },
  { label: "Kids Hair Loss", href: "/hair-loss/kids" },
  { label: "Hair Diseases", href: "/hair-diseases" },
  { label: "Hair Transplant", href: "/hair-transplant" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "About & Contact", href: "/about" },
];

const socialLinks = [
  { icon: SiInstagram, href: "https://www.instagram.com/rootahairclinic", label: "Follow us on Instagram" },
  { icon: SiFacebook, href: "https://www.facebook.com/rootahairclinic", label: "Follow us on Facebook" },
  { icon: SiYoutube, href: "https://www.youtube.com/@rootahairclinic", label: "Subscribe on YouTube" },
  { icon: SiLinkedin, href: "https://www.linkedin.com/company/rootahairclinic", label: "Connect on LinkedIn" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t" data-testid="footer" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-1">
            <Link href="/">
              <img
                src={rootaLogo}
                alt="Roota Hair Clinic"
                className="h-[60px] w-auto max-w-[220px] cursor-pointer object-contain dark:hidden"
                style={{ filter: "sepia(1) saturate(3) hue-rotate(145deg) brightness(0.55)" }}
                data-testid="text-footer-logo"
              />
              <img
                src={rootaLogo}
                alt="Roota Hair Clinic"
                className="h-[60px] w-auto max-w-[220px] cursor-pointer object-contain hidden dark:block"
                style={{ filter: "brightness(0) invert(1)" }}
                data-testid="text-footer-logo-dark"
              />
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              India's first hybrid hair clinic. Clinical-grade hair diagnosis
              and treatment delivered to your doorstep.
            </p>
            <div className="flex items-center gap-1 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  data-testid={`link-social-${social.label.split(" ").pop()?.toLowerCase()}`}
                >
                  <Button size="icon" variant="ghost" tabIndex={-1}>
                    <social.icon className="w-4 h-4" />
                  </Button>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4" data-testid="text-footer-quicklinks">
              Quick Links
            </h3>
            <ul className="space-y-1" role="list">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors inline-block py-1.5"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4" data-testid="text-footer-hairloss">
              Hair Loss & Treatments
            </h3>
            <ul className="space-y-1" role="list">
              {hairLossLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors inline-block py-1.5"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4" data-testid="text-footer-contact-heading">
              Contact Us
            </h3>
            <address className="not-italic">
              <ul className="space-y-3" role="list">
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" aria-hidden="true" />
                  <div className="text-sm text-muted-foreground">
                    <a
                      href="tel:+919699581541"
                      className="hover:text-foreground transition-colors"
                      data-testid="link-phone"
                    >
                      +91-9699581541
                    </a>
                    <br />
                    <a
                      href="tel:+919022725969"
                      className="hover:text-foreground transition-colors"
                      data-testid="link-phone-2"
                    >
                      +91-9022725969
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" aria-hidden="true" />
                  <a
                    href="mailto:hello@rootahairclinic.com"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-email"
                  >
                    hello@rootahairclinic.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" aria-hidden="true" />
                  <a
                    href="https://wa.me/919699581541"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-whatsapp-footer"
                  >
                    WhatsApp Us
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" aria-hidden="true" />
                  <span className="text-sm text-muted-foreground">
                    A2-104, 1st Floor, Prabhakar CHS Society, Shanti Nagar, Sec.4, Mira Road (E), Mumbai, Maharashtra 401107
                  </span>
                </li>
              </ul>
            </address>
          </div>

          <div>
            <h3 className="font-semibold mb-4" data-testid="text-footer-legal-heading">
              Legal
            </h3>
            <ul className="space-y-1" role="list">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="text-sm text-muted-foreground hover:text-foreground cursor-pointer transition-colors inline-block py-1.5"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t">
          <h3 className="font-serif text-lg font-semibold text-center mb-4">Find Us</h3>
          <div className="w-full rounded-xl overflow-hidden shadow-md" style={{ aspectRatio: "16/5" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.0!2d72.8544!3d19.2812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDE2JzUyLjMiTiA3MsKwNTEnMTUuOCJF!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Roota Hair Clinic Location - Mira Road, Mumbai"
            />
          </div>
          <p className="text-xs text-muted-foreground text-center mt-2">
            A2-104, 1st Floor, Prabhakar CHS Society, Shanti Nagar, Sec.4, Mira Road (E), Mumbai 401107
          </p>
        </div>

        <div className="mt-8 pt-6 border-t text-center">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            &copy; {new Date().getFullYear()} Roota Hair Clinic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
