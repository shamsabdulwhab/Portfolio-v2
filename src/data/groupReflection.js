import homePage from "../assets/reflection/Home-page1 (2).png";
import joinScreen from "../assets/reflection/Join Screen.png";
import myPhoneScreen from "../assets/reflection/My Phone Screen.png";
import bigScreen from "../assets/reflection/Big Screen.png";
import personalEndScreen from "../assets/reflection/Personal End Screen.png";

const slide = (image, title) => ({
  image,
  imageAlt: title,
  title,
});

export const groupReflectionCaseStudy = {
  id: "group-reflection",
  title: "Group Reflection Platform",
  railLabel: "Team project",
  showDiamond: false,
  overview: {
    kicker: "Team Project",
    compactTitle: true,
    summary:
      "An interactive reflection platform designed to help students and teams reflect on collaboration, feedback, and personal development in a more engaging and meaningful way. The platform combines anonymous peer feedback, visualization techniques, and guided reflection to encourage deeper self-awareness and constructive conversations.",
    facts: [
      ["Platform", "Web Application"],
      ["Project", "Interactive Reflection Tool"],
      ["Project type", "Team Project"],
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
            "The Group Reflection Platform is a web-based application that transforms traditional reflection activities into an interactive experience. Instead of relying on long forms or written reports, participants join a reflection session by scanning a QR code and providing feedback through their own devices. The collected feedback is visualized anonymously on a shared screen, allowing users to identify patterns, compare perspectives, and reflect on their own position within the group.",
            "The project was created to address common challenges with reflection activities, such as low engagement, repetitive questionnaires, and difficulties in discussing feedback openly. By combining interaction design, visualization, and structured reflection techniques, the platform aims to make reflection more accessible, engaging, and insightful for students and teams.",
          ],
          objectivesTitle: "Objectives",
          objectives: [
            "Design an engaging digital reflection experience for groups and teams",
            "Enable anonymous peer feedback through mobile devices",
            "Visualize group feedback in an understandable and meaningful way",
            "Encourage self-reflection without AI-generated judgments or conclusions",
            "Support discussions about collaboration, communication, and personal growth",
            "Create a user-friendly platform accessible through QR codes and web browsers",
          ],
          image: null,
        },
      ],
    },
    {
      id: "design",
      name: "Design Mockups",
      cards: [
        {
          number: "01",
          title: "Design Mockups",
          image: null,
          slides: [
            slide(homePage, "Home page — Figma design"),
            slide(joinScreen, "Join screen — QR code session entry"),
            slide(myPhoneScreen, "Mobile phone screen — participant feedback"),
            slide(bigScreen, "Shared big screen — group feedback visualization"),
            slide(personalEndScreen, "Personal end screen — individual reflection"),
          ],
        },
      ],
    },
    {
      id: "outcomes",
      name: "Expected Outcomes",
      cards: [
        {
          number: "01",
          title: "Expected Outcomes",
          paragraphs: [
            "The project aims to deliver an interactive web platform that helps users reflect on group dynamics, personal performance, and peer feedback through visualization and guided reflection activities.",
          ],
          image: null,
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
    ],
    link: {
      href: "https://project-reflection.netlify.app/",
      label: "https://project-reflection.netlify.app/",
    },
  },
};
