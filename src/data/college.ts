export interface HeroSlide {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  metric: string;
}

export interface Program {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  duration: string;
  category: "Degree" | "Diploma" | "Certificate & Fellowship";
  tuition: string;
  tuitionUnit: string;
  flagship?: boolean;
  highlights: string[];
  description: string;
  clinicalHours: string;
}

export interface Accreditation {
  id: string;
  badge: string;
  name: string;
  role: string;
  logo: string;
  type: "Regulator" | "University" | "Clinical Partner";
}

export interface ClinicalStage {
  step: string;
  phase: string;
  title: string;
  description: string;
  hours: string;
  image: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  credentials: string;
  role: string;
  experience: string;
  quote: string;
  focus: string;
  image: string;
  specialties: string[];
}

export interface CampusEvent {
  id: string;
  slug: string;
  number: string;
  date: string;
  shortDate: string;
  time: string;
  category: string;
  status: "present" | "upcoming" | "past";
  statusLabel: string;
  title: string;
  shortTitle: string;
  summary: string;
  venue: string;
  audience: string;
  host?: string;
  image: string;
  gallery: { image: string; caption: string; label: string }[];
  overview: string[];
  schedule: { time: string; title: string; detail: string }[];
  highlights: string[];
  blocks?: Record<string, unknown>[];
}

export interface NewsArticle {
  id: string;
  slug: string;
  category: "Infrastructure" | "Clinical Network" | "Endowment" | "Research" | "Campus Life";
  date: string;
  author: string;
  authorRole: string;
  authorImage: string;
  readTime: string;
  title: string;
  excerpt: string;
  leadStory?: boolean;
  archiveGroup: "latest" | "previous";
  image: string;
  photoCount: number;
  gallery: { image: string; caption: string; label: string }[];
  body: string[];
  pullQuote: string;
  highlights: string[];
  externalUrl?: string;
  description?: string;
  blocks?: Record<string, unknown>[];
}

export const SITE_INFO = {
  name: "British College of Nursing",
  shortName: "British College",
  motto: "We Dare To Care",
  crest: "/brand/bcn-crest.png",
  address: "420 Nightingale Crescent, Medical District",
  coordinates: "51.5074° N, 0.1278° W",
  email: "britishcon3@gmail.com",
  phone: "+92-333-2112575",
  whatsappNumber2: "+92-342-1436177",
  whatsappNumber3: "+92-336-9338888",
  hours: "Mon–Fri, 8:30 AM – 4:30 PM",
  intake: "Fall 2027 Nursing Admissions Open",
  priorityDeadline: "January 15, 2027",
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "campus",
    tag: "Campus & Community",
    title: "A Calm Sanctuary for Clinical Mastery",
    description:
      "Sunlit academic wings connected directly to our regional teaching hospital.",
    image: "/stitch/british_college_of_nursing/images/image_1.png",
    metric: "Sunlit Academic Wings",
  },
  {
    id: "simulation",
    tag: "Simulation Suites",
    title: "High-Fidelity Diagnostic Training",
    description:
      "Practice acute-care scenarios safely with real-time faculty feedback.",
    image: "/stitch/british_college_of_nursing/images/image_2.png",
    metric: "400+ Simulation Hours",
  },
  {
    id: "rotations",
    tag: "Bedside Rotations",
    title: "1,600+ Supervised Hospital Hours",
    description:
      "Collaborative patient rounds from your very first clinical semester.",
    image: "/stitch/british_college_of_nursing/images/image_3.png",
    metric: "14 Affiliated Hospitals",
  },
];

export const HERO_STATS = [
  { value: "98.4%", label: "Licensure & Board Pass Rate", detail: "First-attempt national benchmark" },
  { value: "12 : 1", label: "Faculty-to-Student Ratio", detail: "Unhurried bedside mentorship" },
  { value: "14+", label: "Affiliated Teaching Hospitals", detail: "Direct tertiary care rotations" },
];

export const PROGRAMS: Program[] = [
  {
    id: "gbsn",
    code: "GBSN",
    name: "Bachelor of Science in Nursing",
    subtitle: "Comprehensive RN licensure & clinical leadership",
    duration: "4-Year BSN Degree",
    category: "Degree",
    tuition: "$4,800",
    tuitionUnit: "Admission Fee",
    flagship: true,
    clinicalHours: "1,600+ clinical hours",
    description:
      "Our flagship four-year undergraduate degree preparing registered nurses with deep clinical reasoning, acute-care proficiency, and bedside leadership.",
    highlights: [
      "1,600+ clinical rotation hours across 14 hospital units",
      "ICU, pediatric, surgical & community health tracks",
      "Dedicated NCLEX & national board licensure prep",
    ],
  },
  {
    id: "cna",
    code: "CNA",
    name: "Certified Nursing Assistant",
    subtitle: "Essential bedside & patient care foundation",
    duration: "6-Month Certificate",
    category: "Certificate & Fellowship",
    tuition: "$1,450",
    tuitionUnit: "Admission Fee",
    clinicalHours: "240 ward hours",
    description:
      "An accelerated, hands-on clinical foundation designed for rapid entry into hospital wards and assisted care environments.",
    highlights: [
      "240 supervised clinical ward hours",
      "Vital signs, mobility & patient hygiene labs",
      "Direct hospital placement assistance",
    ],
  },
  {
    id: "cmw",
    code: "CMW",
    name: "Community Midwifery",
    subtitle: "Maternal, newborn & family wellness",
    duration: "2-Year Diploma",
    category: "Diploma",
    tuition: "$2,600",
    tuitionUnit: "Admission Fee",
    clinicalHours: "960 maternity hours",
    description:
      "Specialized maternal-fetal and neonatal training empowering compassionate midwives to lead urban and rural family wellness clinics.",
    highlights: [
      "Antenatal, delivery & neonatal care mastery",
      "Rural & urban maternity clinic rotations",
      "Merit scholarships available for qualifying cohorts",
    ],
  },
  {
    id: "post-rn",
    code: "POST RN",
    name: "Post-RN BSN Completion",
    subtitle: "Advancing licensed diploma nurses to BSN leadership",
    duration: "2-Year Degree",
    category: "Degree",
    tuition: "$3,900",
    tuitionUnit: "Admission Fee",
    clinicalHours: "800 leadership hours",
    description:
      "Degree completion track for licensed diploma nurses advancing into clinical leadership, nursing management, and evidence-based research.",
    highlights: [
      "Flexible clinical schedules for practicing nurses",
      "Evidence-based bedside research & capstone",
      "Eligible for £2.4M Merit Scholarship Fund",
    ],
  },
  {
    id: "lhv",
    code: "LHV",
    name: "Lady Health Visitor",
    subtitle: "Preventive maternal, child & community healthcare",
    duration: "2-Year Diploma",
    category: "Diploma",
    tuition: "$2,100",
    tuitionUnit: "Admission Fee",
    clinicalHours: "720 community hours",
    description:
      "Lady Health Visitor program focused on maternal, child, immunization, and preventive community healthcare across regional clinics.",
    highlights: [
      "Preventive & primary care clinic immersion",
      "Maternal nutrition & pediatric wellness modules",
      "Community health outreach placements",
    ],
  },
];

export const ACCREDITATIONS: Accreditation[] = [
  {
    id: "pnmc",
    badge: "Approved · PNMC",
    name: "Pakistan Nursing & Midwifery Council",
    role: "National Nursing & Midwifery Regulator",
    logo: "/brand/pnmc-seal.png",
    type: "Regulator",
  },
  {
    id: "duhs",
    badge: "Affiliated · DUHS",
    name: "Dow University of Health Sciences",
    role: "Degree-Awarding University Affiliation",
    logo: "/brand/duhs-crest.png",
    type: "University",
  },
  {
    id: "sneb",
    badge: "Recognized · SNEB",
    name: "Sindh Nurses Examination Board",
    role: "Provincial Nursing Examination Authority",
    logo: "/stitch/british_college_of_nursing/images/image_4.png",
    type: "Regulator",
  },
  {
    id: "gov-sindh",
    badge: "Recognized · Gov. Sindh",
    name: "Health Care Department Sindh",
    role: "Provincial Health & Regulatory Authority",
    logo: "/stitch/british_college_of_nursing/images/image_5.png",
    type: "Regulator",
  },
  {
    id: "smf",
    badge: "Approved · SMF",
    name: "Sindh Medical Faculty",
    role: "Allied Health & Clinical Accreditation",
    logo: "/stitch/british_college_of_nursing/images/image_6.png",
    type: "Regulator",
  },
  {
    id: "sbte",
    badge: "Registered · SBTE",
    name: "Sindh Board of Technical Education",
    role: "Technical & Vocational Diploma Board",
    logo: "/stitch/british_college_of_nursing/images/image_7.png",
    type: "Regulator",
  },
  {
    id: "chk",
    badge: "Clinical Partner · CHK",
    name: "Dr. Ruth K.M. Pfau Civil Hospital Karachi",
    role: "Teaching Hospital & Ward Rotations",
    logo: "/stitch/british_college_of_nursing/images/image_8.png",
    type: "Clinical Partner",
  },
  {
    id: "jpgmc",
    badge: "Clinical Partner · JPGMC",
    name: "Jinnah Post Graduate Medical Centre",
    role: "Tertiary Care Clinical Training Centre",
    logo: "/stitch/british_college_of_nursing/images/image_9.png",
    type: "Clinical Partner",
  },
];

export const CLINICAL_JOURNEY: ClinicalStage[] = [
  {
    step: "01",
    phase: "Semester 1–2",
    title: "Foundational Sciences & Empathy",
    description:
      "Master anatomy, physiology, microbiology, and patient-centered communication inside sunlit seminar studios with a 12:1 mentor ratio.",
    hours: "280 Lab Hours",
    image: "/stitch/british_college_of_nursing/images/image_1.png",
  },
  {
    step: "02",
    phase: "Semester 3–4",
    title: "Nightingale Simulation Annex",
    description:
      "Rehearse neonatal resuscitation, ICU arrhythmia triage, and maternal emergencies on wireless telemetry mannequins before entering live wards.",
    hours: "400+ Sim Hours",
    image: "/stitch/british_college_of_nursing/images/image_2.png",
  },
  {
    step: "03",
    phase: "Semester 5–7",
    title: "Affiliated Hospital Rotations",
    description:
      "Rotate through ICU, surgical, pediatric, and community maternity units across 14+ partner hospitals alongside dedicated preceptors.",
    hours: "1,600+ Ward Hours",
    image: "/stitch/british_college_of_nursing/images/image_3.png",
  },
  {
    step: "04",
    phase: "Semester 8 & Beyond",
    title: "Licensure & Clinical Leadership",
    description:
      "Graduate prepared for national board exams and international licensing with a 98.4% first-attempt pass rate and 94% 30-day placement.",
    hours: "98.4% Pass Rate",
    image: "/stitch/british_college_of_nursing_events/images/image_5.png",
  },
];

export const FACULTY: FacultyMember[] = [
  {
    id: "eleanor-vance",
    name: "Dr. Eleanor Vance",
    credentials: "PhD, RN",
    role: "Dean of Clinical Studies & Professor of Maternal Health",
    experience: "18+ Yrs Clinical Leadership",
    quote:
      "At British College of Nursing, we train nurses who never have to choose between clinical speed and human presence — every bedside decision is anchored in science and empathy.",
    focus:
      "Oversees GBSN curriculum accreditation, hospital preceptorships, and maternal-fetal clinical research.",
    image: "/stitch/british_college_of_nursing/images/image_11.png",
    specialties: ["Maternal-Fetal Health", "Curriculum Accreditation", "Clinical Ethics"],
  },
  {
    id: "tariq-al-mansoor",
    name: "Prof. Tariq Al-Mansoor",
    credentials: "MSN, CCRN",
    role: "Chair of Critical Care & Acute Simulation",
    experience: "15+ Yrs ICU & Trauma Practice",
    quote:
      "Calm under pressure is not a personality trait — it is built through hundreds of structured, debriefed simulation hours where every second counts.",
    focus:
      "Leads the Critical Care Telemetry Lab, ICU triage protocols, and Post-RN acute-care clinical residencies.",
    image: "/stitch/british_college_of_nursing/images/image_12.png",
    specialties: ["Critical Care Triage", "Telemetry Simulation", "Acute Trauma"],
  },
  {
    id: "hannah-sterling",
    name: "Dr. Hannah Sterling",
    credentials: "DNP, CNM",
    role: "Director of Community Midwifery & Neonatal Care",
    experience: "14+ Yrs Maternal Outreach",
    quote:
      "A skilled midwife transforms an entire community. Our students learn to bring hospital-grade neonatal vigilance into every family clinic.",
    focus:
      "Directs the CMW and LHV pathways, rural teaching clinic partnerships, and neonatal sepsis screening research.",
    image: "/stitch/british_college_of_nursing/images/image_13.png",
    specialties: ["Community Midwifery", "Neonatal Resuscitation", "Rural Outreach"],
  },
];

export const EVENTS: CampusEvent[] = [
  {
    id: "1",
    slug: "white-coat-ceremony",
    number: "01",
    date: "January 22, 2027",
    shortDate: "Jan 22 · Ceremony",
    time: "10:00 AM – 1:30 PM",
    category: "Ceremony",
    status: "upcoming",
    statusLabel: "Upcoming",
    title: "Spring 2027 White Coat & Pinning Ceremony",
    shortTitle: "White Coat & Pinning",
    summary:
      "Incoming GBSN and CMW cohorts receive their clinical coats and nursing pins in the presence of hospital preceptors, faculty mentors, and families.",
    venue: "BCN Main Auditorium",
    audience: "Open to Students, Faculty & Families",
    host: "Dr. Eleanor Vance, PhD, RN",
    image: "/stitch/british_college_of_nursing/images/image_10.png",
    gallery: [
      {
        image: "/stitch/british_college_of_nursing/images/image_10.png",
        caption: "Dean of Clinical Studies presenting clinical coats to incoming nursing students.",
        label: "1. Main Stage",
      },
      {
        image: "/stitch/british_college_of_nursing/images/image_1.png",
        caption: "Incoming GBSN and CMW cohorts gathering in the sunlit campus courtyard.",
        label: "2. Incoming Cohort",
      },
      {
        image: "/stitch/british_college_of_nursing_events/images/image_5.png",
        caption: "Hospital preceptors, faculty mentors, and families celebrating clinical milestones.",
        label: "3. Faculty & Guests",
      },
    ],
    overview: [
      "The Spring 2027 White Coat & Pinning Ceremony marks the formal transition of incoming GBSN and Community Midwifery students from foundational classroom theory into supervised clinical practice.",
      "Each student is robed by their assigned hospital preceptor before reciting the Nightingale Pledge alongside Dean Dr. Eleanor Vance and Chair of Critical Care Prof. Tariq Al-Mansoor.",
    ],
    schedule: [
      {
        time: "10:00 AM",
        title: "Academic Procession & Opening Address",
        detail: "Welcome remarks by Dr. Eleanor Vance on clinical empathy and bedside rigor.",
      },
      {
        time: "10:45 AM",
        title: "White Coat Robing & Pinning",
        detail: "Hospital preceptors present coats and nursing pins to each student on stage.",
      },
      {
        time: "12:15 PM",
        title: "Nightingale Pledge & Family Reception",
        detail: "Cohort recitation followed by guided tours of the Nightingale Simulation Annex.",
      },
    ],
    highlights: [
      "Keynote by Dr. Eleanor Vance, PhD, RN",
      "Live Simulation Wing tours for families",
      "Complimentary visitor parking at Gate B",
    ],
  },
  {
    id: "2",
    slug: "icu-triage-workshop",
    number: "02",
    date: "December 17, 2026",
    shortDate: "Dec 17 · Live Lab",
    time: "9:00 AM – 4:00 PM",
    category: "Workshop",
    status: "present",
    statusLabel: "Present · Happening Today",
    title: "Critical Care & ICU Triage Simulation Workshop",
    shortTitle: "Critical Care & ICU Triage Lab",
    summary:
      "Live intensive emergency response drills underway in Simulation Wing B with high-fidelity telemetry monitors, rapid-assessment protocols, and faculty debriefing.",
    venue: "Simulation Wing B",
    audience: "Senior GBSN, Post-RN & Clinical Preceptors",
    host: "Prof. Tariq Al-Mansoor",
    image: "/stitch/british_college_of_nursing_events/images/image_1.png",
    gallery: [
      {
        image: "/stitch/british_college_of_nursing_events/images/image_1.png",
        caption: "Live ICU airway and telemetry response simulation inside Simulation Wing B.",
        label: "1. ICU Bay",
      },
      {
        image: "/stitch/british_college_of_nursing/images/image_2.png",
        caption: "Real-time vital-sign debriefing led by critical care faculty.",
        label: "2. Telemetry Console",
      },
      {
        image: "/stitch/british_college_of_nursing/images/image_3.png",
        caption: "Team handoff drills preparing cohorts for tertiary trauma rotations.",
        label: "3. Team Handoff",
      },
    ],
    overview: [
      "This full-day clinical intensive immerses senior nursing cohorts in high-acuity emergency triage, arrhythmia recognition, and rapid-response airway management.",
      "Led by Prof. Tariq Al-Mansoor and ICU preceptors from our affiliated teaching hospitals, every drill concludes with structured video-assisted debriefing.",
    ],
    schedule: [
      {
        time: "09:00 AM",
        title: "Rapid Assessment & Telemetry Briefing",
        detail: "Review of acute respiratory and cardiac deterioration triggers.",
      },
      {
        time: "11:00 AM",
        title: "Multi-Bed Code Blue Simulations",
        detail: "Rotating 4-student clinical teams respond to live mannequin telemetry shifts.",
      },
      {
        time: "02:30 PM",
        title: "Structured Faculty Debrief & Certification",
        detail: "Individual competency feedback and acute-care readiness sign-off.",
      },
    ],
    highlights: [
      "16 live hospital-grade ICU telemetry monitors",
      "Direct coaching from Prof. Tariq Al-Mansoor",
      "Counts toward 8 acute-care simulation credit hours",
    ],
  },
  {
    id: "3",
    slug: "community-health-camp",
    number: "03",
    date: "February 06, 2027",
    shortDate: "Feb 06 · Outreach",
    time: "8:30 AM – 3:00 PM",
    category: "Outreach",
    status: "upcoming",
    statusLabel: "Upcoming",
    title: "Community Wellness & Health Screening Camp",
    shortTitle: "Community Wellness & Health Camp",
    summary:
      "120 senior nursing and LHV volunteers partner with regional physicians to provide free maternal health, blood-pressure, and glucose screenings.",
    venue: "Civic Pavilion",
    audience: "Open to Local Community & Volunteers",
    host: "Dr. Hannah Sterling, DNP, CNM",
    image: "/stitch/british_college_of_nursing_events/images/image_3.png",
    gallery: [
      {
        image: "/stitch/british_college_of_nursing_events/images/image_3.png",
        caption: "Nursing and LHV volunteers conducting community preventive wellness checks.",
        label: "1. Screening Pavilion",
      },
      {
        image: "/stitch/british_college_of_nursing/images/image_1.png",
        caption: "Volunteer cohort departure from the Medical District campus.",
        label: "2. Student Volunteers",
      },
    ],
    overview: [
      "Bringing preventive care directly to underserved neighborhoods, our annual Community Wellness Camp pairs 120 senior GBSN, CMW, and LHV students with community physicians.",
      "Families receive complimentary maternal consultations, blood-pressure and diabetes screenings, pediatric nutrition counseling, and hospital referral pathways.",
    ],
    schedule: [
      {
        time: "08:30 AM",
        title: "Clinical Station Setup & Volunteer Briefing",
        detail: "Triage, maternal wellness, and vitals booths open at Civic Pavilion.",
      },
      {
        time: "10:00 AM",
        title: "Public Health Screenings & Maternal Consults",
        detail: "Supervised student consultations with on-site clinical faculty.",
      },
      {
        time: "02:00 PM",
        title: "Community Health Education Forum",
        detail: "Preventive hygiene, nutrition, and early-warning maternal care talks.",
      },
    ],
    highlights: [
      "Free blood pressure, glucose & antenatal checks",
      "120+ supervised BCN student volunteers",
      "Partnership with 4 regional community clinics",
    ],
  },
  {
    id: "4",
    slug: "simulation-open-house",
    number: "04",
    date: "February 18, 2027",
    shortDate: "Feb 18 · Open House",
    time: "1:00 PM – 5:00 PM",
    category: "Open House",
    status: "upcoming",
    statusLabel: "Upcoming",
    title: "Nightingale Simulation Annex Open House",
    shortTitle: "Simulation Annex Open House",
    summary:
      "Guided tours of our new three-story maternal and neonatal delivery suites, plus live Q&A with admissions advisors and faculty mentors.",
    venue: "Nightingale Simulation Annex",
    audience: "Prospective 2027 Applicants & Families",
    host: "Office of Admissions",
    image: "/stitch/british_college_of_nursing/images/image_2.png",
    gallery: [
      {
        image: "/stitch/british_college_of_nursing/images/image_2.png",
        caption: "Inside the sunlit maternal and neonatal simulation wing.",
        label: "1. Delivery Suites",
      },
      {
        image: "/stitch/british_college_of_nursing/images/image_1.png",
        caption: "Campus courtyard and main Health Sciences entrance.",
        label: "2. Main Campus",
      },
    ],
    overview: [
      "Experience the newest clinical training facility in the region firsthand. Prospective students and families can walk through twelve high-fidelity delivery suites, pediatric triage bays, and glass-walled faculty control rooms.",
      "Admissions advisors will be available on-site to review transcripts, discuss merit scholarships, and assist with Spring/Fall 2027 applications.",
    ],
    schedule: [
      {
        time: "01:00 PM",
        title: "Welcome & Campus Overview",
        detail: "Meet current GBSN and CMW student ambassadors in the Atrium.",
      },
      {
        time: "02:00 PM",
        title: "Live Simulation Demonstrations",
        detail: "Watch faculty demonstrate wireless neonatal & acute-care mannequins.",
      },
      {
        time: "03:30 PM",
        title: "Admissions & Scholarship Q&A",
        detail: "One-on-one consultations on tuition, aid, and clinical pathways.",
      },
    ],
    highlights: [
      "Tour all 12 new maternal & neonatal suites",
      "On-site admissions & scholarship counseling",
      "Meet faculty mentors and student ambassadors",
    ],
  },
  {
    id: "5",
    slug: "convocation-gala-2026",
    number: "05",
    date: "December 14, 2026",
    shortDate: "Dec 14 · Convocation",
    time: "4:00 PM – 8:30 PM",
    category: "Convocation",
    status: "past",
    statusLabel: "Past · Completed",
    title: "Annual Convocation & Nursing Gala 2026",
    shortTitle: "Annual Convocation & Gala",
    summary:
      "310 graduating nurses, midwives, and faculty fellows crossed the Heritage Courtyard stage and celebrated clinical honors.",
    venue: "Heritage Courtyard",
    audience: "Graduating Class of 2026, Alumni & Families",
    host: "Board of Trustees",
    image: "/stitch/british_college_of_nursing_events/images/image_5.png",
    gallery: [
      {
        image: "/stitch/british_college_of_nursing_events/images/image_5.png",
        caption: "Class of 2026 graduates celebrating clinical distinction in Heritage Courtyard.",
        label: "1. Convocation Stage",
      },
      {
        image: "/stitch/british_college_of_nursing/images/image_10.png",
        caption: "Presentation of gold medals for clinical bedside excellence.",
        label: "2. Honors & Medals",
      },
    ],
    overview: [
      "British College of Nursing proudly conferred degrees, diplomas, and fellowships upon 310 graduating healthcare professionals during the 2026 Annual Convocation.",
      "Chief Nursing Officers from fourteen partner hospitals joined families in recognizing graduates who achieved a 98.4% board licensure pass rate.",
    ],
    schedule: [
      {
        time: "04:00 PM",
        title: "Academic Procession & Conferral of Degrees",
        detail: "Presentation of GBSN, Post-RN, CMW, and Faculty Fellowship honors.",
      },
      {
        time: "06:00 PM",
        title: "Nightingale Clinical Excellence Awards",
        detail: "Gold medals awarded for highest clinical preceptorship distinction.",
      },
      {
        time: "07:00 PM",
        title: "Alumni & Family Courtyard Gala",
        detail: "Evening reception welcoming graduates into the BCN Alumni Network.",
      },
    ],
    highlights: [
      "310 newly graduated nurses & midwives",
      "94% hospital placement within 30 days",
      "18 Clinical Distinction gold medals conferred",
    ],
  },
  {
    id: "6",
    slug: "research-symposium-2026",
    number: "06",
    date: "November 19, 2026",
    shortDate: "Nov 19 · Symposium",
    time: "9:30 AM – 4:00 PM",
    category: "Symposium",
    status: "past",
    statusLabel: "Past · Completed",
    title: "Clinical Nursing Research Symposium",
    shortTitle: "Clinical Research Symposium",
    summary:
      "24 Post-RN and GBSN scholars presented evidence-based bedside care studies evaluated by regional chief nursing officers.",
    venue: "Innovation Hall",
    audience: "Faculty, Researchers & Clinical Partners",
    host: "Office of Clinical Research",
    image: "/stitch/british_college_of_nursing_events/images/image_6.png",
    gallery: [
      {
        image: "/stitch/british_college_of_nursing_events/images/image_6.png",
        caption: "Student scholars presenting neonatal and acute-care research posters.",
        label: "1. Research Hall",
      },
      {
        image: "/stitch/british_college_of_nursing/images/image_3.png",
        caption: "Bedside protocol validation findings shared with hospital leaders.",
        label: "2. Panel Review",
      },
    ],
    overview: [
      "Twenty-four undergraduate and Post-RN scholars showcased original clinical research spanning neonatal sepsis triage, ICU delirium prevention, and rural maternal continuity of care.",
      "Three winning protocols were selected for pilot implementation across affiliated regional teaching hospitals in 2027.",
    ],
    schedule: [
      {
        time: "09:30 AM",
        title: "Keynote: Evidence-Based Bedside Innovation",
        detail: "Opening lecture by regional Chief Nursing Officers.",
      },
      {
        time: "11:00 AM",
        title: "Scholar Poster & Oral Presentations",
        detail: "24 peer-reviewed nursing studies across four clinical tracks.",
      },
      {
        time: "03:00 PM",
        title: "Research Grant Awards",
        detail: "Announcement of funded 2027 hospital pilot studies.",
      },
    ],
    highlights: [
      "24 peer-reviewed student & faculty studies",
      "Evaluated by regional Chief Nursing Officers",
      "3 protocols adopted for 2027 hospital pilots",
    ],
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "1",
    slug: "simulation-wing-2027",
    category: "Infrastructure",
    date: "December 15, 2026",
    author: "Dr. Claire Vance",
    authorRole: "Dean of Clinical Studies",
    authorImage: "/stitch/british_college_of_nursing/images/image_11.png",
    readTime: "4 min read",
    title: "New Maternal & Neonatal Simulation Wing Opens Ahead of 2027 Intake",
    excerpt:
      "British College of Nursing has officially commissioned its three-story Nightingale Simulation Annex, adding twelve high-fidelity delivery suites, pediatric triage bays, and telemetry debriefing rooms for GBSN and CMW cohorts.",
    leadStory: true,
    archiveGroup: "latest",
    image: "/stitch/british_college_of_nursing/images/image_2.png",
    photoCount: 4,
    gallery: [
      {
        image: "/stitch/british_college_of_nursing/images/image_2.png",
        caption: "Main clinical simulation bay inside the newly commissioned three-story Nightingale Annex.",
        label: "1. Simulation Suites",
      },
      {
        image: "/stitch/british_college_of_nursing/images/image_3.png",
        caption: "Dedicated maternal and neonatal care bays designed for realistic clinical handoffs.",
        label: "2. Maternal Care Bay",
      },
      {
        image: "/stitch/british_college_of_nursing_events/images/image_1.png",
        caption: "Glass-walled telemetry debriefing rooms for real-time faculty coaching.",
        label: "3. Telemetry Debrief",
      },
      {
        image: "/stitch/british_college_of_nursing/images/image_1.png",
        caption: "Incoming GBSN and CMW cohorts outside the sunlit Health Sciences entrance.",
        label: "4. GBSN & CMW Cohort",
      },
    ],
    body: [
      "British College of Nursing has officially commissioned its three-story Nightingale Simulation Annex, marking the largest clinical infrastructure expansion in the college's history. Designed in collaboration with senior obstetricians, neonatal intensive care specialists, and nursing preceptors, the wing adds twelve high-fidelity delivery suites, six pediatric triage bays, and dedicated telemetry debriefing rooms.",
      "Built with natural daylighting, acoustic isolation, and hospital-grade central oxygen and suction lines, the facility mirrors the exact layout of our affiliated regional teaching hospitals. Every incoming GBSN, CMW, and Post-RN student will now complete more than 400 supervised simulation hours before stepping onto live inpatient wards.",
      "Each simulation suite is equipped with wireless vital-sign mannequins capable of replicating postpartum hemorrhage, neonatal resuscitation, and acute respiratory distress in real time. Faculty instructors observe from adjacent glass-walled control rooms, pausing scenarios for structured bedside debriefings.",
      "Tours of the Nightingale Simulation Annex are open to prospective Spring 2027 applicants every Tuesday and Thursday afternoon through the Admissions Desk.",
    ],
    pullQuote:
      "When students practice complex neonatal and maternal emergencies in a calm, realistic setting, they enter hospital wards with steady hands and unshakeable clinical judgment.",
    highlights: [
      "12 high-fidelity maternal & neonatal delivery suites",
      "400+ supervised simulation hours per student",
      "Operational for Spring 2027 GBSN & CMW intake",
    ],
  },
  {
    id: "2",
    slug: "rural-hospital-network",
    category: "Clinical Network",
    date: "December 08, 2026",
    author: "Office of Clinical Placements",
    authorRole: "Hospital Partnerships Division",
    authorImage: "/stitch/british_college_of_nursing/images/image_13.png",
    readTime: "3 min read",
    title: "College Expands Rural Teaching Hospital Network to 18 Partner Clinics",
    excerpt:
      "Four regional community health centers have joined the college's clinical rotation roster, creating dedicated maternity, primary-care, and preventive outreach placements for LHV, CMW, and Nursing Diploma students.",
    archiveGroup: "latest",
    image: "/stitch/british_college_of_nursing/images/image_3.png",
    photoCount: 3,
    gallery: [
      {
        image: "/stitch/british_college_of_nursing/images/image_3.png",
        caption: "Bedside clinical rounds with hospital preceptors across partner clinics.",
        label: "1. Partner Rounds",
      },
      {
        image: "/stitch/british_college_of_nursing_events/images/image_3.png",
        caption: "Community maternal and preventive outreach rotations.",
        label: "2. Community Outreach",
      },
      {
        image: "/stitch/british_college_of_nursing/images/image_1.png",
        caption: "Students preparing for regional teaching placements.",
        label: "3. Clinical Cohorts",
      },
    ],
    body: [
      "British College of Nursing has signed formal clinical training memoranda with four additional regional community health centers, expanding its affiliated clinical network to 18 hospitals and teaching clinics.",
      "The expansion creates dedicated semester placements in rural maternity care, immunization outreach, and family primary care for Community Midwifery (CMW), Lady Health Visitor (LHV), and General Nursing Diploma cohorts.",
      "Students placed at rural partner clinics receive full transport support, on-site preceptor supervision, and structured clinical logbooks aligned with national regulatory competencies.",
    ],
    pullQuote:
      "True nursing excellence belongs in every community — not only in metropolitan tertiary centers, but in the regional clinics where families need skilled care most.",
    highlights: [
      "18 total affiliated teaching hospitals & clinics",
      "Dedicated maternal & preventive care placements",
      "Full preceptor supervision & student transport",
    ],
  },
  {
    id: "3",
    slug: "merit-scholarship-endowment",
    category: "Endowment",
    date: "November 29, 2026",
    author: "Board of Trustees Dispatch",
    authorRole: "Institutional Advancement",
    authorImage: "/stitch/british_college_of_nursing/images/image_11.png",
    readTime: "3 min read",
    title: "£2.4M Merit Scholarship Fund Established for Post-RN & Faculty Fellows",
    excerpt:
      "Supported by alumni healthcare leaders, the new endowment will underwrite 60% of semester tuition for licensed nurses pursuing Post-RN degree completion or joining the one-year Nursing Faculty Fellowship.",
    archiveGroup: "latest",
    image: "/stitch/british_college_of_nursing_events/images/image_5.png",
    photoCount: 3,
    gallery: [
      {
        image: "/stitch/british_college_of_nursing_events/images/image_5.png",
        caption: "Alumni leaders and graduating fellows celebrating the new scholarship endowment.",
        label: "1. Scholarship Launch",
      },
      {
        image: "/stitch/british_college_of_nursing/images/image_10.png",
        caption: "Merit awardees recognized during the annual academic ceremony.",
        label: "2. Academic Honors",
      },
      {
        image: "/stitch/british_college_of_nursing/images/image_1.png",
        caption: "BCN Health Sciences Center campus.",
        label: "3. BCN Campus",
      },
    ],
    body: [
      "A coalition of alumni chief nursing officers and healthcare philanthropists has established a £2.4 million Merit Scholarship Endowment at British College of Nursing.",
      "Beginning with the Spring 2027 intake, the fund will underwrite up to 60% of semester tuition for practicing diploma nurses enrolling in the Post-RN BSN track and experienced clinicians entering the one-year Nursing Faculty Fellowship.",
      "By removing financial barriers for bedside nurses transitioning into leadership and teaching, the endowment directly strengthens the next decade of clinical instruction.",
    ],
    pullQuote:
      "Investing in nurse educators multiplies compassionate care across thousands of future patients.",
    highlights: [
      "£2.4M permanent merit scholarship endowment",
      "Covers up to 60% of Post-RN & Fellowship tuition",
      "Automatic consideration for priority 2027 applicants",
    ],
  },
  {
    id: "4",
    slug: "neonatal-sepsis-grant",
    category: "Research",
    date: "September 14, 2026",
    author: "Dr. Hannah Sterling",
    authorRole: "Director of Midwifery",
    authorImage: "/stitch/british_college_of_nursing/images/image_13.png",
    readTime: "4 min read",
    title: "GBSN Scholars Awarded National Grant for Neonatal Sepsis Screening Protocol",
    excerpt:
      "A student-faculty research team published bedside triage guidelines now adopted across six regional maternity wards.",
    archiveGroup: "previous",
    image: "/stitch/british_college_of_nursing_events/images/image_6.png",
    photoCount: 3,
    gallery: [
      {
        image: "/stitch/british_college_of_nursing_events/images/image_6.png",
        caption: "GBSN scholars presenting the neonatal triage protocol at Innovation Hall.",
        label: "1. Research Presentation",
      },
      {
        image: "/stitch/british_college_of_nursing/images/image_2.png",
        caption: "Simulation validation of early-warning neonatal checklists.",
        label: "2. Lab Validation",
      },
    ],
    body: [
      "A collaborative team of fourth-year GBSN scholars and midwifery faculty has been awarded a national clinical research grant for their rapid bedside neonatal sepsis screening checklist.",
      "Validated across more than 1,200 simulated and supervised maternity assessments, the protocol reduces early-warning recognition time by 38% and has already been adopted by six partner maternity wards.",
    ],
    pullQuote:
      "Undergraduate nurses who learn to question, measure, and refine bedside checklists save lives from their very first shift.",
    highlights: [
      "38% faster early-warning neonatal recognition",
      "Adopted across 6 regional maternity wards",
      "Co-authored by 5 final-year GBSN scholars",
    ],
  },
  {
    id: "5",
    slug: "icu-telemetry-upgrade",
    category: "Infrastructure",
    date: "June 22, 2026",
    author: "Prof. Tariq Al-Mansoor",
    authorRole: "Chair of Critical Care",
    authorImage: "/stitch/british_college_of_nursing/images/image_12.png",
    readTime: "3 min read",
    title: "Critical Care Telemetry Lab Upgraded with 16 Real-Time ICU Patient Monitors",
    excerpt:
      "Students in Post-RN and GBSN acute-care tracks now practice emergency arrhythmia response on live hospital-grade consoles.",
    archiveGroup: "previous",
    image: "/stitch/british_college_of_nursing_events/images/image_1.png",
    photoCount: 3,
    gallery: [
      {
        image: "/stitch/british_college_of_nursing_events/images/image_1.png",
        caption: "Students training on newly installed hospital-grade ICU telemetry consoles.",
        label: "1. ICU Telemetry Bay",
      },
      {
        image: "/stitch/british_college_of_nursing/images/image_2.png",
        caption: "Faculty debriefing arrhythmia response drills.",
        label: "2. Faculty Coaching",
      },
    ],
    body: [
      "Simulation Wing B has completed a major technology upgrade, installing sixteen hospital-grade multi-parameter ICU patient monitors synchronized with central nursing station displays.",
      "Students in acute-care and Post-RN rotations now manage simultaneous patient alarms, waveform interpretation, and rapid escalation protocols identical to tertiary intensive care units.",
    ],
    pullQuote:
      "Familiarity with real ICU telemetry eliminates hesitation when seconds matter most at the bedside.",
    highlights: [
      "16 synchronized hospital-grade ICU consoles",
      "Central station alarm & waveform simulation",
      "Integrated into GBSN Year 3–4 & Post-RN labs",
    ],
  },
  {
    id: "6",
    slug: "licensure-pass-record",
    category: "Campus Life",
    date: "February 11, 2026",
    author: "Office of the Registrar",
    authorRole: "Academic Outcomes",
    authorImage: "/stitch/british_college_of_nursing/images/image_11.png",
    readTime: "3 min read",
    title: "Class of 2025 Achieves Record 98.4% First-Attempt Licensure Pass Rate",
    excerpt:
      "Every graduating GBSN and CMW cohort surpassed national clinical benchmarks, with 94% placed in partner hospitals within 30 days.",
    archiveGroup: "previous",
    image: "/stitch/british_college_of_nursing/images/image_1.png",
    photoCount: 3,
    gallery: [
      {
        image: "/stitch/british_college_of_nursing/images/image_1.png",
        caption: "Class of 2025 graduates walking outside the Health Sciences Center.",
        label: "1. Graduating Cohort",
      },
      {
        image: "/stitch/british_college_of_nursing_events/images/image_5.png",
        caption: "Celebrating record licensure outcomes at Convocation.",
        label: "2. Honors Ceremony",
      },
    ],
    body: [
      "British College of Nursing has recorded an institutional milestone: 98.4% of Class of 2025 GBSN and CMW graduates passed their national nursing and midwifery licensure examinations on the first attempt.",
      "Within 30 days of licensure, 94% of graduates accepted full-time clinical appointments across our affiliated tertiary hospitals, maternal health clinics, and international healthcare networks.",
    ],
    pullQuote:
      "Consistent clinical mentorship and early simulation mastery are the quiet engines behind every board exam success.",
    highlights: [
      "98.4% first-attempt licensure pass rate",
      "94% hospital placement within 30 days",
      "Top decile across national clinical benchmarks",
    ],
  },
];

export const CAMPUS_LANDMARKS = [
  {
    id: "metro",
    name: "Nightingale Metro",
    distance: "5 min walk · Gate A",
    detail: "Direct rapid transit access via Medical District Line, Exit 2.",
  },
  {
    id: "hospital",
    name: "City Teaching Hospital",
    distance: "3 min walk · Skybridge",
    detail: "Climate-controlled clinical skybridge linking Simulation Wing B directly to inpatient wards.",
  },
  {
    id: "parking",
    name: "Clinical Visitor Parking",
    distance: "240 bays · Gate B",
    detail: "Complimentary 3-hour parking for prospective applicants, families, and visiting preceptors.",
  },
];

export function getEventByParam(param: string): CampusEvent {
  return (
    EVENTS.find((e) => e.slug === param || e.id === param) ?? EVENTS[0]
  );
}

export function getArticleByParam(param: string): NewsArticle {
  return (
    NEWS_ARTICLES.find((a) => a.slug === param || a.id === param) ??
    NEWS_ARTICLES[0]
  );
}
