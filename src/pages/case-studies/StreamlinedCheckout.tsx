import CaseStudyLayout from "@/components/portfolio/CaseStudyLayout";

export default function StreamlinedCheckout() {
  return (
    <CaseStudyLayout
      title="Streamlined Checkout"
      subtitle="As UX Manager, I led the redesign of Walgreens' checkout, replacing a multi-page process with a streamlined one-click experience."
      heroImage="/images/checkout-hero.png"
      role="UX Design Manager"
      platform="iOS, Android, Web"
      impact="18% lift in conversion"
      sections={[
        {
          type: "heading",
          content: "Challenge",
        },
        {
          type: "text",
          content: "Walgreens' legacy checkout experience spanned multiple pages, required extensive scrolling, and repeated redundant information—creating friction and frustration. Mobile users were hit hardest, with abandonment rates exceeding 49%, translating into significant lost revenue.",
        },
        {
          type: "image",
          src: "/images/checkout-funnel.png",
          alt: "Checkout funnel analysis showing steep drop-offs at every step",
        },
        {
          type: "heading",
          content: "Insights",
        },
        {
          type: "text",
          content: "My team worked with the analytics team to perform a fallout analysis, which revealed steep drop-offs at every step of the funnel, from account creation to payment.",
        },
        {
          type: "image",
          src: "/images/checkout-causes.png",
          alt: "Root cause analysis of checkout abandonment",
        },
        {
          type: "text",
          content: "Root causes included cognitive overload, time-consuming unnecessary form fills, and unclear progress indicators.",
        },
        {
          type: "image",
          src: "/images/checkout-complexity.png",
          alt: "The current checkout process is overly complex, requiring multiple pages, excessive scrolling, and redundant information",
        },
        {
          type: "text",
          content: "Research confirmed that simplifying checkout could deliver an 18% lift in conversion.",
        },
        {
          type: "image",
          src: "/images/checkout-abandonment.png",
          alt: "Reasons for abandonments during checkout — simplifying checkout could lead to an 18% lift in conversion",
        },
        {
          type: "image",
          src: "/images/checkout-surveys.png",
          alt: "Web and App survey responses highlighting customer frustration with the checkout process",
        },
        {
          type: "heading",
          content: "Approach",
        },
        {
          type: "text",
          content: "My team leveraged a data-driven approach to diagnose critical failure points in the checkout process. Our research included analyzing hundreds of customer surveys that indicated high frustration with complexity, a competitive landscape analysis of key rivals and delivery partners, and targeted user research. This comprehensive review established that our platform was significantly under-performing against user expectations for ease of use.",
        },
        {
          type: "text",
          content: "We led cross-functional workshops with product and business stakeholders to align on the \"why\" (reduce friction, boost conversion) and the \"how\" (prioritize clarity, minimize effort). Key principles emerged: Reduce cognitive load, streamline content hierarchy, enable faster task completion.",
        },
        {
          type: "image",
          src: "/images/checkout-approach.png",
          alt: "Cross-functional workshop outputs and design principles",
        },
        {
          type: "heading",
          content: "Solution",
        },
        {
          type: "text",
          content: "The team designed a one-click checkout that consolidated all essential actions into a single, streamlined view—eliminating unnecessary pages, reducing scrolling, and creating a truly mobile-first flow. We achieved this by being intentional about what information and decisions users actually needed to see.",
        },
        {
          type: "text",
          content: "For example, instead of forcing every customer to review substitution preferences for each item, we analyzed catalog-wide out-of-stock patterns and surfaced this question only when an item had low inventory or high purchase velocity. This reduced cognitive load without sacrificing accuracy or customer control.",
        },
        {
          type: "text",
          content: "We also uncovered a major source of friction: returning customers with saved payment methods were repeatedly asked to enter their CVV due to outdated fraud-prevention rules. By modernizing those requirements—maintaining security without unnecessary prompts—we removed yet another step and eliminated a persistent pain point.",
        },
        {
          type: "image",
          src: "/images/checkout-solution.png",
          alt: "The redesigned one-click checkout experience",
        },
      ]}
    />
  );
}
