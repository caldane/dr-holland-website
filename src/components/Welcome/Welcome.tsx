import Link from "next/link";
import styles from "./Welcome.module.css";

export default function Welcome() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.twoCol}>
          <div>
            <span className={styles.label}>Welcome to HVRH</span>
            <h2>Treating Your Pet with Respect, Love&nbsp;&amp;&nbsp;Care</h2>
            <p className={styles.text}>
              The veterinarians and staff at HVRH understand the concern and
              sadness you feel as you deal with your pet&apos;s illness. We
              will treat your pet with respect, love, and care.
            </p>
            <p className={styles.text}>
              As an internal medicine referral practice, we work closely with
              your primary care veterinarian to provide specialized diagnostic
              and treatment services, avoiding unnecessary repeated tests and
              ensuring coordinated care for your pet.
            </p>
            <div className={styles.cta}>
              <Link href="/team" className="btn btn-primary">
                Meet Dr. Holland
              </Link>
            </div>
          </div>
          <div className={styles.visual} aria-hidden="true">
            🐾
          </div>
        </div>
      </div>
    </section>
  );
}
