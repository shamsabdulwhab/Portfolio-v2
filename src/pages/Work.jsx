import { useLayoutEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import CaseStudy from "../components/CaseStudy.jsx";
import { featuredProjects, getProject } from "../data/projects.js";
import { caseStudies } from "../data/caseStudies.js";

function projectPath(project) {
  return project.href || `/work/${encodeURIComponent(project.id)}`;
}

function nextCaseStudy(id) {
  const index = featuredProjects.findIndex((project) => project.id === id);
  const next = featuredProjects[index + 1];
  if (!next) return null;
  return { to: projectPath(next), title: next.title };
}

function goBack(navigate, event) {
  event.preventDefault();
  if ((window.history.state?.idx ?? 0) > 0) {
    navigate(-1);
    return;
  }
  navigate("/");
}

export default function Work() {
  const navigate = useNavigate();
  const { id } = useParams();
  const project = getProject(id);
  const study = caseStudies[id];
  const nextProject = nextCaseStudy(id);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <div className={study ? "case-shell" : undefined}>
      <Navbar />
      <main className={study ? "case-page" : "page"}>
        {study ? (
          <CaseStudy key={study.id} study={study} nextProject={nextProject} />
        ) : project ? (
          <>
            <p className="kicker">{project.kicker || project.category}</p>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
            <p className="back-link">
              <a href="/" onClick={(event) => goBack(navigate, event)}>← Back</a>
              {nextProject ? <Link to={nextProject.to}>Next project →</Link> : null}
            </p>
          </>
        ) : (
          <>
            <h1>Project not found</h1>
            <p>That project is not in the list yet.</p>
            <p className="back-link">
              <Link to="/">Back home</Link>
            </p>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
