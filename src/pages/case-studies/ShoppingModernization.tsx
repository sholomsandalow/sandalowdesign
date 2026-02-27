import CaseStudyLayout from "@/components/portfolio/CaseStudyLayout";

export default function ShoppingModernization() {
  return (
    <CaseStudyLayout
      title="Walgreens Shopping Experience Modernization"
      subtitle="Enhancing critical and underperforming pages to maximize clarity, efficiency, and conversion throughout the shopping flow."
      heroImage="/images/shopping-hero.png"
      role="Product Design Manager"
      team="3 Product Designers, 1 Copywriter"
      platform="iOS, Android, Web"
      impact="Contributed to double-digit digital revenue growth over multiple years"
      sections={[
        {
          type: "heading",
          content: "The Challenge",
        },
        {
          type: "text",
          content: "Critical pages in the shopping flow — particularly Search Results and Product Details — were underperforming. Our customers struggled to find products, compare prices, and add to cart. Mobile, on-the-go customers found the experience especially difficult. This directly suppressed conversion rates, basket sizes, and average order values below industry standards.",
        },
        {
          type: "heading",
          content: "My Role",
        },
        {
          type: "text",
          content: "I led collaborative sessions with business, product, and engineering teams, directing competitive analysis, user surveys, and analytics reviews. I oversaw the design, prototyping, testing, and delivery of production-ready mocks, while also contributing to design system extensions and supporting engineering implementation.",
        },
        {
          type: "heading",
          content: "The Design Process",
        },
        {
          type: "text",
          content: "We conducted a series of brainstorming sessions with stakeholders in Product Management, Merchandising, Marketing, Engineering, Fulfillment, Operations, and SEO using the Google Design Sprint methodology, which prioritizes rapid ideation and speed to market.",
        },
        {
          type: "text",
          content: "In one week, my team and I gathered feedback and ideas from all stakeholders, conducted a rapid but thorough competitive analysis and used a combination of qualitative input from user surveys and quantitative data from Adobe Analytics to identify why those two pages were under-performing, and what could be done to resolve the issues.",
        },
        {
          type: "image",
          src: "/images/shopping-miro.png",
          alt: "Miro board used to facilitate ideation with cross-functional stakeholders and analyze competitor Product Details pages",
        },
        {
          type: "heading",
          content: "Key Insights",
        },
        {
          type: "text",
          content: "We hypothesized that underperformance—especially on mobile—stemmed from excessive scrolling, redundant clutter, and small product images that obscured recognizable packaging. Key actions like Add to Cart and Clip Coupon were non-intuitive or hidden, while sales and promotions lacked visibility. Navigation and filters required too many steps to access, while misaligned pricing made comparison difficult.",
        },
        {
          type: "heading",
          content: "User Testing & Validation",
        },
        {
          type: "text",
          content: "After securing stakeholder buy-in on initial concepts, we developed clickable prototypes for iterative usability testing via D-scout. These sessions validated that the designs significantly improved discovery speed, price comparison, and promotion visibility.",
        },
        {
          type: "image",
          src: "/images/shopping-testing.png",
          alt: "Using Figma, we built multiple rounds of rapid prototypes for user testing",
        },
        {
          type: "heading",
          content: "The Solution",
        },
        {
          type: "text",
          content: "I led the creation of production-ready designs and new design system components in Figma, facilitating engineering handoff to ensure seamless implementation.",
        },
        {
          type: "text",
          content: "The redesigned PLP and PDP optimize mobile-first conversion through faster decision-making. The PLP utilizes a high-density grid, larger imagery, and streamlined filtering for efficient comparison, while the PDP features a tighter hierarchy with promotions and primary actions positioned above the fold. Integrated product recommendations across both pages support increased basket sizes and savings-driven purchasing.",
        },
        {
          type: "heading",
          content: "Results & Impact",
        },
        {
          type: "text",
          content: "Following release, key metrics—including conversion rate, basket size, and repeat purchase rate—showed sustained improvement, contributing to continued double-digit revenue growth over multiple years.",
        },
        {
          type: "image",
          src: "/images/shopping-results.png",
          alt: "Redesigned product listing and product detail pages",
        },
      ]}
    />
  );
}
