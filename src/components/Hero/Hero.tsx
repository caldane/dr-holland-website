import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div>
          <h1>Compassionate Internal Medicine for Your&nbsp;Pet</h1>
          <p>
            Holland&apos;s Veterinary Referral Hospital is a small animal
            internal medicine referral-only hospital in Oklahoma City that has
            been serving the state and surrounding region since 1996.
          </p>
          <div className={styles.actions}>
            <Link href="/contact" className="btn btn-accent">
              Request Appointment
            </Link>
            <Link href="/services" className={`btn btn-secondary ${styles.outlineBtn}`}>
              Our Services
            </Link>
          </div>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <div className={styles.card}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>29+</span>
              <span className={styles.statLabel}>Years of Service</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>ACVIM</span>
              <span className={styles.statLabel}>Board Certified</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>8+</span>
              <span className={styles.statLabel}>Diagnostic Services</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
