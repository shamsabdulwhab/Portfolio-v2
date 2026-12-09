// All project text lives here.
// Change a title, description, or link in this file
// and the cards update. You do not need to edit the components.
//
// The small-card sentences are copied from the frame as closely as
// the export could be read. Edit any line that should say something else.
//
// image is empty until you add a picture. Put the file in src/assets
// and import it, the same way okeej is imported below.
import okeej from "../assets/IO/okeej.png";
import reflectionHome from "../assets/reflection/home.png";
import libraryCover from "../assets/library/Library.png";
import aiWattCover from "../assets/Ai/signed in home-page25.png";
import tutorialCover from "../assets/images/Home page (3).png";  

const projects = [
  {
    id: "okeej",
    group: "featured",
    kicker: "Internship",
    title: "React Component Reorganization",
    description:
      "A more consistent, reusable React component system for the OKEEJ health platform.",
    tone: "mint",
    button: "yellow",
    tools: ["React", "Storybook", "Webpack", "TypeScript", "Sass", "Bootstrap", "GitHub"],
    image: okeej,
  },
  {
    id: "AI",
    group: "featured",
    kicker: "School project",
    title: "(RE)START YOUR BUSINESS",
    description:
      "Exploring how an advertising agency can be redesigned with AI at the core, instead of adding AI to existing processes.",
    tone: "gold",
    button: "green",
    tools: ["React", "Node.js", "PostgreSQL", "TypeScript", "Figma"],
    href: "/work/AI",
    image: aiWattCover,
  },
  {
    id: "searchless-library",
    group: "featured",
    kicker: "Industry project",
    title: "Searchless Library",
    description:
      "An interactive digital experience that helps visitors discover books, workshops and events without actively searching.",
    tone: "lilac",
    button: "yellow",
    tools: ["React", "Figma", "JavaScript", "Vite", "Interaction Design", "GitHub"],
    href: "/work/searchless-library",
    image: libraryCover,
  },
  {
    id: "tutorial",
    group: "featured",
    kicker: "Educational website",
    title: "Tutorial Website",
    description:
      "An educational website designed for students and teachers based on user research, interviews, and surveys.",
    tone: "gold",
    button: "green",
    tools: ["React", "HTML", "CSS", "JavaScript", "CMS"],
    href: "/work/tutorial",
    image: tutorialCover,
  },
  {
    id: "group-reflection",
    group: "featured",
    kicker: "School project",
    title: "Group Reflection Platform",
    description:
      "An interactive reflection platform that helps students and teams reflect on collaboration, feedback, and personal development.",
    tone: "mint",
    button: "yellow",
    tools: ["React", "TypeScript", "Vite", "Figma", "GitHub"],
    href: "/work/group-reflection",
    image: reflectionHome,
  },
];

export const featuredProjects = projects.filter(
  (project) => project.group === "featured",
);

export const editorialProject = projects.find(
  (project) => project.group === "editorial",
);

export const smallProjects = projects.filter(
  (project) => project.group === "small",
);

export function getProject(id) {
  return projects.find((project) => project.id === id);
}

export default projects;
