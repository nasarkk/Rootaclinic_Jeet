import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, Sun, Moon, ChevronDown } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import rootaLogoNav from "@assets/roota-logo-navbar.png";
import rootaLogoFull from "@assets/roota-logo-trimmed.png";

interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

const navLinks: NavLink[] = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "At-Home Service", href: "/at-home" },
  {
    label: "Hair Loss",
    href: "#",
    children: [
      { label: "Male Hair Loss", href: "/hair-loss/male" },
      { label: "Female Hair Loss", href: "/hair-loss/female" },
      { label: "Kids Hair Loss", href: "/hair-loss/kids" },
      { label: "Hair Diseases", href: "/hair-diseases" },
    ],
  },
  {
    label: "Treatments",
    href: "#",
    children: [
      { label: "Hair Transplant", href: "/hair-transplant" },
      { label: "Pricing", href: "/pricing" },
      { label: "Science", href: "/science" },
    ],
  },
  {
    label: "About Us",
    href: "#",
    children: [
      { label: "Dr. Ritesh Safariya", href: "/dr-ritesh" },
      { label: "Doctors & Team", href: "/doctors" },
      { label: "Results", href: "/results" },
      { label: "About", href: "/about" },
    ],
  },
  { label: "Knowledge Hub", href: "/knowledge" },
  { label: "Shop", href: "/shop" },
  { label: "Dashboard", href: "/dashboard" },
];

function DesktopDropdown({ link }: { link: NavLink }) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      data-testid={`dropdown-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <Button
        variant="ghost"
        className="text-sm font-medium gap-1"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        {link.label}
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </Button>
      {open && (
        <div className="absolute top-full left-0 mt-1 w-52 bg-popover border rounded-lg shadow-lg py-1 z-50" role="menu">
          {link.children!.map((child) => (
            <Link key={child.href} href={child.href}>
              <button
                className="w-full text-left px-4 py-2.5 text-sm hover:bg-accent transition-colors"
                onClick={() => setOpen(false)}
                role="menuitem"
                data-testid={`link-dropdown-${child.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {child.label}
              </button>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("/#")) {
      const id = href.replace("/#", "");
      if (location === "/") {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-[100] transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b shadow-sm"
          : "bg-transparent"
      }`}
      data-testid="navbar"
      role="banner"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 px-4 py-3 md:px-6 overflow-x-hidden">
        <Link href="/" data-testid="link-logo">
          <img
            src={rootaLogoNav}
            alt="Roota Hair Clinic"
            className="h-10 md:h-11 w-auto max-w-[140px] md:max-w-[160px] cursor-pointer dark:brightness-0 dark:invert object-contain"
          />
        </Link>

        <nav className="hidden xl:flex items-center gap-0.5" data-testid="nav-desktop" role="navigation" aria-label="Main navigation">
          {navLinks.map((link) =>
            link.children ? (
              <DesktopDropdown key={link.label} link={link} />
            ) : (
              <Link key={link.href} href={link.href}>
                <Button
                  variant="ghost"
                  className="text-sm font-medium"
                  onClick={() => handleNavClick(link.href)}
                  data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {link.label}
                </Button>
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </Button>
          <Link href="/assessment" data-testid="link-book-assessment-nav">
            <Button className="hidden sm:inline-flex text-sm">
              Book Free Assessment
            </Button>
          </Link>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                className="xl:hidden"
                aria-label="Open navigation menu"
                data-testid="button-mobile-menu"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] overflow-y-auto">
              <SheetHeader>
                <SheetTitle>
                  <img
                    src={rootaLogoFull}
                    alt="Roota Hair Clinic"
                    className="h-10 w-auto max-w-[200px] object-contain dark:brightness-0 dark:invert"
                  />
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-0.5 mt-6" data-testid="nav-mobile" role="navigation" aria-label="Mobile navigation">
                <Link href="/">
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-sm font-medium"
                    onClick={() => setMobileOpen(false)}
                    data-testid="link-mobile-home"
                  >
                    Home
                  </Button>
                </Link>
                {navLinks.map((link) =>
                  link.children ? (
                    <div key={link.label}>
                      <Button
                        variant="ghost"
                        className="w-full justify-between text-sm font-medium"
                        onClick={() =>
                          setMobileExpanded(
                            mobileExpanded === link.label ? null : link.label
                          )
                        }
                        aria-expanded={mobileExpanded === link.label}
                        data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {link.label}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileExpanded === link.label ? "rotate-180" : ""
                          }`}
                        />
                      </Button>
                      {mobileExpanded === link.label && (
                        <div className="pl-4 flex flex-col gap-0.5">
                          {link.children!.map((child) => (
                            <Link key={child.href} href={child.href}>
                              <Button
                                variant="ghost"
                                className="w-full justify-start text-sm text-muted-foreground"
                                onClick={() => handleNavClick(child.href)}
                                data-testid={`link-mobile-${child.label.toLowerCase().replace(/\s+/g, "-")}`}
                              >
                                {child.label}
                              </Button>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link key={link.href} href={link.href}>
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-sm font-medium"
                        onClick={() => handleNavClick(link.href)}
                        data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {link.label}
                      </Button>
                    </Link>
                  )
                )}
                <div className="mt-4 pt-4 border-t">
                  <Link href="/assessment">
                    <Button
                      className="w-full"
                      onClick={() => setMobileOpen(false)}
                      data-testid="link-book-assessment-mobile"
                    >
                      Book Free Assessment
                    </Button>
                  </Link>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
