import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import ProjectDetail from "./components/ProjectDetail";
import Footer from "./components/Footer";
import "./App.css";

function getProjectIdFromHash() {
  const hash = window.location.hash || "";
  const match = hash.match(/^#\/projects\/(.+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function getInitialTheme() {
  const saved = localStorage.getItem("soup-theme");
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function App() {
  const [data, setData] = useState(null);
  const [selectedId, setSelectedId] = useState(getProjectIdFromHash);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("soup-theme", theme);
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mq) return;
    const handler = (e) => {
      if (!localStorage.getItem("soup-theme")) {
        setTheme(e.matches ? "dark" : "light");
      }
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    fetch("./site.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load site.json");
        return res.json();
      })
      .then((json) => {
        setData(json);
        if (json?.company?.name) {
          document.title = json.company.name;
        }
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setSelectedId(getProjectIdFromHash());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigateHome = (sectionId) => {
    if (window.location.hash) {
      window.history.pushState(null, "", "#/");
      setSelectedId(null);
    }
    if (sectionId) {
      setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 30);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (!data) {
    return <div className="loading-state">Loading...</div>;
  }

  const projects = Array.isArray(data.projects) ? data.projects : [];
  const activeProject = selectedId
    ? projects.find((p) => p.id === selectedId)
    : null;

  return (
    <div className="app-shell">
      <Navbar
        company={data.company}
        onNavigateHome={navigateHome}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === "dark" ? "light" : "dark"))
        }
      />

      <main>
        {selectedId ? (
          <ProjectDetail
            project={activeProject}
            allProjects={projects}
            onBack={() => navigateHome()}
          />
        ) : (
          <>
            <Hero
              company={data.company}
              projectsCount={projects.length}
              onExplore={() => navigateHome("projects")}
            />
            <Projects projects={projects} />
          </>
        )}
      </main>

      <Footer company={data.company} />
    </div>
  );
}

export default App;