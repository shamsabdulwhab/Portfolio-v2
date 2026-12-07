import plan from "../assets/Ai/Plan.png";
import frame29 from "../assets/Ai/Frame 29.png";
import frame38 from "../assets/Ai/Frame 38.png";
import loginDashboard from "../assets/Ai/login page dashboard.png";
import signedInHomepage from "../assets/Ai/signed in home-page25.png";
import latestProject from "../assets/Ai/Latest Project1.png";
import influencerMarketing from "../assets/Ai/Influencer Marketing.png";

const screen = "contain";

const mockup = (number, image, imageAlt) => ({
  number,
  title: imageAlt,
  text: "",
  image,
  imageAlt,
  fit: screen,
  surface: "white",
  size: "large",
});

export const aiCaseStudy = {
  id: "AI",
  title: "(RE)START YOUR BUSINESS",
  railLabel: "School group project",
  showDiamond: false,
  overview: {
    kicker: "School Group Project",
    compactTitle: true,
    summary:
      "This advice report addresses the development process and challenges faced during the AI-WATT project. The main purpose was to explore how an advertising agency could be fully redesigned with AI as the core of its operations, rather than simply adding AI to existing processes. Our focus was on creating a task-based system where AI agents handle routine and repetitive tasks.",
    facts: [
      ["Stakeholders", "Sander & Jaap (Helpr)"],
      ["Authors", "Shams, Georgi, Arkan, Ivana"],
      ["Project type", "School Group Project"],
      ["Project", "AI-WATT"],
      ["Tools", "React 19, Node.js (TypeScript), LangChain, Docker, PostgreSQL, Clerk"],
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
            "Many companies today use AI to make small improvements. But this project asked: What if AI was the starting point? We selected Megawatt as our case and redesigned it as a company where AI performs major roles—like campaign planning, communication, and task distribution.",
            "By researching business processes, AI tools like Langchain, and real company workflows, we built an interactive prototype and web app that shows how a company could operate mostly through AI, while keeping the human in the loop when needed.",
          ],
          objectivesTitle: "Objectives",
          objectives: [
            "Design an AI-powered business model from scratch",
            "Develop a Digital Twin simulating real business scenarios",
            "Build and test an AI-driven task assignment system integrating human and AI roles",
            "Validate and refine the solution through continuous testing and stakeholder feedback",
          ],
          image: null,
        },
      ],
    },
    {
      id: "methodology",
      name: "Project Methodology",
      cards: [
        {
          number: "01",
          title: "Agile & Scrum",
          text: "I used Scrum and Agile methodologies to manage the project, enabling iterative development, regular feedback cycles, and adaptive planning throughout the project process.",
          image: null,
        },
      ],
    },
    {
      id: "design",
      name: "Design Mockups",
      cards: [
        mockup("01", plan, "Task plan"),
        mockup("02", frame29, "Debrief"),
        mockup("03", frame38, "Human approval"),
        mockup("04", loginDashboard, "Project dashboard"),
        mockup("05", signedInHomepage, "Agency homepage"),
        mockup("06", latestProject, "Campaign page"),
        mockup("07", influencerMarketing, "Campaign documents"),
      ],
    },
    {
      id: "outcomes",
      name: "Expected Outcomes",
      cards: [
        {
          number: "01",
          title: "Expected Outcomes",
          plain: true,
          paragraphs: [],
          objectivesTitle: "Expected Outcomes",
          objectives: [
            "Demonstration of how AI can build a fully functional creative agency",
            "A working proof of concept with an interactive web application",
            "Clear understanding of human-AI collaboration boundaries",
            "Demonstrate how a creative agency could gradually move from full-service (human-led) to more self-service (AI-driven) models in the future",
          ],
          image: null,
        },
      ],
    },
  ],
};
