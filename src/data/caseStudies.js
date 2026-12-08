import { okeejCaseStudy } from "./caseStudy.js";
import { groupReflectionCaseStudy } from "./groupReflection.js";
import { searchlessLibraryCaseStudy } from "./searchlessLibrary.js";
import { restartBusinessCaseStudy } from "./restartBusiness.js";
import { aiCaseStudy } from "./aiCaseStudy.js";
import { tutorialCaseStudy } from "./tutorial.js";

const studies = [
  okeejCaseStudy,
  aiCaseStudy,
  groupReflectionCaseStudy,
  searchlessLibraryCaseStudy,
  tutorialCaseStudy,
  restartBusinessCaseStudy,
];

export const caseStudies = Object.fromEntries(
  studies.map((study) => [study.id, study])
);
