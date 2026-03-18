import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BackToTop } from "@/components/back-to-top";
import { CustomCursor } from "@/components/custom-cursor";
import { ThemeProvider } from "@/components/theme-provider";
import { lazy, Suspense, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { trackPageView, trackScrollDepth } from "./lib/tracking";

const Home = lazy(() => import("@/pages/home"));
const Assessment = lazy(() => import("@/pages/assessment"));
const AtHome = lazy(() => import("@/pages/at-home"));
const Science = lazy(() => import("@/pages/science"));
const Results = lazy(() => import("@/pages/results"));
const Knowledge = lazy(() => import("@/pages/knowledge"));
const About = lazy(() => import("@/pages/about"));
const Doctors = lazy(() => import("@/pages/doctors"));
const HowItWorks = lazy(() => import("@/pages/how-it-works"));
const Admin = lazy(() => import("@/pages/admin"));
const Privacy = lazy(() => import("@/pages/privacy"));
const Terms = lazy(() => import("@/pages/terms"));
const Dashboard = lazy(() => import("@/pages/dashboard"));
const Pricing = lazy(() => import("@/pages/pricing"));
const HairLossMale = lazy(() => import("@/pages/hair-loss-male"));
const HairLossFemale = lazy(() => import("@/pages/hair-loss-female"));
const HairLossKids = lazy(() => import("@/pages/hair-loss-kids"));
const HairDiseases = lazy(() => import("@/pages/hair-diseases"));
const HairTransplant = lazy(() => import("@/pages/hair-transplant"));
const DrRitesh = lazy(() => import("@/pages/dr-ritesh"));
const Products = lazy(() => import("@/pages/products"));
const DiagnosticReport = lazy(() => import("@/pages/diagnostic-report"));
const NotFound = lazy(() => import("@/pages/not-found"));

const EngagementSidebar = lazy(() => import("@/components/engagement-sidebar").then(m => ({ default: m.EngagementSidebar })));
const ExitIntentPopup = lazy(() => import("@/components/exit-intent-popup").then(m => ({ default: m.ExitIntentPopup })));
const SocialProofBar = lazy(() => import("@/components/social-proof-bar").then(m => ({ default: m.SocialProofBar })));
const FloatingCTA = lazy(() => import("@/components/floating-cta").then(m => ({ default: m.FloatingCTA })));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/assessment" component={Assessment} />
        <Route path="/at-home" component={AtHome} />
        <Route path="/science" component={Science} />
        <Route path="/results" component={Results} />
        <Route path="/knowledge" component={Knowledge} />
        <Route path="/knowledge/:slug" component={Knowledge} />
        <Route path="/about" component={About} />
        <Route path="/doctors" component={Doctors} />
        <Route path="/how-it-works" component={HowItWorks} />
        <Route path="/admin" component={Admin} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/pricing" component={Pricing} />
        <Route path="/hair-loss/male" component={HairLossMale} />
        <Route path="/hair-loss/female" component={HairLossFemale} />
        <Route path="/hair-loss/kids" component={HairLossKids} />
        <Route path="/hair-diseases" component={HairDiseases} />
        <Route path="/hair-transplant" component={HairTransplant} />
        <Route path="/dr-ritesh" component={DrRitesh} />
        <Route path="/shop" component={Products} />
        <Route path="/diagnostic-report" component={DiagnosticReport} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function useScrollDepthTracking() {
  const milestones = useRef(new Set<number>());
  useEffect(() => {
    const handler = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = Math.round((scrollTop / docHeight) * 100);
      for (const m of [25, 50, 75, 90]) {
        if (pct >= m && !milestones.current.has(m)) {
          milestones.current.add(m);
          trackScrollDepth(m);
        }
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
}

function App() {
  const [location] = useLocation();
  const isAdmin = location === "/admin";

  useEffect(() => {
    trackPageView(location);
  }, [location]);

  useScrollDepthTracking();

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          {isAdmin ? (
            <Router />
          ) : (
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-1">
                <Router />
              </main>
              <Footer />
              <Suspense fallback={null}>
                <FloatingCTA />
                <EngagementSidebar />
                <ExitIntentPopup />
                <SocialProofBar />
              </Suspense>
              <BackToTop />
            </div>
          )}
          <CustomCursor />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
