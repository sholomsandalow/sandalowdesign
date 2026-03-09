import CaseStudyLayout from "@/components/portfolio/CaseStudyLayout";

export default function CatalogEnrichment() {
  return (
    <CaseStudyLayout
      title="Catalog Enrichment Platform"
      subtitle="Empowering Walgreens vendors to deliver rich, detailed product descriptions effortlessly, enhancing the overall customer experience and driving business growth."
      heroImage="/images/catalog-hero.png"
      role="UX Design Manager"
      platform="Web"
      impact="90% reduction in time-to-market (from 6 months to 6 weeks)"
      sections={[
        {
          type: "heading",
          content: "Problem",
        },
        {
          type: "text",
          content: "The process for vendors to set up products on Walgreens.com and the app was a significant bottleneck. Hundreds of vendors faced a time-consuming, error-prone, and highly manual onboarding process. Getting items onto the digital catalog required numerous steps across disconnected channels: manual submission and approval of images, product descriptions, and metadata; shipping and review of physical samples; managing revisions and approvals via email, spreadsheets, and multiple legacy systems.",
        },
        {
          type: "text",
          content: "This inefficiency resulted in a slow speed-to-market, dramatically extending the time required to get new products available for purchase.",
        },
        {
          type: "heading",
          content: "Solution",
        },
        {
          type: "text",
          content: "We designed and built a new in-house, web-based product catalog management platform specifically for our vendors. This solution focused on speed, efficiency, and collaboration:",
        },
        {
          type: "text",
          content: "Accelerated Submission: The platform streamlines the submission and approval of product images and essential metadata. Automation: We automated repetitive and manual tasks, replacing legacy system reliance with a modern workflow. Collaboration: The tool enables quick, direct collaboration between vendors and internal Walgreens item setup specialists, replacing cumbersome email chains.",
        },
        {
          type: "stats",
          items: [
            { value: "90%", label: "Reduction in time-to-market" },
            { value: "6 weeks", label: "Down from 6 months" },
            { value: "100+", label: "Vendors onboarded" },
          ],
        },
        {
          type: "heading",
          content: "The Design Process",
        },
        {
          type: "text",
          content: "My team conducted extensive user research with internal stakeholders and multiple vendor representatives from prominent brands like Unilever and Procter & Gamble. This thorough investigation identified existing process challenges, and we meticulously outlined pain points and potential efficiency gains through detailed task flows.",
        },
        {
          type: "text",
          content: "We developed rapid prototypes for user testing and iterated continuously, incorporating feedback from our internal business and technical stakeholders, as well as key vendor representatives. Upon completion of the design process, we delivered multiple sets of wireframes with detailed instructional annotations.",
        },
        {
          type: "heading",
          content: "Outcomes",
        },
        {
          type: "text",
          content: "The implementation of the new platform delivered significant, measurable results. Resource efficiency improved as automation of repetitive tasks drastically decreased the internal resources and effort required by Walgreens specialists.",
        },
        {
          type: "text",
          content: "By facilitating the submission of rich, high-quality product metadata, we significantly improved the findability and discoverability of items in our catalog, directly enhancing the overall customer shopping experience. The launch and adoption of CEP have fundamentally improved the efficiency and accuracy of product management.",
        },
        {
          type: "heading",
          content: "Sample Screen Designs",
        },
        {
          type: "carousel",
          className: "md:max-w-[85%] mx-auto",
          images: [
            { src: "/images/catalog-dashboard.png", alt: "Dashboard — action items, recent activity, and quick links at a glance" },
            { src: "/images/catalog-catalog.png", alt: "Catalog view — search, filter, and manage product listings" },
            { src: "/images/catalog-revisions.png", alt: "Revision Requests — track and resolve item correction requests" },
            { src: "/images/catalog-itemdetail.png", alt: "Item Detail — edit product metadata, images, and submission status" },
            { src: "/images/catalog-shipsamples.png", alt: "Ship Samples — manage physical sample shipments and tracking" },
            { src: "/images/catalog-screens1.png", alt: "Additional platform screen designs" },
          ],
        },
        {
          type: "heading",
          content: "Sample Design Documents",
        },
        {
          type: "carousel",
          className: "md:max-w-[85%] mx-auto",
          images: [
            { src: "/images/catalog-wireframe1.png", alt: "Wireframe — blank item import template download flow with product type selection" },
            { src: "/images/catalog-wireframe2.png", alt: "Wireframe — item setup form with product type selection and field validation" },
            { src: "/images/catalog-wireframe3.png", alt: "Wireframe — bulk product type assignment modal with search and confirmation states" },
          ],
        },
      ]}
    />
  );
}
