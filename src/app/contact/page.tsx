import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Holland's Veterinary Referral Hospital in Oklahoma City. Call 405-842-2275 or fill out our contact form to request an appointment.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We&apos;d love to hear from you</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information */}
            <div>
              <h2 style={{ marginBottom: "0.5rem" }}>Get in Touch</h2>
              <p style={{ color: "var(--color-text-light)", marginBottom: "2rem" }}>
                If you would like to request an appointment or have any
                questions, please fill out the form or contact us directly.
              </p>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="contact-info-icon" aria-hidden="true">📍</div>
                  <div>
                    <h3>Address</h3>
                    <p>
                      9421 North Robinson
                      <br />
                      Oklahoma City, OK 73114
                    </p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon" aria-hidden="true">📞</div>
                  <div>
                    <h3>Phone</h3>
                    <p>
                      <a href="tel:4058422275">405-842-2275</a>
                    </p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon" aria-hidden="true">📠</div>
                  <div>
                    <h3>Fax</h3>
                    <p>405-842-2285</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon" aria-hidden="true">✉</div>
                  <div>
                    <h3>Email</h3>
                    <p>
                      <a href="mailto:hvrhokc@gmail.com">hvrhokc@gmail.com</a>
                    </p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon" aria-hidden="true">🕐</div>
                  <div>
                    <h3>Office Hours</h3>
                    <p>
                      Monday – Friday: 8:00 AM – 5:00 PM
                      <br />
                      <small style={{ opacity: 0.7 }}>
                        Closed 12:30 – 1:30 PM for lunch
                      </small>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form
                style={{
                  background: "var(--color-bg-alt)",
                  borderRadius: "var(--radius-md)",
                  padding: "2rem",
                  border: "1px solid var(--color-border)",
                }}
              >
                <h3 style={{ marginBottom: "1.5rem" }}>
                  Request an Appointment
                </h3>

                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" name="name" required autoComplete="name" />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" required autoComplete="email" />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" required autoComplete="tel" />
                </div>

                <div className="form-group">
                  <label htmlFor="pet-name">Pet&apos;s Name</label>
                  <input type="text" id="pet-name" name="petName" />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Please include any details about your pet's condition and your referring veterinarian."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Map */}
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3244.123456789!2d-97.5198!3d35.5264!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87b21a4a3b7e1f3d%3A0x1234567890abcdef!2s9421%20N%20Robinson%20Ave%2C%20Oklahoma%20City%2C%20OK%2073114!5e0!3m2!1sen!2sus!4v1234567890"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Holland's Veterinary Referral Hospital location map"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
