export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-inner">
        <div>
          <p className="kicker">Let’s talk</p>
          <h2>Have a good problem to solve?</h2>
          <p>
            I’m interested in engineering roles and thoughtful collaborations.
            Send a note and tell me what you’re building.
          </p>
        </div>
        <div className="contact-actions">
          <a className="button button-primary" href="mailto:alendor6@gmail.com">
            alendor6@gmail.com
          </a>
          <a className="button button-secondary" href="tel:+19176736218">
            917-673-6218
          </a>
          <a
            className="button button-secondary"
            href="https://github.com/Alendor22"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub profile
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} Alendor · Built with care.</span>
        <span>
          <a
            href="https://github.com/Alendor22"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>{" "}
          · <a href="mailto:alendor6@gmail.com">Email</a>
        </span>
      </div>
    </footer>
  );
}
