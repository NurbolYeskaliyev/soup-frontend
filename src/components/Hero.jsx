function Hero({ company, projectsCount, onExplore }) {
  const companyName = company?.name || "Soup";
  const aboutParagraphs = (company?.about || "")
    .split(/\n\n+/)
    .filter(Boolean);

  return (
    <section className="hero" id="about">
      <div className="hero-content">
        <div className="hero-pill">
          <span className="hero-pill-dot"></span>
          <span>{companyName} · Open-Source AI Ecosystem</span>
        </div>

        <h1>{company?.tagline || "Open-source tools for AI models."}</h1>

        {aboutParagraphs[0] && (
          <p className="hero-description">{aboutParagraphs[0]}</p>
        )}

        <div className="hero-actions">
          <a
            href="#projects"
            className="hero-button"
            onClick={(e) => {
              if (onExplore) {
                e.preventDefault();
                onExplore();
              }
            }}
          >
            Explore {projectsCount} projects <span>↗</span>
          </a>

          {company?.contact?.email && (
            <a
              href={`mailto:${company.contact.email}`}
              className="hero-secondary-btn"
            >
              {company.contact.email}
            </a>
          )}
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="hero-orbit orbit-one"></div>
        <div className="hero-orbit orbit-two"></div>

        <div className="hero-center">
          <span>{companyName.toUpperCase()}</span>
          <span className="hero-star">✳</span>
        </div>

        <div className="hero-tag tag-one">
          <span className="tag-dot"></span>
          Teach
        </div>

        <div className="hero-tag tag-two">
          <span className="tag-dot pink-dot"></span>
          Protect
        </div>

        <div className="hero-tag tag-three">
          <span className="tag-dot"></span>
          Run locally
        </div>
      </div>
    </section>
  );
}

export default Hero;