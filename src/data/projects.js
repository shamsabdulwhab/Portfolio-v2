// All project text lives here.
// Change a title, description, or link in this file
// and the cards update. You do not need to edit the components.
//
// The small-card sentences are copied from the frame as closely as
// the export could be read. Edit any line that should say something else.
//
// image is empty until you add a picture. Put the file in src/assets
// and import it, the same way silkStudy is imported below.
import silkStudy from "../assets/silk-study.jpg";
import okeej from "../assets/okeej.png";
import reflectionHome from "../assets/reflection/home.png";
import libraryCover from "../assets/Library.png";
import aiWattCover from "../assets/Ai/signed in home-page25.png";  

const projects = [
  {
    id: "okeej",
    group: "featured",
    kicker: "Internship",
    title: "React Component Reorganization",
    description:
      "A more consistent, reusable React component system for the OKEEJ health platform.",
    tone: "beige",
    button: "yellow",
    tools: ["React", "Storybook", "Webpack", "TypeScript", "Sass", "Bootstrap"],
    image: okeej,
  },
  {
    id: "AI",
    group: "featured",
    kicker: "02 / Selected work",
    title: "A considered identity",
    description:
      "A flexible visual language inspired by the rhythm of natural materials.",
    tone: "gold",
    button: "green",
    buttonLabel: "View project",
    image: silkStudy,
  },
  {
    id: "searchless-library",
    group: "featured",
    kicker: "Industry project",
    title: "Searchless Library",
    description:
      "An interactive digital experience that helps visitors discover books, workshops and events without actively searching.",
    tone: "forest",
    button: "yellow",
    tools: ["React", "Figma", "JavaScript", "Interaction Design"],
    href: "/work/searchless-library",
    image: libraryCover,
  },
  {
    id: "Artist Portfolio",
    group: "featured",
    kicker: "03 / Selected work",
    title: "Quietly expressive",
    description:
      "A digital journal that gives thoughtful stories the space to breathe.",
    tone: "forest",
    button: "yellow",
    buttonLabel: "View project",
    image: silkStudy,
  },
  {
    id: "group-reflection",
    group: "featured",
    kicker: "School project",
    title: "Group Reflection Platform",
    description:
      "An interactive reflection platform that helps students and teams reflect on collaboration, feedback, and personal development.",
    tone: "beige",
    button: "yellow",
    tools: ["React", "TypeScript", "Vite", "Figma"],
    href: "/work/group-reflection",
    image: reflectionHome,
  },
  {
    id: "restart-your-business",
    group: "featured",
    kicker: "School project",
    title: "(RE)START YOUR BUSINESS",
    description:
      "Exploring how an advertising agency can be redesigned with AI at the core, instead of adding AI to existing processes.",
    tone: "beige",
    button: "yellow",
    tools: ["React", "Node.js", "Agile", "PostgreSQL", "TypeScript", "Figma"],
    href: "/work/restart-your-business",
    image: aiWattCover,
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
