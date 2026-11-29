import { okeejCaseStudy } from "./caseStudy.js";
import { groupReflectionCaseStudy } from "./groupReflection.js";

const studies = [okeejCaseStudy, groupReflectionCaseStudy];

export const caseStudies = Object.fromEntries(
  studies.map((study) => [study.id, study])
);
