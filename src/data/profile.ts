import railSpur from "@/assets/project-railspur.webp";
import highway from "@/assets/project-highway.webp";
import rob from "@/assets/project-rob.webp";
import power from "@/assets/project-power.webp";
import township from "@/assets/project-township.webp";
import profilePortrait from "@/assets/farhat-portrait.jpg.asset.json";
import resumeAsset from "@/assets/resume.pdf.asset.json";

export const profile = {
  name: "Farhat Tyagi",
  roleLine: "Lead Project Planner | Project Controls | PMO Leadership",
  positioning:
    "Project Controls & Infrastructure Planning Professional Delivering Clarity, Control and Predictability to Complex Projects.",
  intro:
    "Project Management and Project Controls professional with 10+ years of experience delivering complex, large-scale infrastructure projects across railways, highways, tunnels, expressways, bridges, utilities, high-rise buildings, residential developments, mining infrastructure, thermal power plants and heavy civil structures. Currently Lead Project Planner on the Simandou Simfer Rail Spur Line in Guinea, West Africa, and open to global opportunities.",
  location: "Conakry Region, Guinea",
  availability: "Open to global opportunities",
  email: "farhattyagi@gmail.com",
  emailIsPlaceholder: false,
  phone: "+91 9639450786 · +224 611009479",
  linkedin: "https://www.linkedin.com/in/farhat-tyagi-b-tech-civil-mba-pm-55b32b9a",
  linkedinIsPlaceholder: false,
  philosophy:
    "Plan early. Monitor continuously. Act before risk becomes delay.",
  portrait: profilePortrait.url,
  resume: resumeAsset.url,
} as const;

export const credibility = [
  { value: "10+", unit: "Years", label: "Infrastructure experience" },
  { value: "2", unit: "Regions", label: "India and West Africa" },
  { value: "Lead", unit: "Planner", label: "China Railway Construction Co., Ltd." },
  { value: "MBA", unit: "PM", label: "Project management" },
  { value: "P6", unit: "Core", label: "Planning and project controls" },
] as const;

export const expertise = [
  {
    id: "01",
    title: "Project Planning & Scheduling",
    body: "Developing structured project schedules, baselines, WBS and execution plans.",
  },
  {
    id: "02",
    title: "Project Controls",
    body: "Monitoring progress, performance, cost, resources and critical activities.",
  },
  {
    id: "03",
    title: "PMO Leadership",
    body: "Providing structured governance, reporting and management visibility.",
  },
  {
    id: "04",
    title: "Performance Analytics",
    body: "S-Curves, dashboards, EVM, progress analysis and performance reporting.",
  },
  {
    id: "05",
    title: "Recovery & Mitigation Planning",
    body: "Developing catch-up and recovery schedules to address project delays.",
  },
  {
    id: "06",
    title: "Stakeholder & Interface Management",
    body: "Coordinating project teams, stakeholders, contractors and management.",
  },
  {
    id: "07",
    title: "Risk & Critical Path Management",
    body: "Identifying critical activities, float consumption and schedule risks.",
  },
  {
    id: "08",
    title: "Contract / EPC / BOQ Environment",
    body: "Experience working within EPC, BOQ, HAM, BOT and turnkey project environments.",
  },
] as const;

export type CaseStudy = {
  slug: string;
  name: string;
  shortName: string;
  location: string;
  organisation?: string;
  type: string;
  role: string;
  image: string;
  imageAlt: string;
  summary: string;
  overview: string;
  environment?: string;
  planningApproach: string[];
  projectControls: string[];
  responsibilities: string[];
  scope: string[];
  tools: string[];
  contribution: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "simandou-simfer-rail-spur",
    name: "Simandou / Simfer Rail Spur Line Project",
    shortName: "Simandou / Simfer Rail Spur",
    location: "Guinea, West Africa",
    organisation: "China Railway Construction Co., Ltd. — Simfer project coordination",
    type: "EPC heavy-haul rail infrastructure",
    role: "Lead Project Planner",
    image: railSpur,
    imageAlt:
      "Representative image of a heavy-haul railway spur under construction through West African terrain",
    summary:
      "145.58 km EPC heavy-haul rail spur execution covering earthworks, culverts, utilities, tunnels, bridges, trackwork, signaling, power, communications and testing and commissioning.",
    overview:
      "A multidisciplinary EPC rail spur programme in Guinea, delivered under an international contracting environment with concurrent civil, track and systems workfronts.",
    environment:
      "Remote West African execution environment with multidisciplinary interfaces across civil works, trackwork and systems, and reporting obligations to both contractor management and the Simfer project organisation.",
    planningApproach: [
      "EPC master schedule development and maintenance in Primavera P6",
      "Work breakdown structure aligned to discipline and workfront",
      "Project baseline establishment and change control",
      "Resource-loaded schedules across civil, track and systems packages",
      "Commissioning and certifier-witness schedule integration",
    ],
    projectControls: [
      "Progress measurement and S-Curve reporting",
      "Critical path management and float monitoring",
      "Recovery and catch-up schedule development",
      "HSE, quality and procurement tracking against the schedule",
      "EVM tracking and performance dashboards",
    ],
    responsibilities: [
      "Planning, scheduling and project controls for the rail spur scope",
      "Performance monitoring and management reporting",
      "War-room sessions with execution teams",
      "Stakeholder coordination across contractor, client and project teams",
      "Baseline schedule approval and milestone governance",
    ],
    scope: [
      "Earthworks: 18.52M cum",
      "Culverts: 133 nos",
      "Utilities and drains",
      "Tunnel: 926 m",
      "Bridges: 5 nos",
      "Trackwork: 145.58 km",
      "Signaling and telecom",
      "Power and sidings: 5 nos",
      "Testing & commissioning",
    ],
    tools: ["Primavera P6", "Microsoft Excel", "MS Office", "Power BI", "SAP ERP"],
    contribution:
      "Provided the planning discipline and progress visibility that allowed management to see schedule risk early and act on it through structured recovery planning.",
  },
  {
    slug: "panipat-shamli-nh-709ad",
    name: "Panipat–Shamli, NH-709AD",
    shortName: "Panipat–Shamli NH-709AD",
    location: "Panipat, Haryana, India",
    organisation: "G R Infraprojects Limited",
    type: "National highway infrastructure",
    role: "Assistant Manager — Project Control",
    image: highway,
    imageAlt:
      "Representative image of a national highway under construction across agricultural plains",
    summary:
      "HAM-based highway upgrade covering 35.58 km with flexible pavement, greenfield bypass, major and minor bridges, underpasses and culverts.",
    overview:
      "National highway project on the NH-709AD corridor, executed with linear construction workfronts and continuous progress measurement.",
    planningApproach: [
      "Schedule preparation and periodic updates",
      "Workfront-based progress planning",
      "Resource and activity sequencing for linear construction",
    ],
    projectControls: [
      "Progress monitoring and variance analysis",
      "Performance and productivity reporting to management",
      "Critical activity tracking",
    ],
    responsibilities: [
      "Project control and progress reporting",
      "Coordination between site execution teams and management",
      "Schedule updates and performance analysis",
    ],
    scope: [
      "Highway: 35.58 km (flexible pavement)",
      "Greenfield bypass: 18 km",
      "Yamuna major bridge: 520 m",
      "Minor bridges: 6 nos",
      "Flyover: 1 nos",
      "VUP: 13 nos",
      "Culverts: 72 nos",
    ],
    tools: ["Primavera P6", "Microsoft Excel", "MS Office", "SAP ERP"],
    contribution:
      "Maintained a controlled view of progress against plan so management decisions were based on measured performance rather than estimates.",
  },
  {
    slug: "pratapgarh-allahabad-bypass",
    name: "Pratapgarh–Allahabad Bypass",
    shortName: "Pratapgarh–Allahabad Bypass",
    location: "Allahabad, Uttar Pradesh, India",
    organisation: "G R Infraprojects Limited",
    type: "EPC highway infrastructure",
    role: "Assistant Manager — Planning & Billing",
    image: rob,
    imageAlt:
      "Representative image of a road-over-bridge and viaduct under construction over a railway line",
    summary:
      "EPC highway project including a 92 m ROB, pedestrian underpass, viaduct, minor bridges and box culverts. Contract value 383.97 Cr.",
    overview:
      "EPC highway bypass project combining road works with significant structural components, planned and billed within a BOQ-based contract environment.",
    planningApproach: [
      "Structure-wise and package-wise schedule development",
      "Sequencing of structural works against road workfronts",
      "Billing-linked progress planning",
    ],
    projectControls: [
      "Progress measurement across structures and road works",
      "Billing and quantity reconciliation",
      "Schedule and quantity variance reporting",
    ],
    responsibilities: [
      "Planning and billing for the project scope",
      "Progress and quantity reporting",
      "Coordination with execution and commercial teams",
    ],
    scope: [
      "PQC pavement: 32 km",
      "92 m ROB",
      "Pedestrian underpass (PUP)",
      "Viaduct with RE wall",
      "Minor bridges: 5 nos",
      "Box culverts: 33 nos",
      "Toll plaza: 12 lanes",
    ],
    tools: ["Primavera P6", "Road Estimator", "Microsoft Excel", "AutoCAD", "SAP ERP"],
    contribution:
      "Connected physical progress to commercial billing, keeping schedule and quantity reporting aligned in a BOQ-driven EPC environment.",
  },
  {
    slug: "reliance-infra-sasan-power",
    name: "Reliance Infrastructure / Sasan Power",
    shortName: "Reliance Infra / Sasan Power",
    location: "Singrauli, Madhya Pradesh, India",
    organisation: "Montecarlo Limited",
    type: "Power and mining infrastructure",
    role: "Planning Engineer",
    image: power,
    imageAlt:
      "Representative image of a large thermal power plant complex at blue hour",
    summary:
      "Large-scale power and mining infrastructure experience with planning and progress monitoring at heavy industrial scale.",
    overview:
      "Planning engineering support on power and mining infrastructure works in the Singrauli region, within a heavy industrial execution environment.",
    planningApproach: [
      "Construction schedule preparation and updates",
      "Activity sequencing for heavy civil and industrial works",
      "Resource planning support",
    ],
    projectControls: [
      "Daily and periodic progress monitoring",
      "Performance reporting to project management",
      "Tracking of critical construction activities",
    ],
    responsibilities: [
      "Planning engineering for the assigned scope",
      "Progress data collection, analysis and reporting",
      "Coordination with execution teams",
    ],
    scope: [
      "Coal receiving pit and hopper",
      "Water reservoir",
      "Electrical sub-stations",
      "Maintenance and works yard",
      "Belt conveyor: 5 km",
      "Chemical treatment pits",
      "Store shed",
    ],
    tools: ["Primavera P6", "Microsoft Excel", "AutoCAD", "SAP ERP"],
    contribution:
      "Built early planning and reporting discipline at industrial scale, forming the foundation for later project controls responsibility.",
  },
  {
    slug: "carnation-green-oakwood-court",
    name: "Carnation Green / Oakwood Court",
    shortName: "Carnation Green / Oakwood Court",
    location: "Palwal, Haryana, India",
    organisation: "ERA Infra Engineering Limited",
    type: "Township and residential infrastructure",
    role: "Junior Engineer",
    image: township,
    imageAlt:
      "Representative image of a residential township under construction with high-rise towers and internal roads",
    summary:
      "Township and residential infrastructure experience across building works, roads, utilities and associated site infrastructure.",
    overview:
      "Residential township development covering building construction and supporting site infrastructure such as internal roads and utilities.",
    planningApproach: [
      "Activity planning for building and site works",
      "Sequencing of trades across blocks",
    ],
    projectControls: [
      "Site progress recording and reporting",
      "Quantity and execution tracking",
    ],
    responsibilities: [
      "Site engineering support",
      "Execution monitoring and progress recording",
      "Coordination with site supervision teams",
    ],
    scope: [
      "Carnation Green: 70 acre, 98 Cr",
      "Villas: 30 nos",
      "Row housing: 216 flats",
      "High-rise towers: 3 nos (G+19)",
      "Club house and community centre",
      "Oakwood Court: 20 acre, 124 Cr",
      "Row housing: 675 flats (G+5)",
      "Basement parking and swimming pool",
      "Internal roads, drains, water supply and sewer lines",
    ],
    tools: ["AutoCAD", "Microsoft Excel", "MS Office"],
    contribution:
      "Gained hands-on execution understanding of building and township infrastructure that underpins later planning work.",
  },
];

export const currentRole = {
  company: "China Railway Construction Co., Ltd.",
  title: "Lead Project Planner",
  period: "February 2023 – Present",
  location: "Conakry Region, Guinea",
  points: [
    "EPC master scheduling",
    "Primavera P6",
    "Work breakdown structure",
    "Project baseline",
    "S-Curves",
    "Resource-loaded schedules",
    "HSE monitoring",
    "Quality monitoring",
    "Procurement tracking",
    "Critical path management",
    "Recovery schedules",
    "War-room sessions",
    "Stakeholder reporting",
    "Simfer project coordination",
  ],
} as const;

export type TimelineEntry = {
  period: string;
  company: string;
  role: string;
  location: string;
  project?: string;
  responsibilities: string[];
  contribution: string;
  tools: string[];
};

export const timeline: TimelineEntry[] = [
  {
    period: "2023 – Present",
    company: "China Railway Construction Co., Ltd.",
    role: "Lead Project Planner",
    location: "Conakry Region, Guinea",
    project: "Simandou / Simfer Rail Spur Line Project",
    responsibilities: [
      "EPC master scheduling, WBS and project baseline management",
      "Resource-loaded schedules, S-Curves and progress reporting",
      "Critical path management and recovery schedule development",
      "HSE, quality and procurement tracking; war-room sessions",
      "Commissioning and certifier-witness schedule integration",
    ],
    contribution:
      "Provides management visibility across a multidisciplinary EPC rail programme.",
    tools: ["Primavera P6", "Microsoft Excel", "MS Office", "Power BI", "SAP ERP"],
  },
  {
    period: "2021 – 2022",
    company: "Tech Mahindra",
    role: "Project Control Analyst",
    location: "Noida, India",
    responsibilities: [
      "Project control analysis and performance reporting",
      "Progress, cost and resource data analysis",
      "Dashboard and management reporting support",
    ],
    contribution: "Strengthened analytics-driven project reporting.",
    tools: ["Tableau", "Oracle Unifier", "Microsoft Excel", "Primavera P6"],
  },
  {
    period: "2020 – 2021",
    company: "G R Infraprojects Limited",
    role: "Assistant Manager — Project Control",
    location: "Panipat, India",
    project: "Panipat–Shamli, NH-709AD",
    responsibilities: [
      "Schedule updates and progress monitoring",
      "Performance and variance reporting to management",
      "Critical activity tracking across highway workfronts",
    ],
    contribution: "Held a controlled view of highway progress against plan.",
    tools: ["Primavera P6", "SAP ERP", "Microsoft Excel"],
  },
  {
    period: "2019 – 2020",
    company: "G R Infraprojects Limited",
    role: "Assistant Manager — Planning & Billing",
    location: "Allahabad, India",
    project: "Pratapgarh–Allahabad Bypass",
    responsibilities: [
      "Planning and billing across road and structural works",
      "Quantity reconciliation and progress measurement",
      "Coordination with execution and commercial teams",
    ],
    contribution: "Aligned physical progress with commercial billing.",
    tools: ["Primavera P6", "Road Estimator", "SAP ERP", "AutoCAD"],
  },
  {
    period: "2015 – 2017",
    company: "Montecarlo Limited",
    role: "Planning Engineer",
    location: "Singrauli, India",
    project: "Reliance Infrastructure / Sasan Power",
    responsibilities: [
      "Construction schedule preparation and updates",
      "Progress monitoring and reporting",
      "Support to heavy civil and industrial execution teams",
    ],
    contribution: "Built planning discipline at heavy industrial scale.",
    tools: ["Primavera P6", "AutoCAD", "Microsoft Excel", "SAP ERP"],
  },
  {
    period: "2013 – 2015",
    company: "ERA Infra Engineering Limited",
    role: "Junior Engineer",
    location: "Palwal, India",
    project: "Carnation Green / Oakwood Court",
    responsibilities: [
      "Site engineering and execution monitoring",
      "Progress recording and quantity tracking",
    ],
    contribution: "Hands-on execution grounding in building infrastructure.",
    tools: ["AutoCAD", "Microsoft Excel"],
  },
];

export const sectors = [
  "Railways",
  "Highways",
  "Tunnels",
  "Bridges",
  "Expressways",
  "Power",
  "Mining",
  "High-rise",
  "Residential",
  "Utilities",
  "Industrial infrastructure",
] as const;

export const tools = [
  { name: "Primavera P6", use: "Planning & scheduling" },
  { name: "Tableau", use: "Project analytics & dashboards" },
  { name: "Oracle Unifier", use: "Project management & controls" },
  { name: "SAP ERP", use: "Project / cost / billing operations" },
  { name: "Power BI", use: "Reporting & executive dashboards" },
  { name: "AutoCAD", use: "Drawings & technical coordination" },
  { name: "Road Estimator", use: "Highway quantities & estimation" },
  { name: "Microsoft Excel", use: "Analysis & progress measurement" },
  { name: "MS Office", use: "Reporting & documentation" },
] as const;

export const decisionFlow = [
  "Project data",
  "Progress analysis",
  "Risk identification",
  "Management visibility",
  "Corrective action",
  "Project delivery",
] as const;

export const education = [
  {
    degree: "MBA",
    field: "Project Management",
    institution: "Manipal University Jaipur",
    period: "2024 – 2026",
  },
  {
    degree: "B.Tech",
    field: "Civil Engineering",
    institution: "Shri Venkateshwara University",
    period: "2017 – 2020",
  },
  {
    degree: "Diploma",
    field: "Civil Engineering",
    institution: "Board of Technical Education, Uttar Pradesh",
    period: "2010 – 2013",
  },
] as const;

export const certifications = [
  "PMP Certification Specialization",
  "Project Management Essentials",
  "Project Management and Planning Specialization",
  "Google Project Management Specialization",
] as const;

export const recognition = [
  "Outstanding Expatriate Employee Award — 2024 (China Railway 18th Bureau)",
  "Exceptional and Professional Performance and Dedication in Management and Leadership — 2025 (Simfer Infrastructure)",
] as const;
