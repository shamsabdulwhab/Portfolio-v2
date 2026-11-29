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
import reflectionHome from "../assets/reflection/home.png";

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
    buttonLabel: "React · Storybook · Webpack · TypeScript · Sass · Bootstrap",
    image: silkStudy,
  },
  {
    id: "identity",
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
    id: "expressive",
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
    buttonLabel: "React · TypeScript · Vite · Figma",
    href: "/work/group-reflection",
    image: reflectionHome,
  },
  {
    id: "honest-forms",
    group: "featured",
    kicker: "05 / Selected work",
    title: "Honest forms",
    description: "Quiet geometry in nature.",
    tone: "gold",
    button: "green",
    buttonLabel: "View project",
    image: silkStudy,
  },
  {
    id: "printed-journeys",
    group: "editorial",
    kicker: "05 / Printed journeys",
    title: "05 / Printed journeys",
    description: "An invitation to look closer.",
    tone: "blush",
    image: "",
  },
  {
    id: "rooted",
    group: "small",
    category: "Environment",
    year: "2026",
    title: "Rooted",
    description: "An invitation to look closer.",
    tone: "mist",
    button: "green",
    buttonLabel: "View",
    image: "",
  },
  {
    id: "elsewhere",
    group: "small",
    category: "Place",
    year: "2026",
    title: "Elsewhere",
    description: "A place for independent ideas.",
    tone: "rose",
    button: "yellow",
    buttonLabel: "View",
    image: "",
  },
  {
    id: "in-view",
    group: "small",
    category: "Editorial",
    year: "2026",
    title: "In view",
    description: "Stories shaped with care.",
    tone: "mist",
    button: "green",
    buttonLabel: "View",
    wide: true,
    image: "",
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
