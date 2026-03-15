import CaseStudyLayout from "@/components/portfolio/CaseStudyLayout";

export default function TegHemostasis() {
  return (
    <CaseStudyLayout
      title="TEG Hemostasis Analyzer"
      subtitle="Designing real-time diagnostic interfaces for a medical device that measures blood clotting strength, speed, and stability in high-pressure clinical environments."
      heroImage="/images/teg-hero.png"
      role="Lead UI Designer"
      platform="Desktop Medical Software"
      sections={[
        {
          type: "text",
          content:
            "Haemonetics partnered with Pathfinder Development to design software interfaces for the TEG Hemostasis Analyzer, a medical device that measures blood clotting strength, speed, and stability through whole blood assays. The system provides critical diagnostic data used by physicians and surgeons during patient care and surgical procedures.",
        },
        {
          type: "text",
          content:
            "As Lead UI Designer, I designed interfaces that translated complex clinical data into clear, real-time visualizations that could be interpreted quickly in high-pressure medical environments. This included both a detailed single-patient view and a multi-patient dashboard for scenarios where multiple analyzers were connected to a shared workstation. Clinicians could move seamlessly between an overview of all active tests and a detailed visualization of an individual patient's clotting profile.",
        },
        {
          type: "text",
          content:
            "My work was informed by multiple rounds of ethnographic research conducted in hospital settings, where I observed real-world workflows and interviewed doctors, nurses, and lab technicians. I translated those insights into wireframes, low-fidelity concepts, and high-fidelity UI designs, iterating through repeated review cycles with clinical stakeholders.",
        },
        {
          type: "text",
          content:
            "A core challenge was making complex diagnostic information immediately understandable under time-sensitive conditions. I used visual hierarchy, color, typography, and data visualization patterns to help clinicians quickly identify trends, anomalies, and out-of-range values—improving readability and supporting faster, more confident decision-making.",
        },
        {
          type: "heading",
          content: "Sample User Interface Screens",
        },
        {
          type: "image-grid",
          className: "grid-cols-2 md:grid-cols-3",
          images: [
            {
              src: "/images/teg-detail-view.jpg",
              alt: "Detail view showing a patient's cardiovascular protocol with real-time clotting data, sample thumbnails, and warning indicators for temperature errors",
            },
            {
              src: "/images/teg-thumbnail-view.jpg",
              alt: "Multi-channel thumbnail view displaying multiple patient samples simultaneously with clotting parameters, status indicators, and error alerts",
            },
            {
              src: "/images/teg-protocol-view.jpg",
              alt: "Protocol management view with active patient list, running samples, and a real-time clotting graph for the selected intra-operative sample",
            },
            {
              src: "/images/teg-error-handling.jpg",
              alt: "Error handling interface showing a temperature error warning with a 'Redo Sample' action, alongside the protocol timeline and clotting visualization",
            },
            {
              src: "/images/teg-fullscreen-graph.jpg",
              alt: "Full-screen clotting graph with real-time TEG curve, color-coded parameter ranges, and detailed measurement values for a single patient sample",
            },
          ],
        },
      ]}
    />
  );
}
