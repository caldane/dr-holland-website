import Link from "next/link";
import styles from "./CtaBanner.module.css";

export default function CtaBanner() {
  return (
    <section className={styles.banner}>
      <div className="container">
        <h2>Have Questions About Your Pet&apos;s Health?</h2>
        <p>
          Feel free to call our office at any time for more information, or
          request an appointment through our contact form.
        </p>
        <Link href="/contact" className={`btn ${styles.btn}`}>
          Contact Us Today
        </Link>
      </div>
    </section>
  );
}
