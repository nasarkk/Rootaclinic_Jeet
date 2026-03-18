declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    gtag: (...args: unknown[]) => void;
    fbq: (...args: unknown[]) => void;
  }
}

const GTM_ID = import.meta.env.VITE_GTM_ID || "";
const GA4_ID = import.meta.env.VITE_GA4_ID || "";
const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID || "";

export function initTracking() {
  if (typeof window === "undefined") return;

  if (GTM_ID) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    document.head.appendChild(script);
  }

  if (GA4_ID) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments as unknown as Record<string, unknown>);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID, { send_page_view: false });
  }

  if (META_PIXEL_ID) {
    const script = document.createElement("script");
    script.textContent = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`;
    document.head.appendChild(script);
  }
}

export function trackPageView(path: string) {
  if (GA4_ID && window.gtag) {
    window.gtag("event", "page_view", { page_path: path });
  }
  if (META_PIXEL_ID && window.fbq) {
    window.fbq("track", "PageView");
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, unknown>
) {
  if (GA4_ID && window.gtag) {
    window.gtag("event", eventName, params);
  }

  if (window.dataLayer) {
    window.dataLayer.push({ event: eventName, ...params });
  }

  if (META_PIXEL_ID && window.fbq) {
    window.fbq("trackCustom", eventName, params);
  }
}

export function trackFormSubmission(formName: string, data?: Record<string, unknown>) {
  trackEvent("form_submission", { form_name: formName, ...data });
  if (META_PIXEL_ID && window.fbq) {
    window.fbq("track", "Lead", { content_name: formName });
  }
}

export function trackCTAClick(ctaName: string, destination?: string) {
  trackEvent("cta_click", { cta_name: ctaName, destination });
}

export function trackWhatsAppClick() {
  trackEvent("whatsapp_click", { method: "whatsapp" });
}

export function trackScrollDepth(depth: number) {
  trackEvent("scroll_depth", { percent: depth });
}

export function trackConversion(conversionType: string, value?: number) {
  trackEvent("conversion", { conversion_type: conversionType, value });
  if (META_PIXEL_ID && window.fbq) {
    window.fbq("track", "CompleteRegistration", {
      content_name: conversionType,
      value,
    });
  }
}
