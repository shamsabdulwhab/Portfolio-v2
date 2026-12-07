import { okeejCaseStudy } from "./caseStudy.js";
import { groupReflectionCaseStudy } from "./groupReflection.js";
import { searchlessLibraryCaseStudy } from "./searchlessLibrary.js";
import { restartBusinessCaseStudy } from "./restartBusiness.js";
import { aiCaseStudy } from "./aiCaseStudy.js";

const studies = [
  okeejCaseStudy,
  aiCaseStudy,
  groupReflectionCaseStudy,
  searchlessLibraryCaseStudy,
  restartBusinessCaseStudy,
];

export const caseStudies = Object.fromEntries(
  studies.map((study) => [study.id, study])
);
