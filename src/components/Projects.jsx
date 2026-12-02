import { useState, useMemo } from "react";

const STATUS_LABELS = {
  released: "Ready today",
  beta: "Beta",
  in_development: "In development",
  archived: "Archived",
};

function Projects({ projects }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTag, setSelectedTag] = useState("all");
  const [brokenImages, setBrokenImages] = useState({});

  const { statuses, categories, tags } = useMemo(() => {
    const statusSet = new Set();
    const catSet = new Set();
    const tagSet = new Set();

    projects.forEach((p) => {
      if (p.status) statusSet.add(p.status);
      if (p.category) catSet.add(p.category);
      if (Array.isArray(p.tags)) {
        p.tags.forEach((t) => {
          if (t && t.trim()) tagSet.add(t.trim());
        });
      }
    });

    return {
      statuses: Array.from(statusSet),
      categories: Array.from(catSet),
      tags: Array.from(tagSet),
    };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return [...projects]
      .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
      .filter((p) => {
        if (selectedStatus !== "all" && p.status !== selectedStatus) {
          return false;
        }
        if (selectedCategory !== "all" && p.category !== selectedCategory) {
          return false;
        }
        if (
          selectedTag !== "all" &&
          (!Array.isArray(p.tags) || !p.tags.includes(selectedTag))
        ) {
          return false;
        }
        if (q) {
          const haystack = [
            p.name,
            p.tagline,
            p.summary,
            p.audience,
            p.category,
            ...(Array.isArray(p.tags) ? p.tags : []),
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });
  }, [projects, searchQuery, selectedStatus, selectedCategory, selectedTag]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedStatus !== "all" ||
    selectedCategory !== "all" ||
    selectedTag !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedStatus("all");
    setSelectedCategory("all");
    setSelectedTag("all");
  };

  return (
    <section className="projects-section" id="projects">
      <div className="projects-heading">
        <div>
          <p className="section-label">THE ECOSYSTEM</p>
          <h2>Every tool, explained simply.</h2>
        </div>

        <p className="projects-intro">
          See what each project does, who it is built for, and what you can run
          on your own machine today.
        </p>
      </div>

      {projects.length > 1 && (
        <div className="filters-bar" role="region" aria-label="Filter projects">
          <div className="search-box">
            <input
              type="search"
              className="search-input"
              placeholder="Search tools by name, task, or audience..."
              aria-label="Search projects"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filters-controls">
            <div className="filter-pills" role="group" aria-label="Filter by status">
              <button
                type="button"
                className={`filter-pill ${selectedStatus === "all" ? "active" : ""}`}
                onClick={() => setSelectedStatus("all")}
              >
                All ({projects.length})
              </button>
              {statuses.map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`filter-pill ${selectedStatus === st ? "active" : ""}`}
                  onClick={() => setSelectedStatus(st)}
                >
                  {STATUS_LABELS[st] || st}
                </button>
              ))}
            </div>

            <div className="filter-selects">
              {categories.length > 0 && (
                <select
                  className="filter-select"
                  aria-label="Filter by category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="all">All categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              )}

              {tags.length > 0 && (
                <select
                  className="filter-select"
                  aria-label="Filter by tag"
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                >
                  <option value="all">All tags</option>
                  {tags.map((tag) => (
                    <option key={tag} value={tag}>
                      #{tag}
                    </option>
                  ))}
                </select>
              )}

              {hasActiveFilters && (
                <button
                  type="button"
                  className="reset-filters-btn"
                  onClick={resetFilters}
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {filteredProjects.length === 0 ? (
        <div className="empty-filter-state">
          <p>No projects match your current filters.</p>
          <button
            type="button"
            className="hero-button"
            onClick={resetFilters}
          >
            Show all projects
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((project) => {
            const statusText =
              STATUS_LABELS[project.status] || project.status || "";
            const statusClass =
              project.status in STATUS_LABELS
                ? `status status-${project.status}`
                : "status status-custom";

            return (
              <article
                className={`project-card ${
                  project.featured ? "project-card-featured" : ""
                }`}
                key={project.id}
              >
                <div className="project-card-top">
                  <div className="project-badges-left">
                    {project.featured && (
                      <span className="featured-pill">★ Featured</span>
                    )}
                    {project.category && (
                      <span className="project-category">{project.category}</span>
                    )}
                  </div>

                  <div className="project-status-group">
                    <span className={statusClass}>{statusText}</span>
                    {project.status_note && (
                      <span className="status-note-pill">
                        {project.status_note}
                      </span>
                    )}
                  </div>
                </div>

                <div className="project-body">
                  <div className="project-title-row">
                    {project.image && !brokenImages[project.id] && (
                      <img
                        src={project.image}
                        alt=""
                        className="project-card-icon"
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [project.id]: true,
                          }))
                        }
                      />
                    )}
                    <h3>{project.name}</h3>
                  </div>

                  {project.tagline && (
                    <p className="project-tagline">{project.tagline}</p>
                  )}

                  {project.summary && (
                    <p className="project-summary">{project.summary}</p>
                  )}

                  {project.audience && (
                    <div className="project-audience">
                      <span className="audience-label">For:</span>{" "}
                      <span>{project.audience}</span>
                    </div>
                  )}
                </div>

                {Array.isArray(project.tags) && project.tags.length > 0 && (
                  <div className="project-tags">
                    {project.tags.slice(0, 4).map((tag, idx) => (
                      <span key={idx} className="mini-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <a
                  className="project-link"
                  href={`#/projects/${encodeURIComponent(project.id)}`}
                >
                  <span>Explore project</span>
                  <span className="project-link-arrow">↗</span>
                </a>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Projects;