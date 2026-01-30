import "../styles/contact_styles.css";

export default function Contact() {
  return (
    <main>
      <div className="contact-container">
        <h1>Get in Touch</h1>
        <p>We'd love to hear from you! Reach out via email or phone.</p>

        <div className="contact-info">
          <p>
            Email:{" "}
            <a href="mailto:merlinproductionsboulder@gmail.com">
              merlinproductionsboulder@gmail.com
            </a>
          </p>

          <p>
            Phone:{" "}
            <a href="tel:7203206588">(720)-320-6588</a>
          </p>

          <p>
            Instagram:{" "}
            <a
              href="https://www.instagram.com/merlinproductionsboulder/"
              target="_blank"
            >
              @merlinproductionsboulder
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
