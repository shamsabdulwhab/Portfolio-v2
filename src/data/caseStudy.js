export const okeejCaseStudy = {
  id: "okeej",
  kicker: "Internship",
  title: "React Component Reorganization",
  summary:
    "Building a more consistent, reusable and scalable React component system for the OKEEJ health platform.",
  facts: [
    ["Company", "iO The Netherlands B.V."],
    ["Project", "OKEEJ Health Platform"],
    ["Role", "Frontend Developer Intern"],
    ["Tools", "React, TypeScript, Storybook, GitLab, Trello"],
    ["Methodology", "Double Diamond, Agile & Scrum"],
  ],
  challenge: {
    title: "The challenge",
    text: "As the OKEEJ application grew, multiple developers contributed to its codebase, resulting in inconsistent component structures, duplication and limited documentation.",
  },
  goal: {
    title: "The goal",
    text: "To improve the maintainability and scalability of the application by reorganizing its React components, establishing consistent guidelines and creating a documented component library using Storybook.",
  },
  phases: [
    {
      id: "discover",
      name: "Discover",
      label: "Phase 01 / 04",
      heading: "Understanding the problem",
      cards: [
        {
          number: "01",
          title: "Codebase Analysis",
          text: "An investigation of the existing React component system to identify inconsistencies, duplicate components and structural challenges.",
          evidence: "Existing codebase and folder structure screenshots.",
        },
        {
          number: "02",
          title: "Stakeholder Research",
          text: "Understanding the challenges developers face when working with the existing component system through stakeholder interviews.",
          evidence: "Interview findings and stakeholder feedback.",
        },
        {
          number: "03",
          title: "Technical Research",
          text: "Exploring component organization approaches, scalable React architecture and documentation tools.",
          evidence: "Technical research and tool comparisons, if available.",
        },
      ],
    },
    {
      id: "define",
      name: "Define",
      label: "Phase 02 / 04",
      heading: "Establishing the direction",
      cards: [
        {
          number: "01",
          title: "Developer Personas",
          text: "Identifying the needs and expectations of developers who will use and maintain the component system.",
          evidence: "Two persona documents.",
        },
        {
          number: "02",
          title: "MoSCoW Prioritization",
          text: "Prioritizing project requirements to establish a clear scope and focus on the most important improvements.",
          evidence: "MoSCoW list.",
        },
        {
          number: "03",
          title: "Component Organization Guidelines",
          text: "Establishing a consistent approach to component naming, folder structure and reusability.",
          evidence: "Proposed component structure and guidelines, if documented.",
        },
      ],
    },
    {
      id: "develop",
      name: "Develop",
      label: "Phase 03 / 04",
      heading: "Creating the solution",
      cards: [
        {
          number: "01",
          title: "React Component Reorganization",
          text: "Applying the proposed guidelines to create a more structured and maintainable React component system.",
          evidence: "Before-and-after component structures.",
        },
        {
          number: "02",
          title: "Storybook Implementation",
          text: "Developing a visual component library that allows developers to explore, understand and reuse existing components.",
          evidence: "Storybook implementation screenshots.",
        },
        {
          number: "03",
          title: "Icon Gallery",
          text: "Creating a centralized visual overview of available icons to support consistency and reusability.",
          evidence: "Storybook icon gallery screenshot.",
        },
        {
          number: "04",
          title: "Developer Testing",
          text: "Evaluating the reorganized component system with developers to identify potential usability and navigation improvements.",
          evidence: "Testing results and feedback, if available.",
        },
      ],
    },
    {
      id: "deliver",
      name: "Deliver",
      label: "Phase 04 / 04",
      heading: "Finalizing the solution",
      cards: [
        {
          number: "01",
          title: "Final Component Library",
          text: "A documented Storybook library designed to support component discovery, visualization and reuse.",
          evidence: "Final Storybook screenshots.",
        },
        {
          number: "02",
          title: "Documentation & Recommendations",
          text: "Providing recommendations and guidelines to support future development, maintenance and scalability.",
          evidence: "Final technical report.",
        },
      ],
    },
  ],
  impact: [
    ["Faster Development", "Easier component discovery and reuse."],
    ["Better Code Quality", "Improved consistency and reduced duplication."],
    ["Easier Onboarding", "A more understandable codebase for new developers."],
    ["Scalability", "A stronger foundation for future development."],
  ],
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
