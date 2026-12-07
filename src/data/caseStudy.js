import personaTim from "../assets/IO/Persona.png";
import personaTeun from "../assets/IO/Persona (2).png";
import moscow from "../assets/IO/Moscow list (2).png";
import toolComparison from "../assets/IO/Screenshot 2025-11-14 151036.png";
import workCycle from "../assets/IO/Screenshot 2025-11-14 143158.png";
import storybook from "../assets/IO/componentstorybook (2).png";
import iconGallery from "../assets/IO/icongallery.png";
import methodology from "../assets/IO/Double Diamond + Scrum Framework.png";

const screen = "contain";

export const okeejCaseStudy = {
  id: "okeej",
  title: "React Component Reorganization",
  railLabel: "iO internship",
  showDiamond: false,
  overview: {
    kicker: "Internship — iO",
    compactTitle: true,
    summary:
      "A component library for the OKEEJ health platform, so developers can find, reuse and document React components instead of rebuilding them.",
    facts: [
      ["Company", "iO The Netherlands B.V."],
      ["Project", "OKEEJ Health Platform"],
      ["Role", "Frontend Developer Intern"],
      ["Tools", "React, TypeScript, Storybook, Webpack, Sass, Bootstrap, GitHub"],
      ["Methodology", "Double Diamond, Agile & Scrum"],
    ],
  },
  phases: [
    {
      id: "overview",
      name: "Project Overview",
      cards: [
        {
          number: "01",
          title: "Project Overview",
          plain: true,
          paragraphs: [
            "The project reorganizes the React components of the OKEEJ health platform into a consistent, documented component library. It is for the developers at iO who build and maintain OKEEJ, including people joining the project later.",
            "OKEEJ keeps growing: new features, more components, and more developers joining the same codebase. A scalable component system is what lets that growth stay manageable. When every component follows one structure, lives in a place the team can find, and is documented well enough to reuse, the next feature is built on what already exists. Without that, each addition costs more than the last. Work is repeated, quality drifts, and new developers take longer to contribute. The library matters because it gives OKEEJ a foundation that can grow with the platform.",
            "The OKEEJ app has been in development for several years, and the technology used to build it has changed a lot in that time. Several teams and people have worked on it, and the product is already far along. The way the app is put together is no longer consistent, and there is no clear documentation of how the functionality and components fit together, or why they were built that way.",
            "Components do not follow one naming system or folder structure, so the codebase is hard to navigate. Developers rebuild pieces that already exist because they cannot tell what is available. There is no shared place to see a component, understand how to use it, and reuse it with confidence.",
          ],
          image: null,
        },
      ],
    },
    {
      id: "role",
      name: "My Role",
      cards: [
        {
          number: "01",
          label: "My Role",
          title: "My Role",
          plain: true,
          paragraphs: [
            "The main goal is to reorganize the React component system to make it more consistent and easier to manage. This includes reviewing current components to find and fix issues like duplicates or unorganized elements.",
          ],
          objectivesTitle: "Key Objectives",
          objectives: [
            "Review React components to identify problems",
            "Choose the best organization tools",
            "Reorganize components with clear names and folder structures",
            "Create a Storybook library for easy component visualization and reuse",
            "Write detailed documentation for component",
            "Provide recommendations for future maintenance",
          ],
          image: null,
        },
      ],
    },
    {
      id: "approach",
      name: "My Approach",
      heading: "How I approached the problem",
      cards: [
        {
          number: "01",
          title: "Double Diamond and Scrum",
          text: "I used the Double Diamond to move from research to a defined scope, then Agile and Scrum to build and review the library in iterations.",
          image: methodology,
          imageAlt: "Double Diamond and Scrum framework: Discover, Define, Develop, Deliver, with Plan, Build, Review and Reflect",
          imagePlace: "evidence",
          fit: screen,
          surface: "light",
        },
        {
          number: "02",
          title: "Research methods and tools",
          text: "The research combined a codebase analysis, stakeholder interviews and a comparison of documentation tools. Storybook scored highest against Cosmos, Styleguidist, Docz and Ladle for isolation, scalability, React support and documentation.",
          image: toolComparison,
          imageAlt: "Comparison table of Storybook, Cosmos, Styleguidist, Docz and Ladle",
          imagePlace: "evidence",
          fit: screen,
          surface: "white",
          size: "large",
          blocks: [
            {
              layout: "pair",
              images: [
                {
                  image: personaTim,
                  imageAlt: "Persona for Tim van Gompel, full-stack developer at iO",
                  fit: screen,
                  surface: "white",
                },
                {
                  image: personaTeun,
                  imageAlt: "Persona for Teun Sinkeldam, full-stack developer at iO",
                  fit: screen,
                  surface: "white",
                },
              ],
            },
            {
              title: "Build cycle",
              text: "The practical loop was to add components, test them, fix errors and document them.",
              image: workCycle,
              imageAlt: "Cycle diagram: add components, test them, fix errors, document",
              fit: screen,
            },
            {
              title: "MoSCoW scope",
              text: "Must-haves were a starting component, detailed documentation, easy navigation and a clear structure. A full UI redesign and backend work stayed out of scope.",
              image: moscow,
              imageAlt: "MoSCoW list with must, should, could and will not have",
              fit: screen,
            },
          ],
        },
      ],
    },
    {
      id: "design",
      name: "Design & Development",
      heading: "Turning it into a working library",
      cards: [
        {
          number: "01",
          title: "Storybook",
          text: "Storybook gives the team a visual catalog where each component can be explored without starting the full application.",
          image: storybook,
          imageAlt: "Storybook sidebar and Icons Overview for the component library",
          fit: screen,
        },
        {
          number: "02",
          title: "Icon gallery",
          text: "The icon gallery collects the available icons in one view so developers can reuse them instead of adding duplicates.",
          image: iconGallery,
          imageAlt: "Icons Overview showing the OKEEJ icon set",
          fit: screen,
        },
        {
          number: "03",
          title: "Developer testing",
          text: "Developers tried the library so I could see whether the navigation and documentation were clear enough to use.",
          image: null,
        },
      ],
    },
    {
      id: "outcome",
      name: "Final Outcome",
      heading: "What I delivered",
      cards: [
        {
          number: "01",
          title: "Component library",
          text: "The result is a documented Storybook library for discovering, viewing and reusing OKEEJ components.",
          image: storybook,
          imageAlt: "Final Storybook view of the component library",
          fit: screen,
        },
      ],
    },
  ],
  closing: {
    outcomes: [
      {
        title: "Faster development",
        text: "Easier component discovery and reuse.",
      },
      {
        title: "Better code quality",
        text: "Improved consistency and reduced duplication.",
      },
      {
        title: "Easier onboarding",
        text: "A more understandable codebase for new developers.",
      },
      {
        title: "Scalability",
        text: "A stronger foundation for future development.",
      },
    ],
  },
};

export function cardSlug(title) {
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function findCaseCard(study, slug) {
  for (const phase of study.phases) {
    const card = phase.cards.find((item) => cardSlug(item.title) === slug);
    if (card) return { phase, card };
  }
  return null;
}
