function isSafeUrl(url) {
  return (
    typeof url === "string" &&
    (url.startsWith("http://") ||
      url.startsWith("https://") ||
      url.startsWith("mailto:"))
  );
}

function Navbar({ company, onNavigateHome, theme, onToggleTheme }) {
  const companyName = company?.name || "Soup";
  const githubLink = company?.links?.find(
    (l) => l.kind === "github" && isSafeUrl(l.url)
  );

  return (
    <header className="navbar-wrap">
      <nav className="navbar" aria-label="Primary navigation">
        <a
          href="#/"
          className="logo"
          onClick={(e) => {
            if (onNavigateHome) {
              e.preventDefault();
              onNavigateHome();
            }
          }}
        >
          {companyName.toLowerCase()}
          <span>.</span>
        </a>

        <div className="nav-links">
          <a
            href="#/"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome("projects");
              }
            }}
          >
            Projects
          </a>
          <a
            href="#/"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome("about");
              }
            }}
          >
            About
          </a>
          {githubLink && (
            <a
              href={githubLink.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {githubLink.label || "GitHub"}
            </a>
          )}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? "☀ Light" : "☾ Dark"}
          </button>

          <a
            href="#/"
            className="nav-cta"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome("projects");
              }
            }}
          >
            Explore tools <span>↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;