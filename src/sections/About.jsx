import "./About.css";

export default function About() {
  return (
    <section
      id="about"
      className="about-snapshot"
      aria-labelledby="about-heading"
    >
      <div className="about-wrapper">
        <picture className="about-portrait">
          <img
            src="/hero-image_straight-forward.webp"
            alt="Fatin Tazwar Kishan"
            loading="lazy"
            decoding="async"
          />
        </picture>

        <div className="about-content">
          <h2 id="about-heading" className="section-label">
            About
          </h2>

          <p className="about-body">
            I’m Fatin Tazwar Kishan, a Computer Science and Engineering student
            at BRAC University. I learn by building, usually starting from
            problems I want to solve, then picking up whatever tools are
            necessary to figure them out. I prefer understanding things well
            enough to build them myself rather than waiting on the idea to take
            shape elsewhere.
          </p>

          <div className="about-actions">
            <a href="/about" className="btn btn-primary">
              Read more
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              View Résumé
            </a>
          </div>
        </div>
      </div>

      <footer className="about-index">
        <span>02 / Things I've built</span>
      </footer>
    </section>
  );
}
