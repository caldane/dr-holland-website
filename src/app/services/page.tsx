import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Holland's Veterinary Referral Hospital offers an extensive array of diagnostic services including ultrasound, CT, endoscopy, chemotherapy, and more.",
};

const services = [
  {
    icon: "🫀",
    title: "Cardiac & Abdominal Ultrasound",
    description:
      "Comprehensive ultrasound examinations of the heart and abdominal organs allow us to visualize internal structures in real-time, aiding in the diagnosis of heart disease, organ abnormalities, masses, and fluid accumulation.",
  },
  {
    icon: "💓",
    title: "ECG (Electrocardiogram)",
    description:
      "Electrocardiography records the electrical activity of your pet's heart, helping us detect arrhythmias, heart enlargement, and other cardiac conditions that may require treatment.",
  },
  {
    icon: "🩺",
    title: "Doppler Blood Pressure Monitoring",
    description:
      "Non-invasive blood pressure measurement using Doppler technology allows us to screen for and monitor hypertension, which can be secondary to kidney disease, thyroid disorders, and other conditions.",
  },
  {
    icon: "🔬",
    title: "Endoscopic Procedures",
    description:
      "We perform gastroscopy, colonoscopy, rhinoscopy, and bronchoscopy — minimally invasive procedures that allow us to visually examine internal organs and take biopsies without the need for surgery.",
  },
  {
    icon: "🧬",
    title: "Endocrine System Testing",
    description:
      "Specialized testing and long-term monitoring for diseases of the endocrine system, including thyroid disorders, diabetes mellitus, Cushing's disease (hyperadrenocorticism), Addison's disease (hypoadrenocorticism), and more.",
  },
  {
    icon: "🖥️",
    title: "CT Examinations",
    description:
      "Computed tomography provides detailed cross-sectional images of your pet's body, enabling precise diagnosis of conditions involving the chest, abdomen, head, and musculoskeletal system.",
  },
  {
    icon: "📷",
    title: "Digital X-Ray",
    description:
      "High-quality digital radiography offers immediate, detailed images with reduced radiation exposure, allowing us to quickly evaluate bones, organs, and other internal structures.",
  },
  {
    icon: "💊",
    title: "Chemotherapy",
    description:
      "Our oncology services include comprehensive chemotherapy protocols tailored to your pet's specific type of cancer, delivered with compassion and with the goal of maintaining quality of life.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>
            An extensive array of diagnostic and treatment services for your pet
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card-grid">
            {services.map((service) => (
              <article className="card" key={service.title}>
                <div className="card-icon" aria-hidden="true">
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <h2>Need a Specialist for Your Pet?</h2>
          <p>
            Ask your primary care veterinarian for a referral, then contact us to
            schedule an appointment.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
