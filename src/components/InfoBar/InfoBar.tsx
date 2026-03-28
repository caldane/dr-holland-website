import styles from "./InfoBar.module.css";

export default function InfoBar() {
  return (
    <section className={styles.wrapper} aria-label="Quick information">
      <div className="container">
        <div className={styles.bar}>
          <div className={styles.item}>
            <div className={styles.icon} aria-hidden="true">🕐</div>
            <h3>Office Hours</h3>
            <p>Mon–Fri: 8:00 AM – 5:00 PM</p>
          </div>
          <div className={styles.item}>
            <div className={styles.icon} aria-hidden="true">📞</div>
            <h3>Call Us</h3>
            <p><a href="tel:4058422275">405-842-2275</a></p>
          </div>
          <div className={styles.item}>
            <div className={styles.icon} aria-hidden="true">📍</div>
            <h3>Location</h3>
            <p>9421 N. Robinson, OKC</p>
          </div>
          <div className={styles.item}>
            <div className={styles.icon} aria-hidden="true">📋</div>
            <h3>Referral Only</h3>
            <p>Ask your vet for a referral</p>
          </div>
        </div>
      </div>
    </section>
  );
}
