export interface EligibilityRule {
  heading: string;
  details: string[];
}

export interface EligibilityProgram {
  slug: string;
  code: string;
  title: string;
  officialDuration: string;
  summary: string;
  rules: EligibilityRule[];
  notes?: string[];
  sourceLinks?: { label: string; href: string }[];
}

export const PNMC_ADMISSION_CRITERIA_URL = "https://pnmc.gov.pk/admission-criteria/";
export const PNMC_BSN_ELIGIBILITY_PDF_URL =
  "https://pnmc.gov.pk/wp-content/uploads/2024/03/Eligibility-Criteria-for-Admission-in-BSN-BSM-Degree-Programs.pdf";
export const PNMC_CRITERIA_CHECKED = "December 22, 2026";

export const ELIGIBILITY_PROGRAMS: EligibilityProgram[] = [
  {
    slug: "generic-bsn",
    code: "GBSN",
    title: "Generic Bachelor of Science in Nursing",
    officialDuration: "4-year degree program",
    summary: "PNMC’s published entry requirements for the Generic BSN degree offered by the college.",
    rules: [
      {
        heading: "Academic qualification",
        details: [
          "FSc (Pre-Medical) or equivalent with at least 50% marks, including Biology.",
        ],
      },
      { heading: "Age limit", details: ["14–35 years."] },
      { heading: "Merit", details: ["Open merit."] },
    ],
    sourceLinks: [
      { label: "PNMC Admission Criteria", href: PNMC_ADMISSION_CRITERIA_URL },
      { label: "PNMC BSN/BSM eligibility PDF", href: PNMC_BSN_ELIGIBILITY_PDF_URL },
    ],
  },
  {
    slug: "post-rn-bsn",
    code: "POST RN",
    title: "Post RN BSN",
    officialDuration: "2-year degree program",
    summary: "PNMC’s published academic prerequisites for the Post RN BSN degree.",
    rules: [
      {
        heading: "Previous education",
        details: [
          "Matric with Science, with Biology, Chemistry, and Physics as compulsory subjects; or Matric Arts under HEC Notification No. 8(61)/A&A/2018/HEC/5998 dated April 6, 2018.",
          "Diploma in Nursing.",
          "Diploma in Midwifery. For male applicants, any Post Basic Specialty diploma may be submitted in lieu of Midwifery.",
        ],
      },
    ],
    notes: [
      "The PNMC admission-criteria page does not specify an age limit or a separate registration requirement for this program.",
    ],
  },
  {
    slug: "lhv",
    code: "LHV",
    title: "Lady Health Visitors",
    officialDuration: "2-year diploma program",
    summary: "Applicants must meet either of the academic qualification options published by PNMC.",
    rules: [
      {
        heading: "Academic qualification — either option",
        details: [
          "FSc (Pre-Medical) with at least 45% marks, with Physics, Chemistry, and Biology as compulsory subjects; or",
          "Matric (Science) with at least 45% marks, with Physics, Chemistry, and Biology as compulsory subjects.",
        ],
      },
      { heading: "Age limit", details: ["14–35 years."] },
    ],
  },
  {
    slug: "cmw",
    code: "CMW",
    title: "Community Midwife",
    officialDuration: "18-month diploma program",
    summary: "PNMC’s Community Midwife diploma entry requirements and age range.",
    rules: [
      {
        heading: "Academic qualification",
        details: ["Matric (Arts or Science) with at least 40% marks."],
      },
      { heading: "Age limit", details: ["14–40 years."] },
    ],
    notes: [
      "PNMC lists this diploma as 18 months; the college course catalog currently advertises it as 2 years. Confirm the duration for your intake with the admissions office.",
    ],
  },
  {
    slug: "cna",
    code: "CNA",
    title: "Certified Nursing Assistant",
    officialDuration: "2-year diploma program",
    summary: "PNMC’s published academic options and applicant restrictions for the CNA diploma.",
    rules: [
      {
        heading: "Academic qualification — one of the following",
        details: [
          "FSc (Pre-Medical) with at least 45% marks, with Physics, Chemistry, and Biology as compulsory subjects;",
          "Matric (Science) with at least 45% marks, with Physics, Chemistry, and Biology as compulsory subjects; or",
          "Matric (Arts) with at least 50% marks, or FA with at least 50% marks.",
        ],
      },
      { heading: "Age limit", details: ["14–35 years."] },
      { heading: "Applicant eligibility", details: ["This program is for female applicants only."] },
    ],
    notes: [
      "PNMC lists CNA as a 2-year diploma and notes that it was formerly titled Licensed Practical Nurse (LPN). The college course card currently shows a 6-month certificate; confirm which course and duration apply to your intake with the admissions office.",
    ],
  },
];

export const PROGRAM_ELIGIBILITY_SLUG_BY_ID: Record<string, string> = {
  gbsn: "generic-bsn",
  "post-rn": "post-rn-bsn",
  lhv: "lhv",
  cmw: "cmw",
  cna: "cna",
};

export const REMAINING_OFFERINGS_WITHOUT_PNMC_CRITERIA = [
  {
    heading: "One Year Technician Certification",
    courses: [
      "Lab Technician",
      "Dispenser",
      "OT Technician",
      "ICU Technician",
      "Pediatric Technician",
      "NICU Technician",
      "Ultrasound Technician",
      "Emergency Medical Technician",
      "Health Technician (18 Months)",
    ],
  },
  {
    heading: "2 Years Technician Certification",
    courses: [
      "Imaging Radiology",
      "Diploma in ICU & Anesthesia",
      "Diploma in Dental Hygiene",
      "Diploma in Lab",
    ],
  },
  {
    heading: "Ultrasound Courses",
    courses: ["Ultrasound Course 6 Months", "Ultrasound Course 1 Years"],
  },
];

export const REMAINING_OFFERINGS_COUNT =
  REMAINING_OFFERINGS_WITHOUT_PNMC_CRITERIA.reduce(
    (total, group) => total + group.courses.length,
    0,
  );