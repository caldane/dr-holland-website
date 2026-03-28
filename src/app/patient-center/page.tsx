import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Patient Center",
  description:
    "Information for new patients, returning patients, and chemotherapy patients at Holland's Veterinary Referral Hospital.",
};

export default function PatientCenterPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Patient Center</h1>
          <p>Everything you need to know for your pet&apos;s visit</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="patient-type-grid">
            <article className="patient-type-card">
              <div className="card-icon" aria-hidden="true">🐾</div>
              <h3>New Patients</h3>
              <p>
                First time visiting HVRH? Learn what to bring and how to prepare
                for your pet&apos;s initial consultation.
              </p>
              <Link href="/faqs" className="btn btn-primary">
                Learn More
              </Link>
            </article>

            <article className="patient-type-card">
              <div className="card-icon" aria-hidden="true">💊</div>
              <h3>Chemotherapy Patients</h3>
              <p>
                Information about chemotherapy protocols, consultations, and what
                to expect during your pet&apos;s treatment.
              </p>
              <Link href="/faqs" className="btn btn-primary">
                Learn More
              </Link>
            </article>

            <article className="patient-type-card">
              <div className="card-icon" aria-hidden="true">🔄</div>
              <h3>Returning Patients</h3>
              <p>
                Scheduling rechecks, drop-off procedures, and forms for existing
                patients returning for follow-up care.
              </p>
              <Link href="/faqs" className="btn btn-primary">
                Learn More
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Preparation Info */}
      <section className="section section-alt">
        <div className="container">
          <div className="two-col">
            <div>
              <span className="section-label">Before Your Visit</span>
              <h2>How to Prepare</h2>
              <ul style={{ color: "var(--color-text-light)", marginTop: "1rem" }}>
                <li style={{ marginBottom: "1rem", paddingLeft: "1.5rem", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0 }}>✓</span>
                  Have referral paperwork from your primary veterinarian ready.
                  This can be submitted beforehand or brought to your
                  appointment.
                </li>
                <li style={{ marginBottom: "1rem", paddingLeft: "1.5rem", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0 }}>✓</span>
                  For diagnostic appointments, your pet should be fasted from
                  all food and water after 10 PM the night before your
                  appointment.
                </li>
                <li style={{ marginBottom: "1rem", paddingLeft: "1.5rem", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0 }}>✓</span>
                  If your pet is diabetic, please let us know beforehand so we
                  can advise on adjustments to fasting requirements.
                </li>
                <li style={{ marginBottom: "1rem", paddingLeft: "1.5rem", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0 }}>✓</span>
                  Chemotherapy consultations do not require fasting.
                </li>
                <li style={{ paddingLeft: "1.5rem", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0 }}>✓</span>
                  Know all medications your pet is currently taking so we can
                  make appropriate adjustments if necessary.
                </li>
              </ul>
            </div>
            <div>
              <span className="section-label">What to Expect</span>
              <h2>During Your Visit</h2>
              <ul style={{ color: "var(--color-text-light)", marginTop: "1rem" }}>
                <li style={{ marginBottom: "1rem", paddingLeft: "1.5rem", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0 }}>→</span>
                  Diagnostic consultations last approximately 20–30 minutes.
                </li>
                <li style={{ marginBottom: "1rem", paddingLeft: "1.5rem", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0 }}>→</span>
                  Chemotherapy consultations last approximately one hour.
                </li>
                <li style={{ marginBottom: "1rem", paddingLeft: "1.5rem", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0 }}>→</span>
                  All diagnostic appointments are scheduled in the morning to
                  allow time for diagnostics and testing.
                </li>
                <li style={{ marginBottom: "1rem", paddingLeft: "1.5rem", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0 }}>→</span>
                  If you wish to proceed with diagnostics or chemotherapy, we
                  will ask you to leave your pet with us for part of the day.
                </li>
                <li style={{ paddingLeft: "1.5rem", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0 }}>→</span>
                  We will call you as soon as we are done, and you can pick up
                  your pet at your convenience before 5 PM.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container">
          <h2>Ready to Schedule?</h2>
          <p>
            Contact us to schedule your pet&apos;s appointment. Remember, a
            referral from your primary veterinarian is required.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
