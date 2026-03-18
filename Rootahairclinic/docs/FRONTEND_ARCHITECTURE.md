# Frontend Architecture

## Overview

The frontend is a React 18 single-page application built with TypeScript, using Vite as the build tool and Tailwind CSS for styling. It follows a component-based architecture with lazy-loaded pages for optimal performance.

## UI Framework

- **React 18** with functional components and hooks
- **TypeScript** for type safety
- **Tailwind CSS 3** for utility-first styling
- **shadcn/ui** (Radix UI + Tailwind) providing 40+ accessible UI primitives
- **Framer Motion** for animations and transitions
- **Lucide React** for consistent iconography
- **Recharts** for admin dashboard charts

## Routing

Uses **Wouter** (lightweight alternative to React Router):

```
/                    → Home (landing page)
/assessment          → Hair Health Assessment Form
/at-home             → At-Home Service Information
/science             → Hair Science Education
/results             → Before/After Results Gallery
/knowledge           → Knowledge Base / Blog
/knowledge/:slug     → Individual Article
/about               → About Roota Hair Clinic
/doctors             → Doctor Profiles
/how-it-works        → Service Process Explanation
/pricing             → Treatment Plans & Pricing
/hair-loss/male      → Male Hair Loss Information
/hair-loss/female    → Female Hair Loss Information
/hair-loss/kids      → Children's Hair Loss Information
/hair-diseases       → Hair Disease Encyclopedia
/hair-transplant     → Hair Transplant Information
/dr-ritesh           → Dr. Ritesh Safariya Profile
/shop                → Product Catalog
/privacy             → Privacy Policy
/terms               → Terms of Service
/admin               → Admin Dashboard (no navbar/footer)
/dashboard           → Patient Dashboard
```

## State Management

- **TanStack React Query** for all server state (API data fetching, caching, mutations)
- **React hooks** (`useState`, `useRef`, `useEffect`) for local UI state
- No global state library (Redux/Zustand) - server state handled entirely by React Query

## Component Structure

### Layout Components
- `Navbar` - Responsive navigation with mobile menu, service dropdowns
- `Footer` - Site footer with links, contact info, social media
- `BackToTop` - Scroll-to-top button
- `CustomCursor` - Custom cursor effect for desktop
- `ThemeProvider` - Dark/light theme support via next-themes

### Engagement Components (Lazy-loaded)
- `FloatingCTA` - Persistent call-to-action button
- `EngagementSidebar` - Side panel with contact/booking options
- `ExitIntentPopup` - Popup triggered on exit intent
- `SocialProofBar` - Real-time social proof notifications

### Shared Components
- `SectionHeading` - Consistent section title styling
- `ScrollReveal` - Scroll-triggered animation wrapper
- `PageFaq` - FAQ accordion component
- `BeforeAfterSlider` - Image comparison slider
- `ResultsLightbox` - Full-screen image viewer
- `MedicalDisclaimer` - Medical disclaimer notice

### UI Primitives (shadcn/ui - 40+ components)
Accordion, Alert, AlertDialog, AspectRatio, Avatar, Badge, Breadcrumb, Button, Calendar, Card, Carousel, Chart, Checkbox, Collapsible, Command, ContextMenu, Dialog, Drawer, DropdownMenu, Form, HoverCard, Input, InputOTP, Label, Menubar, NavigationMenu, Pagination, Popover, Progress, RadioGroup, ResizablePanel, ScrollArea, Select, Separator, Sheet, Skeleton, Slider, Switch, Table, Tabs, Textarea, Toast, Toggle, ToggleGroup, Tooltip

## Page Architecture

### Public Pages

| Page | Description |
|------|-------------|
| `Home` | Hero section, services overview, testimonials, CTA sections |
| `Assessment` | Multi-step hair health assessment form with scoring algorithm |
| `AtHome` | At-home visit service details and booking |
| `Science` | Hair science education with visual aids |
| `Results` | Before/after photo gallery with lightbox |
| `Knowledge` | Blog listing with category filtering |
| `About` | Company story, mission, team overview |
| `Doctors` | Doctor profiles and credentials |
| `HowItWorks` | Step-by-step process explanation |
| `Pricing` | Treatment plan comparison with pricing |
| `HairLossMale` | Male-specific hair loss information |
| `HairLossFemale` | Female-specific hair loss information |
| `HairLossKids` | Children's hair loss information |
| `HairDiseases` | Hair disease encyclopedia |
| `HairTransplant` | Transplant procedure information |
| `DrRitesh` | Lead doctor profile page |
| `Products` | Product catalog with categories |
| `Privacy` | Privacy policy |
| `Terms` | Terms of service |

### Authenticated Pages

| Page | Description |
|------|-------------|
| `Admin` | Full admin dashboard with tabs for leads, appointments, reviews, analytics |
| `Dashboard` | Patient self-service portal with appointment tracking, notifications |

## API Integration

All API calls go through a centralized query client (`lib/queryClient.ts`) with:
- Automatic retry on failure
- Request deduplication
- Cache invalidation on mutations
- Error handling with toast notifications

## Analytics & Tracking

- `lib/tracking.ts` provides page view and scroll depth tracking
- Scroll depth milestones tracked at 25%, 50%, 75%, 90%
- Page view tracking on route changes

## Performance Optimizations

- **Code splitting**: All pages are lazy-loaded with `React.lazy()`
- **Suspense boundaries**: Loading spinners during chunk loading
- **Path aliases**: `@/` for client source, `@shared/` for shared types
- **Tree shaking**: Vite's built-in dead code elimination
- **Image optimization**: Sharp for server-side image processing
- **Asset hashing**: Content-based file hashing for cache busting

## Build Configuration

```typescript
// vite.config.ts
{
  plugins: [react(), runtimeErrorOverlay()],
  resolve: {
    alias: {
      "@": "client/src",
      "@shared": "shared",
      "@assets": "attached_assets"
    }
  },
  root: "client",
  build: { outDir: "dist/public" }
}
```

## Conditional Layout

The `App` component renders different layouts based on the route:
- **Admin page** (`/admin`): No navbar or footer, standalone layout
- **All other pages**: Full layout with navbar, footer, and engagement components
