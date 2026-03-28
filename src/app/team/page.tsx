import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet Dr. Mollyann Holland, DVM, Diplomate ACVIM, and the dedicated support staff at Holland's Veterinary Referral Hospital.",
};

export default function TeamPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Our Team</h1>
          <p>Dedicated professionals committed to your pet&apos;s health</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="two-col">
            <div>
              <div
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-primary-light), var(--color-accent-light))",
                  borderRadius: "var(--radius-lg)",
                  padding: "3rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: "400px",
                  fontSize: "5rem",
                }}
              >
                👩‍⚕️
              </div>
            </div>
            <div>
              <span className="section-label">Lead Veterinarian</span>
              <h2>Dr. Mollyann Holland, DVM</h2>
              <p
                style={{
                  color: "var(--color-accent)",
                  fontWeight: 600,
                  marginTop: "0.25rem",
                  marginBottom: "1.5rem",
                }}
              >
                Diplomate, American College of Veterinary Internal Medicine
              </p>
              <p style={{ color: "var(--color-text-light)", marginBottom: "1rem" }}>
                Dr. Mollyann Holland received her DVM in 1990 from the University
                of Tennessee College of Veterinary Medicine. She then completed a
                rotating internship in small animal medicine and surgery at Angell
                Animal Medical Center (formerly known as Angell Memorial Animal
                Hospital) in Boston.
              </p>
              <p style={{ color: "var(--color-text-light)", marginBottom: "1rem" }}>
                Following a year in private practice in Alexandria, VA, Dr. Holland
                completed a three-year residency in small animal medicine at the
                University of Missouri. She attained board certification through
                the American College of Veterinary Internal Medicine in 1996, and
                she opened her practice in Oklahoma City in August of the same year.
              </p>
              <p style={{ color: "var(--color-text-light)" }}>
                Dr. Holland enjoys reading, sewing, and spending time with her
                husband and their two children when she is not at work. She is
                one of the Oklahoma delegates on the Board of Managers of the
                Southwest Veterinary Symposium. She is also active in women&apos;s
                ministry at Edmond&apos;s First Baptist Church.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Memberships */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Credentials</span>
            <h2>Professional Memberships</h2>
            <p>
              Dr. Holland is a member of the following professional organizations
            </p>
          </div>

          <div className="membership-logos">
            <span className="membership-badge">OVMA</span>
            <span className="membership-badge">ACVIM</span>
            <span className="membership-badge">SWVS</span>
            <span className="membership-badge">Society for Comparative Endocrinology</span>
            <span className="membership-badge">Veterinary Cancer Society</span>
          </div>
        </div>
      </section>

      {/* Support Staff */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Staff</span>
            <h2>Support Team</h2>
            <p>
              Our experienced support staff is dedicated to your pet&apos;s comfort
            </p>
          </div>

          <div className="card-grid" style={{ maxWidth: "700px", marginInline: "auto" }}>
            <article className="team-card">
              <div className="team-card-photo">🙋‍♀️</div>
              <div className="team-card-body">
                <h3>Renee</h3>
                <p className="team-card-role">Receptionist</p>
                <p>
                  Renee has worked in the veterinary field for ten years. During
                  her career, Renee has worked as a receptionist and veterinary
                  assistant, and she has filled other various roles as needed.
                  Renee is married and has two grown children. She has never been
                  without some type of animal in her life, and she currently has
                  a Border Collie mix and a Boston terrier, as well as three
                  rescue kitties.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
