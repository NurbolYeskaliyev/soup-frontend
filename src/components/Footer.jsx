function isSafeUrl(url) {
  return (
    typeof url === "string" &&
    (url.startsWith("http://") ||
      url.startsWith("https://") ||
      url.startsWith("mailto:"))
  );
}

function Footer({ company }) {
  const companyName = company?.name || "Soup";
  const aboutParagraphs = (company?.about || "")
    .split(/\n\n+/)
    .filter(Boolean);
  const links = Array.isArray(company?.links) ? company.links : [];

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="logo">
            {companyName.toLowerCase()}
            <span>.</span>
          </div>
          {aboutParagraphs.length > 1 && (
            <p className="footer-about">{aboutParagraphs.slice(1).join(" ")}</p>
          )}
          {company?.contact?.email && (
            <a
              href={`mailto:${company.contact.email}`}
              className="footer-email"
            >
              {company.contact.email}
            </a>
          )}
        </div>

        {links.length > 0 && (
          <div className="footer-links">
            <span className="footer-links-title">Community & Code</span>
            <div className="footer-links-grid">
              {links.map((link, idx) =>
                isSafeUrl(link.url) ? (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link-item"
                  >
                    <span>{link.label}</span>
                    <span>↗</span>
                  </a>
                ) : (
                  <span key={idx} className="footer-link-item">
                    {link.label}
                  </span>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}

export default Footer;