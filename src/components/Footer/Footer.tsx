import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="site-logo-text" style={{ color: "white" }}>
              Holland&apos;s Veterinary
              <small>Referral Hospital</small>
            </div>
            <p>
              A small animal internal medicine referral-only veterinary hospital
              in Oklahoma City, serving the state and surrounding region since
              1996.
            </p>
          </div>

          <nav aria-label="Footer navigation - Pet Owners">
            <h3 className="footer-heading">Pet Owners</h3>
            <ul>
              <li><Link href="/patient-center">Patient Center</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </nav>

          <nav aria-label="Footer navigation - About">
            <h3 className="footer-heading">About</h3>
            <ul>
              <li><Link href="/team">Our Team</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
            </ul>
          </nav>

          <div>
            <h3 className="footer-heading">Contact</h3>
            <div className="footer-contact-item">
              <span className="footer-contact-icon" aria-hidden="true">📍</span>
              <span>9421 North Robinson<br />Oklahoma City, OK 73114</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon" aria-hidden="true">📞</span>
              <span>
                Phone: <a href="tel:4058422275">405-842-2275</a>
              </span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon" aria-hidden="true">📠</span>
              <span>
                Fax: <a href="tel:4058422285">405-842-2285</a>
              </span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon" aria-hidden="true">✉</span>
              <span>
                <a href="mailto:hvrhokc@gmail.com">hvrhokc@gmail.com</a>
              </span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon" aria-hidden="true">🕐</span>
              <span>Mon–Fri: 8:00 AM – 5:00 PM</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Holland&apos;s Veterinary Referral Hospital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
