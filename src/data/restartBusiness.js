import prompt from "../assets/Ai/Frame 2 this.png";
import homepage from "../assets/Ai/signed in home-page25.png";
import dashboard from "../assets/Ai/login page dashboard.png";
import plan from "../assets/Ai/Plan.png";
import documents from "../assets/Ai/Influencer Marketing.png";
import debrief from "../assets/Ai/Frame 29.png";
import approval from "../assets/Ai/Frame 38.png";
import presentation from "../assets/Ai/presentation debrief hover1.png";
import campaign from "../assets/Ai/Latest Project1.png";

const screen = "contain";

export const restartBusinessCaseStudy = {
  id: "restart-your-business",
  title: "(RE)START YOUR BUSINESS",
  railLabel: "Agile & Scrum",
  showDiamond: false,
  overview: {
    kicker: "School group project",
    summary:
      "This advice report addresses the development process and challenges faced during the AI-WATT project. The main purpose was to explore how an advertising agency could be fully redesigned with AI as the core of its operations, rather than simply adding AI to existing processes.",
    facts: [
      ["Stakeholders", "Sander & Jaap (Helpr)"],
      ["Authors", "Shams, Georgi, Arkan, Ivana"],
      ["Project", "AI-WATT"],
      ["Case", "Megawatt"],
      ["Project type", "School Group Project"],
      ["Methodology", "Agile & Scrum"],
    ],
    sections: [
      {
        title: "Background",
        paragraphs: [
          "Many companies today use AI to make small improvements. But this project asked: What if AI was the starting point? We selected Megawatt as our case and redesigned it as a company where AI performs major roles—like campaign planning, communication, and task distribution.",
          "By researching business processes, AI tools like Langchain, and real company workflows, we built an interactive prototype and web app that shows how a company could operate mostly through AI, while keeping the human in the loop when needed.",
        ],
      },
      {
        title: "Focus",
        paragraphs: [
          "Our focus was on creating a task-based system where AI agents handle routine and repetitive tasks.",
        ],
      },
    ],
    objectivesTitle: "Objectives",
    objectives: [
      "Design an AI-powered business model from scratch.",
      "Develop a Digital Twin simulating real business scenarios.",
      "Build and test an AI-driven task assignment system integrating human and AI roles.",
      "Validate and refine the solution through continuous testing and stakeholder feedback.",
    ],
  },
  phases: [
    {
      id: "methodology",
      name: "Methodology",
      heading: "Agile and Scrum",
      cards: [
        {
          number: "01",
          title: "Agile & Scrum",
          text: "Scrum and Agile were used to manage the project, enabling iterative development, regular feedback cycles, and adaptive planning throughout the project process.",
          evidence: "Project methodology for AI-WATT.",
          image: null,
        },
      ],
    },
    {
      id: "mockups",
      name: "Mockups",
      heading: "Design mockups",
      cards: [
        {
          number: "01",
          title: "Marketing prompt",
          text: "The starting screen asks what marketing help is needed, and offers content, campaigns, or a witty ad as examples.",
          evidence: "AI-Watt prompt screen.",
          image: prompt,
          imageAlt: "AI-Watt prompt asking how it can help with marketing needs",
          fit: screen,
        },
        {
          number: "02",
          title: "Agency homepage",
          text: "The public homepage introduces AI-Watt as a marketing partner and leads into the service.",
          evidence: "Signed-in AI-Watt homepage.",
          image: homepage,
          imageAlt: "AI-Watt homepage with the line Your marketing best friend at your finger tips",
          fit: screen,
        },
        {
          number: "03",
          title: "Project dashboard",
          text: "After signing in, a person can return to existing projects or start a new one.",
          evidence: "AI-Watt project dashboard.",
          image: dashboard,
          imageAlt: "AI-Watt dashboard welcoming Sai back and listing projects",
          fit: screen,
        },
        {
          number: "04",
          title: "Task plan",
          text: "A task starts, splits into work such as a billboard, social posts, and YouTube ads, and finishes when those tasks are done.",
          evidence: "AI-Watt task plan.",
          image: plan,
          imageAlt: "AI-Watt plan diagram from Start task to Finish Tasks",
          fit: screen,
        },
        {
          number: "05",
          title: "Campaign documents",
          text: "The conversation sits beside the files the campaign produces, including the debrief, plan, and media.",
          evidence: "AI-Watt documents panel.",
          image: documents,
          imageAlt: "AI-Watt chat beside a documents table for a campaign",
          fit: screen,
        },
        {
          number: "06",
          title: "Debrief",
          text: "The assistant asks what the campaign should include, then gathers the presentation, plan, and phases.",
          evidence: "AI-Watt debrief screen.",
          image: debrief,
          imageAlt: "AI-Watt debrief chat beside presentation, plan, and phases files",
          fit: screen,
        },
        {
          number: "07",
          title: "Human approval",
          text: "A person can approve the debrief before the plan is prepared, so the human stays in the loop.",
          evidence: "AI-Watt approval step.",
          image: approval,
          imageAlt: "AI-Watt asking for debrief approval while it notes feedback",
          fit: screen,
        },
        {
          number: "08",
          title: "Presentation",
          text: "The presentation can be opened from the same set of campaign documents.",
          evidence: "AI-Watt presentation selector.",
          image: presentation,
          imageAlt: "AI-Watt presentation menu with Presentation, Plan, and Phases",
          fit: screen,
        },
        {
          number: "09",
          title: "Campaign page",
          text: "One result of the flow is a campaign page the agency can publish.",
          evidence: "AI-Watt campaign page for a mental health brief.",
          image: campaign,
          imageAlt: "AI-Watt campaign page titled Mental health",
          fit: screen,
        },
      ],
    },
  ],
  closing: {
    outcomes: [
      {
        title: "Functional agency",
        text: "Demonstration of how AI can build a fully functional creative agency.",
      },
      {
        title: "Proof of concept",
        text: "A working proof of concept with an interactive web application.",
      },
      {
        title: "Collaboration boundaries",
        text: "Clear understanding of human-AI collaboration boundaries.",
      },
      {
        title: "Toward self-service",
        text: "Demonstrate how a creative agency could gradually move from full-service, human-led work to more self-service, AI-driven models in the future.",
      },
    ],
    stackHeading: "Technical overview",
    stack: [
      ["Frontend", "React 19"],
      ["Backend", "Node.js (TypeScript)"],
      ["AI integration", "Langchain"],
      ["Methodology", "Agile"],
      ["Containerization", "Docker"],
      ["Databases", "PostgreSQL"],
      ["Authentication", "Clerk"],
    ],
    technologyHeading: "Technologies & tools",
    technologies: ["React", "Node.js", "Agile", "PostgreSQL", "TypeScript", "Figma"],
  },
};
