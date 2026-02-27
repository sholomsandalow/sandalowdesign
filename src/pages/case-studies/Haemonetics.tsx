import CaseStudyLayout from "@/components/portfolio/CaseStudyLayout";

export default function Haemonetics() {
  return (
    <CaseStudyLayout
      title="Haemonetics — Blood Donation Software"
      subtitle="Revolutionizing blood supply chain management. Transforming meticulous data entry into a seamless, patient-focused experience, boosting efficiency and satisfaction for both staff and donors."
      heroImage="/images/haemonetics-hero.png"
      role="Senior UI Designer"
      platform="Handheld Medical Devices"
      sections={[
        {
          type: "heading",
          content: "Challenge",
        },
        {
          type: "text",
          content: "Hospitals and blood donation institutions are mandated by public health regulations to maintain extensive records for every transaction, necessitating meticulous data entry at every step. The existing technology was inadequate for this task, with too few computer workstations and an ill-suited interface from Haemonetics, resulting in phlebotomists focusing more on data entry than on donors. This led to significant frustration among employees and poor patient experiences.",
        },
        {
          type: "image",
          src: "/images/haemonetics-old.jpg",
          alt: "The previous blood collection software installed on a makeshift mobile computing workstation, shared among phlebotomists and wheeled between patients",
        },
        {
          type: "heading",
          content: "My Role",
        },
        {
          type: "text",
          content: "User Research • Ethnographic Research • Rapid Prototyping • Information Architecture • Wireframes • UI Design • Iconography",
        },
        {
          type: "text",
          content: "At Pathfinder, I spearheaded a comprehensive research and ethnography initiative with a colleague. We conducted extensive fieldwork in blood donation centers, blood banks, and hospitals, interviewing users of the existing technology and observing their workflows. Through meticulous documentation, I identified key inefficiencies in the current processes.",
        },
        {
          type: "text",
          content: "Collaborating closely with product and engineering teams, I led the design, review, and testing of new interfaces for handheld devices. These new interfaces significantly streamlined operations, reducing steps and making tasks faster, easier, and less frustrating for users.",
        },
        {
          type: "heading",
          content: "Design Process",
        },
        {
          type: "text",
          content: "Our initial designs began as simple hand sketches and were refined through months of iterative reviews with clients and stakeholders. We developed and tested prototypes and invested many hours in mapping user flows on whiteboards.",
        },
        {
          type: "heading",
          content: "Solution",
        },
        {
          type: "text",
          content: "The redesigned interface for the blood donor intake process at reception was tailored to easily recognize returning donors, reducing duplicate records and minimizing wait times. Phlebotomists were equipped with new handheld devices featuring user-friendly software for at-a-glance data entry, ensuring their focus remained on the patients.",
        },
        {
          type: "text",
          content: "Form fields, labels, and buttons were made larger and more tap-friendly, with color-coded alerts for quick communication. Data entry fields were organized into discrete, ordered steps, enhancing efficiency. Additionally, new interfaces streamlined the storage and scanning of blood packs, reducing human error.",
        },
        {
          type: "heading",
          content: "Outcome",
        },
        {
          type: "text",
          content: "By allowing the healthcare practitioner to focus more on their patients and less on data-entry, the new hardware and software solutions made the blood donation, collection, and storage processes more efficient and satisfying, directly benefiting both staff and patients. The simple linear flow, large tap targets and iconography made operating the software easy and quick, allowing the phlebotomists to focus their attention on the patient.",
        },
      ]}
    />
  );
}
