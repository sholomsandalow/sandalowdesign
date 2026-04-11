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
          type: "callout",
          content:
            '<strong class="text-foreground text-lg font-display">TL;DR</strong><br class="mb-2" />I led end-to-end UX for an AI-powered photo forecasting system that reduced photo downtime at Walgreens stores by <strong>70%</strong>. <a href="#sample-design-documents" class="text-primary hover:underline font-medium">See the work →</a>',
        },
        {
          type: "heading",
          content: "Overview",
        },
        {
          type: "text",
          content:
            "Historically, Walgreens store associates managed photo supplies (paper, posterboard, ink, etc.) reactively, placing orders only after stock ran out—often leading to cancellations and customer frustration.  To address this, the team developed an AI-powered forecasting system that predicted how much inventory each store needed to order based on historical order volume, then delivered recommended order quantities directly to store handheld devices.",
        },
        {
          type: "text",
          content:
            "The team aimed to launch quickly to a small set of pilot stores to begin training the AI model and test the workflow before a chain-wide rollout ahead of the holiday season—when photo printing demand is highest and order cancellations have the greatest impact on revenue and customer satisfaction. <strong>My design team was given a tight timeline of two two-week sprints.</strong>",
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
            "Given the compressed timeline, I facilitated rapid discovery workshops with cross-functional partners across product management, supply chain logistics, AI/ML, data science, and store operations.",
        },
        {
          type: "text",
          content:
            "I also led my team in on-site field research at local stores. We spent time with the associates responsible for managing photo inventory and ordering supplies to understand their environment, workflow, and the friction points in their current process. These insights helped inform the design of the AI-enabled workflow and user interface.",
        },
        {
          type: "text",
          content:
            "Using Figma, we built high-fidelity clickable prototypes to validate workflow concepts directly with store associates, ensuring that our solutions were grounded in real user insights.",
        },
        {
          type: "heading",
          content: "Design Strategy & Challenges",
        },
        {
          type: "text",
          content:
            "Creating a product list for ordering might seem like a straightforward design task, but our field research and discovery workshops surfaced several important complexities and design decisions that needed to be addressed within the tight timeline.",
        },
        {
          type: "text",
          content:
            "One key challenge involved the accuracy of the recommended order quantities. Early in the rollout, forecasts might be inaccurate as the AI model began training. We needed to determine how store associates would know whether the recommendations were trustworthy. Should we show how the numbers were calculated? Would that help associates correct underlying data, or would it reduce their confidence in the system?",
        },
        {
          type: "text",
          content:
            "After testing prototypes with multiple store associates (who were generous with their time and feedback) we found that they did want visibility into the calculation. The recommended quantity was derived from a simple formula: forecasted demand minus current on-hand inventory. However, associates explained that the on-hand inventory values were often incorrect. As a result, we required associates to verify or adjust the on-hand inventory within the interface before moving to the next step of ordering the item.",
        },
        {
          type: "image",
          src: "/images/photo-user-flow.png",
          alt: "",
          className: "md:max-w-2xl md:mx-auto [&_img]:border-0 [&_img]:rounded-none",
        },
        {
          type: "image",
          src: "/images/photo-ordering-ui.png",
          alt: "The mandatory on-hand inventory verification flow: associates must confirm or update their current stock before the system calculates the recommended order quantity",
          className: "md:max-w-3xl md:mx-auto [&_img]:border-0",
        },
        {
          type: "text",
          content:
            "We also had to determine whether the ordering workflow should be rigid or flexible. Initially, we considered requiring users to work through the list sequentially, verifying forecasts and adding items one by one. However, after observing photo storage rooms and the process associates used to locate materials, we realized that a rigid workflow would slow them down. The more efficient approach was to allow associates to locate materials in whatever order was most convenient for them—something that varied significantly by store and by team member. Once they found an item, they could simply scan the barcode to bring up the forecasted demand and add it to the order.",
        },
        {
          type: "image",
          src: "/images/photo-barcode-scanning.png",
          alt: "Instead of having to order each item in the sequence determined by the list, store associates can scan an item's barcode to bring it up directly, for easy ordering.",
          className: "md:max-w-2xl md:mx-auto [&_img]:border-0",
        },
        {
          type: "text",
          content:
            "Finally, we had to determine how much onboarding content to include within the app for what was essentially a new ordering workflow. We ultimately decided that since this would become a regular task—typically completed by an experienced associate responsible for store operations—the interface should remain streamlined rather than cluttered with instructional content that would only be useful during the first few uses.",
        },
        {
          type: "heading",
          content: "The Solution",
        },
        {
          type: "text",
          content:
            "My team designed a flexible, AI-powered workflow that enabled quick and easy order submission. We created home screen alerts and notifications to let associates know when a new forecast was available, along with a product list and ordering flow that allowed store associates to locate and order photo supplies in whatever sequence was most efficient for their store environment.",
        },
        {
          type: "text",
          content:
            "The interface was designed to deliver clear, glanceable, and actionable views—presenting the right amount of information at the right time, allowing associates to move quickly through a repetitive task while also enabling them to correct inaccuracies in the underlying inventory data that affected the forecast.",
        },
        {
          type: "text",
          content:
            "We extended the existing myInventory design system with new predictive components, barcode scanning and search interfaces, alert and notification modules, a monthly forecast dashboard, and a smart bulk-submission tool.",
        },
        {
          type: "heading",
          content: "Impact & Results",
        },
        {
          type: "text",
          content:
            "The AI-powered workflow was initially released to a small set of pilot stores and eventually rolled out chain-wide. The solution <strong>reduced downtime caused by cancelled or delayed customer orders by 70%</strong>. By shifting stores from reactive, last-minute ordering to proactive monthly planning, the system improved both operational performance and the day-to-day experience of store associates.",
        },
        {
          type: "text",
          content:
            "We extended the design system to accommodate the new AI driven workflow (credit goes to JJ Liwanag from my team, who built the original design system).",
        },
        {
          type: "heading",
          content: "Sample Design Documents",
          anchorId: "sample-design-documents",
        },
        {
          type: "image",
          src: "/images/photo-user-flow-happy-path.png",
          alt: "Smart Photo Ordering — Happy Path User Flow",
          className: "[&_img]:border-0 [&_img]:rounded-none",
        },
        {
          type: "image-grid",
          className: "grid-cols-2 md:grid-cols-3",
          images: [
            { src: "/images/photo-screen1.png", alt: "Smart Photo Ordering menu" },
            { src: "/images/photo-screen2.png", alt: "Forecast list with order quantities" },
            { src: "/images/photo-screen3.png", alt: "Verify on-hand quantity dialog" },
            { src: "/images/photo-screen4.png", alt: "Loading state" },
            { src: "/images/photo-screen4a.png", alt: "Added to order confirmation" },
            { src: "/images/photo-screen5.png", alt: "Review order screen" },
            { src: "/images/photo-screen6.png", alt: "Review order prompt" },
            { src: "/images/photo-screen7.png", alt: "Order completion confirmation" },
            { src: "/images/photo-screen8.png", alt: "Error handling screen" },
          ],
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
