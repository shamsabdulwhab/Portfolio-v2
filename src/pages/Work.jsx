import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import CaseStudy from "../components/CaseStudy.jsx";
import { getProject } from "../data/projects.js";
import { okeejCaseStudy } from "../data/caseStudy.js";

const caseStudies = {
  okeej: okeejCaseStudy,
};

export default function Work() {
  const { id } = useParams();
  const project = getProject(id);
  const study = caseStudies[id];

  return (
    <>
      <Navbar />
      <main className={study ? "case-page" : "page"}>
        {study ? (
          <CaseStudy study={study} />
        ) : project ? (
          <>
            <p className="kicker">{project.kicker || project.category}</p>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
            <p className="back-link">
              <Link to="/">Back home</Link>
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
    </>
  );
}
