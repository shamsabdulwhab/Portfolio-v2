import styleGuide1 from "../assets/images/style-guide..png";
import fontsColors from "../assets/images/fonts&colors videolab (2) 1.png";
import hmw from "../assets/images/hmw.png";
import hmw1 from "../assets/images/hmw1.png";
import personaTuto from "../assets/images/persons2tuto.png";
import homePage from "../assets/images/Home page (3).png";
import tutorialV1 from "../assets/images/Tutorial V1 (1).png";
import categories from "../assets/images/Categories (1).png";
import aboutPage from "../assets/images/About (1).png";

const screen = {
  fit: "contain",
  surface: "white",
  size: "large",
};

const pairImage = (image, imageAlt) => ({
  image,
  imageAlt,
  fit: "contain",
  surface: "white",
});

export const tutorialCaseStudy = {
  id: "tutorial",
  title: "Tutorial Website",
  railLabel: "Educational website",
  showDiamond: false,
  overview: {
    kicker: "Educational website",
    compactTitle: true,
    summary:
      "An educational website designed for students and teachers based on user research, interviews, and surveys. Developed with React, HTML, CSS, and JavaScript, and connected to a CMS for easy content management.",
    facts: [
      ["Project", "Tutorial Website"],
      ["Audience", "Students and teachers"],
      ["Tools", "React, HTML, CSS, JavaScript, CMS"],
    ],
  },
  phases: [
    {
      id: "discover",
      name: "Discover Phase",
      cards: [
        {
          number: "01",
          title: "Research and visual direction",
          text: "In this phase, interviews, surveys, and a style guide with a color scheme were conducted. A moodboard was generated to capture the visual direction and aesthetic preferences for the tutorial website.",
          image: null,
          blocks: [
            {
              layout: "pair",
              images: [
                pairImage(styleGuide1, "Style guide"),
                pairImage(fontsColors, "Fonts and colors"),
              ],
            },
          ],
        },
        {
          number: "02",
          title: "HMW and POV",
          text: "How Might We (HMW) questions and Point of View (POV) statements were created to guide the design process and ensure we address the right problems.",
          image: null,
          blocks: [
            {
              layout: "pair",
              images: [
                pairImage(hmw, "How Might We questions"),
                pairImage(hmw1, "Point of View statements"),
              ],
            },
          ],
        },
      ],
    },
    {
      id: "define",
      name: "Define Phase",
      cards: [
        {
          number: "01",
          title: "User Persona & Scenario",
          text: "Translated insights from personas into user scenarios to better understand the user journey and needs.",
          image: personaTuto,
          imageAlt: "User persona",
          ...screen,
          blocks: [
            {
              title: "User Scenario",
              text: "Stefan, a 21-year-old media student, starts his day by drinking a fresh cup of coffee and checking his daily schedule. After a delicious breakfast, he sits down at his laptop to plan his day. Today, he's excited about a video project, so he visits the university's video lab website. With a few clicks, he finds the exact information that he needs. In the meantime, he starts to watch a short tutorial on the website to familiarize himself with the lab's setup. Feeling more confident, he heads to campus for his morning classes, knowing he has an exciting afternoon ahead. After class, he arrives at the video lab, he is so confident that he learned everything so he starts with the work immediately. Stefan spends a productive few hours working on his project, applying the skills he learned from the morning's video tutorial and the interactive simulations on the website. As the sun sets, Stefan wraps up his work at the lab and heads home, satisfied with the progress he's made. Back at his apartment, he checks the lab website one last time, just to stay updated on any contests or news. With his creative tasks completed for the day, Stefan can relax and unwind, knowing that his journey to become a skilled video producer is well underway.",
            },
          ],
        },
      ],
    },
    {
      id: "design",
      name: "Design",
      cards: [
        {
          number: "01",
          title: "Final Prototype",
          text: "Implemented the final design of the tutorial website based on the high-fidelity prototype. Conducted user testing to evaluate the website's usability, functionality, and overall user experience.",
          image: null,
          slides: [
            { image: homePage, imageAlt: "Home page", title: "Home page" },
            { image: tutorialV1, imageAlt: "Tutorial page", title: "Tutorial" },
            { image: categories, imageAlt: "Categories", title: "Categories" },
            { image: aboutPage, imageAlt: "About page", title: "About page" },
          ],
        },
      ],
    },
  ],
};
