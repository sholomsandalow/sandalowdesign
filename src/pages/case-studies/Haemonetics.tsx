import CaseStudyLayout from "@/components/portfolio/CaseStudyLayout";

export default function Haemonetics() {
  return (
    <CaseStudyLayout
      title="Revolutionizing blood supply chain management."
      subtitle="Haemonetics' redesigned software and handheld devices transformed meticulous data entry into a seamless, patient-focused experience, boosting efficiency and satisfaction for both staff and donors."
      heroImage="/images/haemonetics-cover.png"
      role="Senior UI Designer"
      platform="Handheld Medical Devices"
      sections={[
        {
          type: "text",
          content:
            "Haemonetics provides software that hospitals, blood donation centers and blood banks use to manage the blood supply chain.",
        },
        {
          type: "heading",
          content: "Challenge",
        },
        {
          type: "text",
          content:
            "Hospitals and blood donation institutions are mandated by public health regulations to maintain extensive records for every transaction, necessitating meticulous data entry at every step. The existing technology was inadequate for this task, with too few computer workstations and an ill-suited interface from Haemonetics, resulting in phlebotomists focusing more on data entry than on donors. This led to significant frustration among employees and poor patient experiences.",
        },
        {
          type: "image-grid",
          images: [
            {
              src: "/images/haemonetics-old.jpg",
              alt: "The previous blood collection software installed on a makeshift mobile computing workstation. It had to be shared among phlebotomists and wheeled between patients, creating delays and irritable patients.",
            },
            {
              src: "/images/haemonetics-old2.jpg",
              alt: "An additional medical computing station showing the previous blood collection software. Data entry was extensive, errors commonplace, and frustration with the system high.",
            },
          ],
        },
        {
          type: "heading",
          content: "My Role",
        },
        {
          type: "text",
          content:
            "User Research • Ethnographic Research • Rapid Prototyping • Information Architecture • Wireframes • UI Design • Iconography",
        },
        {
          type: "text",
          content:
            "Pathfinder Development was contracted by Haemonetics to design new software for their end-to-end blood donation process, and I spearheaded the project’s comprehensive research and ethnography initiative. Working with a colleague, I conducted extensive fieldwork in blood donation centers, blood banks, and hospitals, interviewing users of the existing technology and observing their workflows firsthand. Through meticulous documentation, I identified key inefficiencies in the current processes. Collaborating closely with product and engineering teams, I then led the design, review, and testing of new interfaces for handheld devices. These new interfaces significantly streamlined operations, reducing steps and making tasks faster, easier, and less frustrating for users.",
        },
        {
          type: "heading",
          content: "Design Process",
        },
        {
          type: "image-grid",
          images: [
            {
              src: "/images/haemonetics-sketches.png",
              alt: "Workflow diagrams and screen flow sketches for the blood collection device software",
            },
            {
              src: "/images/haemonetics-sketches2.png",
              alt: "Early screen design sketches exploring tab, toggle, and rolling navigation patterns for the handheld device",
            },
          ],
        },
        {
          type: "caption",
          content: "Early sketches of workflows and screen designs",
        },
        {
          type: "text",
          content:
            "Our initial designs began as simple hand sketches and were refined through months of iterative reviews with clients and stakeholders. We developed and tested prototypes and invested many hours in mapping user flows on whiteboards. The final design introduced several key improvements over the existing product.",
        },
        {
          type: "heading",
          content: "Solution",
        },
        {
          type: "text",
          content:
            "The redesigned interface for the blood donor intake process at reception was tailored to easily recognize returning donors, reducing duplicate records and minimizing wait times. Phlebotomists were equipped with new handheld devices featuring user-friendly software for at-a-glance data entry, ensuring their focus remained on the patients. Form fields, labels, and buttons were made larger and more tap-friendly, with color-coded alerts for quick communication. Data entry fields were organized into discrete, ordered steps, enhancing efficiency. Additionally, new interfaces streamlined the storage and scanning of blood packs, reducing human error.",
        },
        {
          type: "heading",
          content: "Outcome",
        },
        {
          type: "text",
          content:
            "By allowing the healthcare practitioner to focus more on their patients and less on data-entry, the new hardware and software solutions made the blood donation, collection, and storage processes more efficient and satisfying, directly benefiting both staff and patients.",
        },
        {
          type: "caption",
          content:
            "Testing the new software on the mobile medical device it was installed on for use during blood collection",
        },
        {
          type: "image-text",
          src: "/images/haemonetics-device.jpg",
          alt: "The Redesigned Software on the Handheld Device",
          content:
            "The simple linear flow, large tap targets and iconography made operating the software easy and quick, allowing the phlebotomists to focus their attention on the patient.",
        },
        {
          type: "heading",
          content: "Sample Design Documents",
        },
        {
          type: "image-grid",
          images: [
            {
              src: "/images/haemonetics-wireframe-taskflow.png",
              alt: "Task flow diagram showing login, ID bleed screens, action screens, and finish sequence for the handheld device",
            },
            {
              src: "/images/haemonetics-wireframe7.png",
              alt: "Error screen wireframe for invalid badge number with alert indicator and OK button",
            },
          ],
        },
        {
          type: "image-grid",
          images: [
            {
              src: "/images/haemonetics-wireframe1.png",
              alt: "Battery and signal indicators specification for the handheld device login screen",
            },
            {
              src: "/images/haemonetics-wireframe2.png",
              alt: "Start screen wireframe showing bleed scan, donor info, and sequential task flow",
            },
          ],
        },
        {
          type: "image-grid",
          images: [
            {
              src: "/images/haemonetics-wireframe3.png",
              alt: "Login screen wireframe with badge scan and password entry fields",
            },
            {
              src: "/images/haemonetics-wireframe4.png",
              alt: "Select Arm data entry screen with Right, Left, and Both options",
            },
          ],
        },
        {
          type: "image-grid",
          images: [
            {
              src: "/images/haemonetics-wireframe5.png",
              alt: "Plasma Loss data entry screen with numeric keypad for value input",
            },
            {
              src: "/images/haemonetics-wireframe6.png",
              alt: "Draw Volume data entry screen with scrollable selection list",
            },
          ],
        },
      ]}
    />
  );
}
