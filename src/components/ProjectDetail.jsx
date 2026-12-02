import { useState } from "react";

const STATUS_LABELS = {
  released: "Ready today",
  beta: "Beta",
  in_development: "In development",
  archived: "Archived",
};

function ProjectDetail({ project, allProjects, onBack }) {
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  if (!project) {
    return (
      <section className="detail-page">
        <button type="button" className="back-btn" onClick={onBack}>
          ← Back to all projects
        </button>
        <div className="detail-empty">
          <h2>Project not found</h2>
          <p>We couldn't find a project with that ID.</p>
        </div>
      </section>
    );
  }

  const statusText = STATUS_LABELS[project.status] || project.status || "";
  const statusClass =
    project.status in STATUS_LABELS
      ? `status status-${project.status}`
      : "status status-custom";

  const parentProject = project.parent
    ? allProjects.find((p) => p.id === project.parent)
    : null;
  const childProjects = allProjects.filter((p) => p.parent === project.id);

  const descriptionParagraphs = (project.description || "")
    .split(/\n\n+/)
    .filter(Boolean);

  const highlights = Array.isArray(project.highlights)
    ? project.highlights
    : [];
  const features = Array.isArray(project.features) ? project.features : [];
  const links = Array.isArray(project.links) ? project.links : [];
  const tags = Array.isArray(project.tags) ? project.tags : [];

  const handleCopy = () => {
    if (!project.install) return;
    navigator.clipboard?.writeText(project.install).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <article className="detail-page">
      <div className="detail-nav-row">
        <button type="button" className="back-btn" onClick={onBack}>
          ← Back to all projects
        </button>

        {parentProject && (
          <a
            className="parent-link-pill"
            href={`#/projects/${encodeURIComponent(parentProject.id)}`}
          >
            Part of <strong>{parentProject.name}</strong> ↗
          </a>
        )}
      </div>

      {/* Голубая шапка проекта в едином стиле с Hero */}
      <header className="detail-hero-card">
        <div className="detail-hero-text">
          <div className="detail-badges">
            {project.featured && (
              <span className="featured-pill">★ Featured</span>
            )}
            {project.category && (
              <span className="detail-category-pill">{project.category}</span>
            )}
            <span className={statusClass}>{statusText}</span>
            {project.status_note && (
              <span className="detail-status-note">{project.status_note}</span>
            )}
          </div>

          <h1>{project.name}</h1>

          {project.tagline && (
            <p className="detail-tagline">{project.tagline}</p>
          )}

          {project.summary && (
            <p className="detail-summary">{project.summary}</p>
          )}

          {(project.license || project.updated) && (
            <div className="detail-meta-row">
              {project.license && (
                <span>
                  License: <strong>{project.license}</strong>
                </span>
              )}
              {project.updated && (
                <span>
                  Updated: <strong>{project.updated}</strong>
                </span>
              )}
            </div>
          )}
        </div>

        {project.image && !imgFailed && (
          <div className="detail-image-box">
            <img
              src={project.image}
              alt={project.name}
              onError={() => setImgFailed(true)}
            />
          </div>
        )}
      </header>

      {/* Команда установки */}
      {project.install && (
        <section className="detail-section-box install-card">
          <div className="install-top">
            <span className="section-label">QUICK INSTALL</span>
            <button type="button" className="copy-btn" onClick={handleCopy}>
              {copied ? "Copied ✓" : "Copy command"}
            </button>
          </div>
          <pre className="install-pre">
            <code>{project.install}</code>
          </pre>
        </section>
      )}

      {/* Ссылки проекта */}
      {links.length > 0 && (
        <section className="detail-section-box">
          <h2 className="detail-h2">Links & Resources</h2>
          <div className="detail-links-row">
            {links.map((link, idx) => {
              const isSafe =
                typeof link.url === "string" &&
                (link.url.startsWith("http://") ||
                  link.url.startsWith("https://") ||
                  link.url.startsWith("mailto:"));

              if (!isSafe) {
                return (
                  <span key={idx} className="detail-link-disabled">
                    {link.label}
                  </span>
                );
              }

              return (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-link-pill"
                >
                  {link.kind && <span className="link-tag">{link.kind}</span>}
                  <span>{link.label}</span>
                  <span>↗</span>
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Ключевые показатели */}
      {highlights.length > 0 && (
        <section className="detail-section-box">
          <h2 className="detail-h2">By the numbers</h2>
          <div className="highlights-grid">
            {highlights.map((h, idx) => (
              <div key={idx} className="highlight-item">
                <div className="highlight-val">{h.value}</div>
                <div className="highlight-lbl">{h.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Для кого */}
      {project.audience && (
        <section className="detail-section-box audience-highlight">
          <span className="section-label">WHO IT IS FOR</span>
          <p>{project.audience}</p>
        </section>
      )}

      {/* Подробное описание */}
      {descriptionParagraphs.length > 0 && (
        <section className="detail-section-box">
          <h2 className="detail-h2">How it works</h2>
          <div className="detail-prose">
            {descriptionParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {/* Возможности */}
      {features.length > 0 && (
        <section className="detail-section-box">
          <h2 className="detail-h2">Key features</h2>
          <div className="features-grid">
            {features.map((f, idx) => (
              <div key={idx} className="feature-item">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Дочерние проекты */}
      {childProjects.length > 0 && (
        <section className="detail-section-box">
          <h2 className="detail-h2">Built on {project.name}</h2>
          <div className="children-grid">
            {childProjects.map((child) => (
              <a
                key={child.id}
                href={`#/projects/${encodeURIComponent(child.id)}`}
                className="child-project-card"
              >
                <strong>{child.name} ↗</strong>
                {child.tagline && <p>{child.tagline}</p>}
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Теги */}
      {tags.length > 0 && (
        <div className="detail-tags-row">
          {tags.map((tag, idx) => (
            <span key={idx} className="mini-tag">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}

export default ProjectDetail;