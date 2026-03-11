import CaseStudyLayout from "@/components/portfolio/CaseStudyLayout";

export default function PhotoForecasting() {
  return (
    <CaseStudyLayout
      title="AI-Powered Photo Supply Forecasting"
      subtitle="Transitioning from a manual, 'run-to-fail' ordering model to a proactive, AI-driven workflow that forecasts demand 30 days in advance."
      heroImage="/images/photo-hero.png"
      role="UX Design Manager"
      team="1 Product Designer, 1 Copywriter"
      timeline="4 weeks (Two 2-week sprints)"
      impact="70% reduction in downtime caused by cancelled or delayed orders"
      sections={[
        {
          type: "heading",
          content: "Overview",
        },
        {
          type: "text",
          content:
            'Historically, Walgreens store associates managed photo supplies (paper, ink, etc.) reactively. Orders were placed only when stock ran out, leading to frequent "out-of-stock" cancellations and customer frustration.',
        },
        {
          type: "stats",
          items: [
            { value: "70%", label: "Reduction in downtime" },
            { value: "30 days", label: "Forecast window" },
            { value: "4 weeks", label: "Sprint timeline" },
          ],
        },
        {
          type: "heading",
          content: "Discovery & Research",
        },
        {
          type: "text",
          content:
            "Given the two-sprint deadline, I facilitated rapid discovery workshops and led my team in on-site field research at local stores. We spent time with the associates who used the legacy system to understand the friction points of their daily environment. Using Figma, we built high-fidelity clickable prototypes to validate workflow concepts directly with store associates, ensuring our solutions were grounded in real-time user insights.",
        },
        {
          type: "text",
          content:
            'We quickly realized that while we initially envisioned a linear digital checklist, the physical reality of a stockroom is non-linear. Associates move through aisles based on physical proximity, meaning a rigid digital list would actually decrease their efficiency. We also identified a "Trust Gap" where users were hesitant to rely on AI numbers unless they felt they had the ultimate authority to override the system.',
        },
        {
          type: "heading",
          content: "Design Strategy & Challenges",
        },
        {
          type: "text",
          content:
            'My primary role as manager was navigating the high-level trade-offs between technical AI capabilities and human-centered retail realities. We wrestled with the concept of "explainability"—deciding exactly how much of the forecasting logic to surface in the UI.',
        },
        {
          type: "text",
          content:
            'We ultimately decided to prioritize a clean interface that provided "just-in-time" data only when a user questioned a specific quantity. This led to a strategic pivot toward a barcode-first workflow. Instead of following a screen, associates could move through the stockroom naturally, scanning items to instantly pull up the AI forecast.',
        },
        {
          type: "heading",
          content: "The Solution",
        },
        {
          type: "text",
          content:
            'We extended the existing myInventory design system to include new predictive components, such as a monthly forecast dashboard and a smart bulk-submission tool. The final design allowed for a "flexible-trust" model where the AI provides the baseline, but the associate retains the power to adjust quantities before submission.',
        },
        {
          type: "image",
          src: "/images/photo-mockup.png",
          alt: "Detailed mockup showing the smart photo material order list",
        },
        {
          type: "heading",
          content: "Impact & Results",
        },
        {
          type: "text",
          content:
            "The implementation of the AI-powered workflow fundamentally stabilized the photo supply chain. The project achieved a 70% reduction in downtime caused by cancelled or delayed customer orders. By shifting the culture from reactive panic-ordering to a proactive monthly plan, we not only improved the bottom line but also enhanced the daily work-life of store associates.",
        },
        {
          type: "text",
          content:
            "The project proved that AI is most effective when it gets out of the way of the user, serving as a support tool rather than a rigid controller.",
        },
        {
          type: "text",
          content:
            "We extended the design system to accommodate the new AI driven workflow (credit goes to JJ Liwanag from my team, who built the original design system).",
        },
        {
          type: "carousel",
          images: [
            { src: "/images/photo-system.png", alt: "Extended design system components for the AI-driven workflow" },
            {
              src: "/images/photo-styleguide1.png",
              alt: "Color, typography, shadows, and iconography guidelines for the Walgreens Android UI library",
            },
            {
              src: "/images/photo-styleguide2.png",
              alt: "Responsive layout specifications for mobile, tablet, and desktop breakpoints",
            },
            { src: "/images/photo-styleguide3.png", alt: "List component patterns for phone and tablet form factors" },
          ],
        },
      ]}
    />
  );
}
