/* eslint-disable @typescript-eslint/no-require-imports */

const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

const projectRoot = path.resolve(__dirname, "..");
const sourcePath = path.join(projectRoot, "src", "data", "college.ts");
const source = fs.readFileSync(sourcePath, "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020,
  },
}).outputText;
const sourceModule = { exports: {} };
new Function("exports", "require", "module", compiled)(
  sourceModule.exports,
  require,
  sourceModule
);

const {
  SITE_INFO,
  HERO_SLIDES,
  HERO_STATS,
  PROGRAMS,
  ACCREDITATIONS,
  CLINICAL_JOURNEY,
  FACULTY,
  EVENTS,
  NEWS_ARTICLES,
  CAMPUS_LANDMARKS,
} = sourceModule.exports;

const eligibilityPath = path.join(projectRoot, "src", "data", "eligibility.ts");
const eligibilitySource = fs.readFileSync(eligibilityPath, "utf8");
const eligibilityCompiled = ts.transpileModule(eligibilitySource, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020,
  },
}).outputText;
const eligibilityModule = { exports: {} };
new Function("exports", "require", "module", eligibilityCompiled)(
  eligibilityModule.exports,
  require,
  eligibilityModule
);
const { ELIGIBILITY_PROGRAMS, PNMC_ADMISSION_CRITERIA_URL, PNMC_CRITERIA_CHECKED } =
  eligibilityModule.exports;

const records = [];

function add(section, slug, title, content, sortOrder = 0) {
  records.push({ section, slug, title, content, is_published: true, sort_order: sortOrder });
}

function addItems(section, items, slugKey = "id") {
  items.forEach((item, index) => {
    const slug = String(item.slug ?? item[slugKey] ?? item.code ?? `item-${index + 1}`)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const title = item.title ?? item.name ?? item.label ?? item.shortTitle ?? item.phase ?? slug;
    add(section, slug, title, item, index + 1);
  });
}

function addSettings(section, title, content) {
  add(section, "settings", title, content);
}

function addCollectionMarker(section) {
  add(section, "collection-state", "Managed collection", { managed: true }, 1000000);
}

addSettings("site", "College details", SITE_INFO);
addCollectionMarker("site");

addItems("hero", HERO_SLIDES);
addSettings("hero", "Hero content & actions", {
  heading: "Compassion Guided by",
  highlightedHeading: "Clinical Science.",
  description:
    "British College of Nursing prepares the next generation of registered nurses, midwives, and clinical educators through high-fidelity simulation and unhurried bedside mentorship.",
  applyLabel: "Apply for 2027 Intake",
  applyProgram: "GBSN",
  exploreLabel: "Explore 5 Programs",
  exploreHref: "#courses",
  proofPoints: ["PNMC Approved", "DUHS Affiliated", "1,600+ Clinical Hours"],
});
addItems("hero_statistics", HERO_STATS, "label");
addCollectionMarker("hero_statistics");

addSettings("about", "About section copy & imagery", {
  badge: "About British College of Nursing",
  heading: "Where quiet rigor meets",
  highlightedHeading: "human care.",
  description:
    "Guided by our founding conviction that great healthcare begins with unhurried mentorship, British College of Nursing pairs diagnostic precision with steady, patient-centered empathy. In our sunlit simulation wards and teaching hospitals, we prepare the next generation of nursing leaders, clinical experts, and community caregivers.",
  mainImage: "/stitch/british_college_of_nursing/images/image_2.png",
  secondaryImage: "/stitch/british_college_of_nursing/images/image_1.png",
  heritageBadge: "EST. 1922",
  heritageText: "A century of nursing leadership",
  quote: "Great healthcare begins with unhurried mentorship.",
  quoteAttribution: "— BCN Founding Principle",
  primaryButton: "Explore Our Heritage",
  secondaryButton: "Meet Our Faculty",
});
addItems("about_principles", [
  {
    number: "01",
    title: "Rigour & Precision",
    description: "High-fidelity simulation training, evidence-based practice.",
  },
  {
    number: "02",
    title: "Human Empathy",
    description: "Patient-first clinical care and bedside presence.",
  },
  {
    number: "03",
    title: "Lifelong Mentorship",
    description: "Small-cohort learning guided by active nurse practitioners.",
  },
], "number");
addCollectionMarker("about_principles");
addItems("about_badges", [
  {
    value: "12 : 1",
    label: "Student-to-Faculty Ratio",
    detail: "Personalized, unhurried bedside mentorship from day one.",
  },
  {
    value: "98.4%",
    label: "First-Attempt NCLEX Pass Rate",
    detail: "A proven standard of academic and clinical excellence.",
  },
  {
    value: "14+",
    label: "Affiliated Teaching Hospitals",
    detail: "Clinical rotations across leading healthcare networks.",
  },
  {
    value: "100%",
    label: "Clinical Simulation Immersion",
    detail: "High-fidelity simulation wards and community outreach clinics.",
  },
], "label");
addCollectionMarker("about_badges");

addItems("programs", PROGRAMS);
addSettings("programs", "Program section copy & filters", {
  eyebrow: "Academic Programs · 5 Accredited Tracks",
  heading: "Offered Nursing",
  highlightedHeading: "Courses",
  description:
    "Transparent semester tuition, accredited clinical hours, and clear pathways from foundational bedside care to advanced nursing leadership.",
  categories: ["All Programs", "Degree", "Diploma", "Certificate & Fellowship"],
  applyButtonPrefix: "Apply for",
  eligibilityLinkLabel: "View PNMC eligibility criteria",
});

addItems("accreditations", ACCREDITATIONS);
addSettings("accreditations", "Accreditation section copy", {
  eyebrow: "Official Accreditations & Affiliations",
  heading: "Recognized, Affiliated, and",
  highlightedHeading: "Approved By",
  description:
    "Every degree, diploma, and clinical certification at British College of Nursing is officially approved and recognized by leading nursing, medical, and technical regulatory bodies.",
  filters: ["All", "Regulator", "University", "Clinical Partner"],
  trustMessage: "100% Nationally Recognized Credentials",
  licensingMessage: "Eligible for Hospital & International Licensing",
});

addItems("clinical_pathway", CLINICAL_JOURNEY, "step");
addSettings("clinical_pathway", "Clinical pathway section copy", {
  eyebrow: "The BCN Clinical Pathway",
  heading: "From First Lecture to",
  highlightedHeading: "Bedside Leadership",
  description:
    "Every student follows a structured four-stage clinical progression that bridges foundational sciences, high-fidelity simulation, and live hospital rotations.",
  actionLabel: "Download Curriculum",
});

addItems("admissions", [
  { code: "GBSN", name: "Bachelor of Science in Nursing", openSeats: 40, totalSeats: 180 },
  { code: "CMW", name: "Community Midwifery", openSeats: 31, totalSeats: 110 },
  { code: "CNA", name: "Certified Nursing Assistant", openSeats: 29, totalSeats: 90 },
  { code: "POST RN", name: "Post-RN BSN Completion", openSeats: 25, totalSeats: 70 },
], "code");
addSettings("admissions", "Admissions section copy", {
  eyebrow: "Spring 2027 Admissions",
  heading: "Seats Are Filling Fast",
  description:
    "Explore our four nursing and midwifery programs, compare available places, and apply for the path that suits you.",
  availablePlacesLabel: "places available",
  openPlacesLabel: "places still open",
  enrollmentLabel: "Enrollment open",
  applyButtonLabel: "Apply for this program",
  deadlinePrefix: "Apply by",
  deadlineDescription: "for priority scheduling and scholarship review.",
});

addItems("events", EVENTS);
addSettings("events", "Events page introduction", {
  eyebrow: "Academic & Clinical Calendar · 2026–2027",
  heading: "Campus Events & Symposia",
  description:
    "Explore past milestone recaps, live present-day workshops, and upcoming clinical ceremonies across British College of Nursing.",
  homeEyebrow: "Academic & Clinical Playbill · 2026–2027",
  homeHeading: "Upcoming Campus",
  homeHighlightedHeading: "Events",
  homeActionLabel: "Full Calendar",
  homeInteractionHint: "Hover or tap a card to pull an event from the pocket",
  moreButtonLabel: "View More British College of Nursing Events",
  emptyMessage: "No campus events are currently published.",
});

addItems("news", NEWS_ARTICLES);
addSettings("news", "News page introduction", {
  heading: "The BCN Chronicle",
  description:
    "Latest and archived dispatches covering campus infrastructure, hospital partnerships, merit scholarships, and clinical nursing milestones.",
  homeVolume: "Vol. XIV · Issue 08",
  homePublisher: "Campus Development Gazette",
  homeDate: "December 15, 2026",
  homeHeading: "The BCN",
  homeHighlightedHeading: "Chronicle",
  homeDescription:
    "Official dispatches on campus infrastructure, clinical partnerships, and nursing scholarships.",
  homeButtonLabel: "View All Dispatches",
  leadStoryLabel: "Lead Story",
  leadReadAction: "Read Full Story",
  secondaryReadAction: "Read Dispatch",
});

const facultyAccents = ["#E7D7D1", "#D8E4E4", "#E8E2D6", "#DED7E8"];
addItems("faculty", [
  ...FACULTY.slice(0, 3).map((member, index) => ({ ...member, accent: facultyAccents[index] })),
  {
    id: "faculty-placeholder",
    name: "Faculty Member 04",
    role: "Temporary profile · Replace before launch",
    image: FACULTY[1].image,
    accent: facultyAccents[3],
  },
]);
addSettings("faculty", "Faculty section heading", {
  heading: "British College of Nursing Faculty",
});

addItems("location", CAMPUS_LANDMARKS);
addSettings("location", "Campus location details", {
  eyebrow: "Campus & Directions",
  heading: "Find Us in the",
  highlightedHeading: "Medical District",
  description:
    "Located in the heart of the Medical District, steps away from our affiliated teaching hospitals and Nightingale Metro Station.",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d226.15226795453003!2d66.9683985!3d24.917203!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb315eddc92fa4f%3A0xd3fc425a6db1a41f!2sBritish%20college%20of%20nursing%20official!5e0!3m2!1sen!2s!4v1797937839070!5m2!1sen!2s",
  mapTitle: "Map showing British College of Nursing",
  tourButtonLabel: "Book Campus Tour",
});

const home = (anchor) => `/${anchor}`;
const courseLink = (label, slug) => ({
  label,
  ...(slug ? { href: `/admissions/eligibility/${slug}` } : {}),
});
addItems("navigation", [
  {
    key: "courses",
    label: "Courses",
    groups: [
      {
        title: "Degree",
        href: home("#courses"),
        items: [courseLink("GBSN 4 Years", "generic-bsn"), courseLink("Post RN 2 Years", "post-rn-bsn")],
      },
      {
        title: "Diploma",
        href: home("#courses"),
        items: [
          courseLink("Lady Health Visitors (LHV) 2 Years", "lhv"),
          courseLink("Community Midwifery (CMW) 2 Years", "cmw"),
          courseLink("Certified Nursing Assistant (CNA) 2 Years", "cna"),
        ],
      },
      {
        title: "Short Courses",
        href: home("#courses"),
        items: [],
        sections: [
          {
            title: "One Year Technician Certification",
            items: [
              "Lab Technician", "Dispenser", "OT Technician", "ICU Technician", "Pediatric Technician",
              "NICU Technician", "Ultrasound Technician", "Emergency Medical Technician", "Health Technician (18 Months)",
            ].map((label) => courseLink(label)),
          },
          {
            title: "2 Years Technician Certification",
            items: ["Imaging Radiology", "Diploma in ICU & Anesthesia", "Diploma in Dental Hygiene", "Diploma in Lab"]
              .map((label) => courseLink(label)),
          },
          {
            title: "Ultrasound Courses",
            items: ["Ultrasound Course 6 Months", "Ultrasound Course 1 Years"].map((label) => courseLink(label)),
          },
        ],
      },
    ],
  },
  {
    key: "studentAffairs",
    label: "Student Affairs",
    groups: [{
      title: "Student Support",
      items: [
        { label: "Programs & Curricula", href: home("#courses") },
        { label: "Sponsor Student", href: home("#admissions-counter") },
        { label: "Student Counseling", href: home("#faculty") },
        { label: "What Is Student Affairs", href: home("#about") },
      ],
    }],
  },
  {
    key: "qec",
    label: "QEC",
    groups: [{
      title: "Quality Enhancement Cell",
      items: [
        { label: "Committees", href: home("#accreditation") },
        { label: "QEC Mission Statement", href: home("#accreditation") },
        { label: "QEC Objectives", href: home("#accreditation") },
        { label: "QEC Quality Policy", href: home("#accreditation") },
      ],
    }],
  },
  {
    key: "more",
    label: "More",
    groups: [
      {
        title: "College",
        items: [
          { label: "About Our Mission", href: home("#about") },
          { label: "Accreditations", href: home("#accreditation") },
          { label: "Faculty Mentors", href: home("#faculty") },
          { label: "Campus & Directions", href: home("#location") },
        ],
      },
      { title: "News & Events", items: [{ label: "College News", href: "/news" }, { label: "Campus Events", href: "/events" }] },
      {
        title: "Admissions",
        items: [
          { label: "View Admissions", href: home("#admissions-counter") },
          { label: "Admission Eligibility", href: "/admissions/eligibility" },
        ],
      },
    ],
  },
], "key");
addSettings("navigation", "Navbar direct links", {
  directLinks: [
    { label: "Gallery", href: home("#events") },
    { label: "Articles Published", href: "/news" },
    { label: "E-Library", href: home("#courses") },
  ],
});

addSettings("footer", "Footer copy & links", {
  admissionsLabel: "Admissions Desk · 2027 Academic Year",
  headline: "Ready to step into clinical excellence?",
  primaryAction: "Start Application",
  secondaryAction: "Visit Open House",
  description:
    "Accredited nursing, midwifery, and clinical faculty education dedicated to compassionate bedside care and medical excellence.",
  approvalBadge: "PNMC Approved & DUHS Affiliated",
  academicHeading: "Academic Tracks",
  academicLinks: [
    { label: "GBSN (4-Year Degree) & Post-RN", href: "/#courses" },
    { label: "CNA & Community Midwifery (CMW)", href: "/#courses" },
    { label: "LHV & Nursing Programs", href: "/#courses" },
  ],
  collegeHeading: "College",
  collegeLinks: [
    { label: "Our Mission", href: "/#about" },
    { label: "Accreditations", href: "/#accreditation" },
    { label: "The BCN Chronicle", href: "/news" },
    { label: "Academic Calendar", href: "/events" },
  ],
  campusHeading: "Admissions & Campus",
  bottomLinks: [
    { label: "Accreditation", href: "/#accreditation" },
    { label: "News Archive", href: "/news" },
    { label: "Events Calendar", href: "/events" },
  ],
});

addItems("eligibility", ELIGIBILITY_PROGRAMS, "slug");
addSettings("eligibility", "Eligibility overview and source details", {
  eyebrow: "Admissions · Official Criteria",
  heading: "Find your",
  highlightedHeading: "entry path",
  description:
    "These summaries are based on the programs and requirements published by the Pakistan Nursing and Midwifery Council (PNMC). Choose a program to review its criteria, or check the list below for college courses not covered on PNMC’s admission-criteria page.",
  sourceChecked: PNMC_CRITERIA_CHECKED,
  sourceLabel: "Visit PNMC source",
  sourceUrl: PNMC_ADMISSION_CRITERIA_URL,
  remainingEyebrow: "Follow-up list",
  remainingHeading: "Courses without PNMC-published criteria here",
  remainingDescription:
    "These requested navbar courses are not listed on the PNMC admission-criteria page checked above, so they do not have eligibility pages yet. Share verified admission requirements for them and separate course pages can be created without assuming any criteria.",
  preRegistrationHeading: "PNMC pre-registration",
  preRegistrationDescription:
    "PNMC states that online pre-registration through PNMC-MIS is mandatory for all inducted students in the professional educational programs listed on its admission-criteria page.",
  officialSourcesHeading: "Official sources",
  officialSourcesDescription:
    "This page summarizes PNMC-published criteria; it is not a substitute for the current regulator notice or any additional college admission steps.",
  remainingOfferings: [
    {
      heading: "One Year Technician Certification",
      courses: [
        "Lab Technician", "Dispenser", "OT Technician", "ICU Technician", "Pediatric Technician",
        "NICU Technician", "Ultrasound Technician", "Emergency Medical Technician", "Health Technician (18 Months)",
      ],
    },
    {
      heading: "2 Years Technician Certification",
      courses: ["Imaging Radiology", "Diploma in ICU & Anesthesia", "Diploma in Dental Hygiene", "Diploma in Lab"],
    },
    { heading: "Ultrasound Courses", courses: ["Ultrasound Course 6 Months", "Ultrasound Course 1 Years"] },
  ],
});

const seenSlugs = new Set();
for (const record of records) {
  const key = `${record.section}:${record.slug}`;
  if (seenSlugs.has(key)) {
    throw new Error(`Duplicate website content key: ${key}`);
  }
  if (!record.title || !record.content || typeof record.content !== "object") {
    throw new Error(`Invalid website content record: ${key}`);
  }
  seenSlugs.add(key);
}

const outputPath = path.join(
  projectRoot,
  "backend",
  "database",
  "seeders",
  "data",
  "website-content.json"
);
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(records, null, 2)}\n`, "utf8");
console.log(`Exported ${records.length} website content records to ${path.relative(projectRoot, outputPath)}.`);