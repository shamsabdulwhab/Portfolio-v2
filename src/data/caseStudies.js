import { okeejCaseStudy } from "./caseStudy.js";
import { groupReflectionCaseStudy } from "./groupReflection.js";
import { searchlessLibraryCaseStudy } from "./searchlessLibrary.js";
import { restartBusinessCaseStudy } from "./restartBusiness.js";

const studies = [
  okeejCaseStudy,
  groupReflectionCaseStudy,
  searchlessLibraryCaseStudy,
  restartBusinessCaseStudy,
];

export const caseStudies = Object.fromEntries(
  studies.map((study) => [study.id, study])
);
