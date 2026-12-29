import CaseStudyLayout from "@/components/portfolio/CaseStudyLayout";
import shoppingWalkthroughVideo from "@/assets/shopping-walkthrough.mp4.asset.json";

export default function ShoppingModernization() {
  return (
    <CaseStudyLayout
      title="Walgreens Shopping Experience Modernization"
      subtitle="Led a redesign of the digital shopping experience, so customers could find, compare, and buy faster–driving double-digit YoY revenue growth and earning Walgreens a 2026 Baymard Institute UX Award for Top 1% UX performance."
      heroImage="/images/shopping-hero.png"
      role="Product Design Manager"
      team="3 Product Designers, 1 Copywriter"
      platform="iOS, Android, Web"
      impact="Contributed to double-digit digital revenue growth over multiple years, and earned Walgreens a 2026 Baymard Institute UX Award for Top 1% UX performance."
      sections={[
        {
          type: "heading",
          content: "The Challenge",
        },
        {
          type: "text",
          content:
            "Critical pages in the shopping flow — particularly Search Results and Product Details — were underperforming. Our customers struggled to find products, compare prices, and add to cart. Mobile, on-the-go customers found the experience especially difficult. This directly suppressed conversion rates, basket sizes, and average order values below industry standards, and reflected poorly on our brand.",
        },
        {
          type: "image",
          src: "/images/shopping-challenge.png",
          alt: "Shopping experience challenge overview",
        },
        {
          type: "heading",
          content: "Goals and Success Metrics",
        },
        {
          type: "text",
          content:
            "Our mission was to improve the daily lives of our customers through a more intuitive interface. Key objectives included improved product search and comparison across app and web platforms, enhanced pricing clarity and mobile usability to simplify the shopping journey, and boosted conversion rates, basket size, and repeat purchases.",
        },
        {
          type: "heading",
          content: "My Role",
        },
        {
          type: "text",
          content:
            "I led collaborative sessions with business, product, and engineering teams, directing competitive analysis, user surveys, and analytics reviews. I oversaw the design, prototyping, testing, and delivery of production-ready mocks, while also contributing to design system extensions and supporting engineering implementation.",
        },
        {
          type: "heading",
          content: "The Design Process",
        },
        {
          type: "text",
          content:
            "We conducted a series of brainstorming sessions with stakeholders in Product Management, Merchandising, Marketing, Engineering, Fulfillment, Operations, and SEO using the Google Design Sprint methodology, which prioritizes rapid ideation and speed to market.",
        },
        {
          type: "text",
          content:
            "In one week, my team and I gathered feedback and ideas from all stakeholders, conducted a rapid but thorough competitive analysis and used a combination of qualitative input from user surveys and quantitative data from Adobe Analytics to identify why those two pages were under-performing, and what could be done to resolve the issues.",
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
          content:
            "We hypothesized that underperformance—especially on mobile—stemmed from excessive scrolling, redundant clutter, and small product images that obscured recognizable packaging. Key actions like Add to Cart and Clip Coupon were non-intuitive or hidden, while sales and promotions lacked visibility. Navigation and filters required too many steps to access, while misaligned pricing made comparison difficult, causing us to miss opportunities to surface relevant recommendations.",
        },
        {
          type: "heading",
          content: "User Testing & Validation",
        },
        {
          type: "text",
          content:
            "After securing stakeholder buy-in on initial concepts, we developed clickable prototypes for iterative usability testing via D-scout. These sessions validated that the designs significantly improved discovery speed, price comparison, and promotion visibility.",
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
          content:
            "I led the creation of production-ready designs and new design system components in Figma, facilitating engineering handoff to ensure seamless implementation.",
        },
        {
          type: "text",
          content:
            "The redesigned PLP and PDP optimize mobile-first conversion through faster decision-making. The PLP utilizes a high-density grid, larger imagery, and streamlined filtering for efficient comparison, while the PDP features a tighter hierarchy with promotions and primary actions positioned above the fold. Integrated product recommendations across both pages support increased basket sizes and savings-driven purchasing.",
        },
        {
          type: "heading",
          content: "Results & Impact",
        },
        {
          type: "text",
          content:
            "Following release, key metrics—including conversion rate, basket size, and repeat purchase rate—showed sustained improvement, contributing to continued double-digit revenue growth over multiple years. This work earned Walgreens a <strong>2026 Baymard Institute UX Award for Top 1% UX performance</strong>.",
        },
        {
          type: "video",
          src: shoppingWalkthroughVideo.url,
          alt: "Adding an item to cart from the app's redesigned homepage",
          className: "w-1/2 md:w-1/4 mx-auto",
        },
        {
          type: "image",
          src: "/images/PLP_Evolution.png",
          alt: "Product listing page evolution: from a cluttered single-item view to a high-density grid with large images, prices, and add-to-cart buttons visible per screen",
        },
        {
          type: "image",
          src: "/images/FF_Overlay_Evolution.png",
          alt: "Fulfillment method selection evolution: from a cluttered, fragmented layout to a simplified, streamlined interface enabling faster selection and add to cart",
        },
        {
          type: "image",
          src: "/images/shopping-solution1.png",
          alt: "Redesigned product details page",
        },
        {
          type: "image",
          src: "/images/shopping-solution2.png",
          alt: "Redesigned product listing page",
        },
        {
          type: "image",
          src: "/images/shopping-solution3.png",
          alt: "Redesigned shopping experience across platforms",
        },
        {
          type: "heading",
          content: "Sample Design Documents",
        },
        {
          type: "text",
          content:
            "To guarantee a smooth, accurate build, we provided the engineering team with detailed design specifications, annotations, and reusable component libraries.",
        },
        {
          type: "image",
          src: "/images/shopping-specs1.png",
          alt: "Key Chung, a designer on my team, created these mockups showing the user flow for a cart-addition on the app",
        },
        {
          type: "image",
          src: "/images/shopping-specs2.png",
          alt: "Key Chung, a designer on my team, created this mockup showing the user flow for a cart-addition on the app",
        },
        {
          type: "image",
          src: "/images/shopping-specs3.png",
          alt: "Design specification document",
        },
        {
          type: "image",
          src: "/images/shopping-specs4.png",
          alt: "Design specification document",
        },
        {
          type: "image",
          src: "/images/shopping-specs5.png",
          alt: "Design specification document",
        },
      ]}
    />
  );
}
