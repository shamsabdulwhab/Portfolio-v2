import home from "../assets/reflection/home.png";
import join from "../assets/reflection/join.png";
import phone from "../assets/reflection/phone.png";
import bigScreen from "../assets/reflection/big-screen.png";
import personal from "../assets/reflection/personal.png";

export const groupReflectionCaseStudy = {
  id: "group-reflection",
  title: "Group Reflection Platform",
  phases: [
    {
      id: "discover",
      name: "Discover",
      heading: "Understanding the problem",
      cards: [
        {
          number: "01",
          title: "Reflection barriers",
          text: "Reflection activities often suffer from low engagement, repetitive questionnaires, and difficulty discussing feedback openly.",
          evidence: "Project overview of the challenges students and teams face.",
        },
        {
          number: "02",
          title: "Group needs",
          text: "Students and teams need a shared way to reflect on collaboration, feedback, and personal development.",
          evidence: "Brief for an interactive reflection tool.",
        },
        {
          number: "03",
          title: "Access constraints",
          text: "A session has to be easy to join in a browser, without accounts or a complicated setup.",
          evidence: "Requirement for QR code and web access.",
        },
      ],
    },
    {
      id: "define",
      name: "Define",
      heading: "Establishing the direction",
      cards: [
        {
          number: "01",
          title: "Session objectives",
          text: "Design an engaging digital reflection experience that supports conversations about collaboration, communication, and personal growth.",
          evidence: "Project objective list.",
        },
        {
          number: "02",
          title: "Anonymous feedback",
          text: "Participants should be able to give honest peer feedback without feeling judged, and without AI-generated judgments or conclusions.",
          evidence: "Objectives for anonymous feedback and self-reflection.",
        },
        {
          number: "03",
          title: "Session model",
          text: "A session starts together, continues on each person's phone, and returns to a personal reflection.",
          evidence: "Flow across the home, phone, shared screen, and personal end screen.",
        },
      ],
    },
    {
      id: "develop",
      name: "Develop",
      heading: "Creating the solution",
      cards: [
        {
          number: "01",
          title: "Session home",
          text: "The home screen introduces the reflection session and gives the group a shared starting point.",
          evidence: "Home page Figma design.",
          image: home,
          imageAlt: "Home page — Figma design",
        },
        {
          number: "02",
          title: "QR join",
          text: "Participants join by scanning a QR code instead of creating accounts or completing a long setup.",
          evidence: "Join screen for QR code session entry.",
          image: join,
          imageAlt: "Join screen — QR code session entry",
        },
        {
          number: "03",
          title: "Phone feedback",
          text: "Each person gives feedback on their own device, so responses stay private while they are being written.",
          evidence: "Mobile phone screen for participant feedback.",
          image: phone,
          imageAlt: "Mobile phone screen — participant feedback",
        },
        {
          number: "04",
          title: "Shared visualization",
          text: "Anonymous feedback is shown on a shared screen so the group can see patterns and compare perspectives.",
          evidence: "Shared big screen for group feedback visualization.",
          image: bigScreen,
          imageAlt: "Shared big screen — group feedback visualization",
        },
        {
          number: "05",
          title: "Personal reflection",
          text: "The session ends on an individual screen that asks each person to reflect on their own position in the group.",
          evidence: "Personal end screen for individual reflection.",
          image: personal,
          imageAlt: "Personal end screen — individual reflection",
        },
      ],
    },
    {
      id: "deliver",
      name: "Deliver",
      heading: "Finalizing the solution",
      cards: [
        {
          number: "01",
          title: "Live platform",
          text: "The web application is available for groups to run a reflection session in the browser.",
          evidence: "Live application at project-reflection.netlify.app.",
        },
        {
          number: "02",
          title: "Guided reflection",
          text: "The finished platform supports visualization and guided reflection without making judgments for the user.",
          evidence: "Expected outcome for meaningful reflection.",
        },
      ],
    },
  ],
  closing: {
    outcomes: [
      {
        title: "Easy Access",
        text: "Users can quickly join reflection sessions through QR codes without complex setup.",
      },
      {
        title: "Anonymous Feedback",
        text: "Participants can provide honest feedback in a safe and anonymous environment.",
      },
      {
        title: "Interactive Visualization",
        text: "Feedback is transformed into visual representations that help users identify patterns and insights.",
      },
      {
        title: "Meaningful Reflection",
        text: "The platform encourages users to think critically about their experiences and personal development without feeling judged or forced.",
      },
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Figma",
      "GitHub",
      "AI-Supported Reflection Prompts",
      "QR Code Integration",
    ],
    link: {
      href: "https://project-reflection.netlify.app/",
      label: "Open the live application",
    },
  },
};
