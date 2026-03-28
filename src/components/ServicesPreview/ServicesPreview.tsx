import Link from "next/link";
import styles from "./ServicesPreview.module.css";

export default function ServicesPreview() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.label}>What We Offer</span>
          <h2>Our Diagnostic Services</h2>
          <p>
            We offer an extensive array of diagnostic and treatment services to
            help your pet.
          </p>
        </div>

        <div className={styles.grid}>
          <article className={styles.card}>
            <div className={styles.cardIcon} aria-hidden="true">🫀</div>
            <h3>Ultrasound</h3>
            <p>Cardiac and abdominal ultrasound examinations for comprehensive internal imaging.</p>
          </article>
          <article className={styles.card}>
            <div className={styles.cardIcon} aria-hidden="true">💓</div>
            <h3>ECG &amp; Blood Pressure</h3>
            <p>Electrocardiogram and Doppler blood pressure monitoring for cardiovascular assessment.</p>
          </article>
          <article className={styles.card}>
            <div className={styles.cardIcon} aria-hidden="true">🔬</div>
            <h3>Endoscopy</h3>
            <p>Gastroscopy, colonoscopy, rhinoscopy, and bronchoscopy for minimally invasive diagnostics.</p>
          </article>
          <article className={styles.card}>
            <div className={styles.cardIcon} aria-hidden="true">🧬</div>
            <h3>Endocrine Testing</h3>
            <p>Testing and monitoring for thyroid disorders, diabetes, Cushing&apos;s disease, Addison&apos;s disease, and more.</p>
          </article>
          <article className={styles.card}>
            <div className={styles.cardIcon} aria-hidden="true">🖥️</div>
            <h3>CT Scans</h3>
            <p>Advanced CT examinations for detailed cross-sectional imaging and diagnosis.</p>
          </article>
          <article className={styles.card}>
            <div className={styles.cardIcon} aria-hidden="true">💊</div>
            <h3>Chemotherapy</h3>
            <p>Comprehensive chemotherapy protocols with compassionate oncology care for your pet.</p>
          </article>
        </div>

        <div className={styles.viewAll}>
          <Link href="/services" className="btn btn-secondary">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
