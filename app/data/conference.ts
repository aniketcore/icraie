export interface ImportantDate {
  milestone: string;
  date: string;
  status: "Open" | "Upcoming" | "Conference";
  note: string;
}

export interface KeynoteSpeaker {
  id: string;
  name: string;
  title: string;
  affiliation: string;
  country: string;
  initials: string;
  institutionCode: string;
  accentTone: "navy" | "crimson" | "slate" | "ochre";
  disciplinePattern: "kinematics" | "control" | "perception" | "ethics";
  talkTitle: string;
  scheduledSlot: string;
  abstract: string;
  biography: string;
}

export interface ResearchTrack {
  id: string;
  code: string;
  title: string;
  chair: string;
  chairAffiliation: string;
  summary: string;
  topics: string[];
}

export interface ScheduleSession {
  time: string;
  title: string;
  type: "Plenary" | "Technical Session" | "Workshop" | "Poster & Demo" | "Social";
  track?: string;
  room: string;
  chair?: string;
  papers?: {
    id: string;
    title: string;
    authors: string;
  }[];
}

export interface ScheduleDay {
  id: string;
  label: string;
  date: string;
  theme: string;
  sessions: ScheduleSession[];
}

export interface CommitteeMember {
  name: string;
  role: string;
  affiliation: string;
  country: string;
}

export interface RegistrationTier {
  category: string;
  earlyBird: string;
  standard: string;
  onsite: string;
  includes: string;
}

export const CONFERENCE_META = {
  acronym: "ICRAIE 2027",
  edition: "14th Annual International Symposium",
  fullTitle: "International Conference on Robotics, Automation, and Intelligent Engineering",
  dates: "October 14–17, 2027",
  location: "Zurich, Switzerland",
  venueShort: "ETH Hönggerberg Campus",
  submissionPortal: "EDAS / EasyChair Portal",
  proceedingsPublisher: "IEEE Xplore & Springer LNCS Archive",
  isbn: "978-3-031-84219-4",
  issn: "2367-3370",
  contactEmail: "secretariat@icraie-symposium.org",
  acceptanceRate: "24.8%",
  expectedDelegates: "650+",
  participatingCountries: "42",
};

export const IMPORTANT_DATES: ImportantDate[] = [
  {
    milestone: "Full & Short Paper Submission",
    date: "April 18, 2027",
    status: "Open",
    note: "Double-blind peer review (8 pages full / 4 pages short)",
  },
  {
    milestone: "Workshop & Tutorial Proposals",
    date: "May 09, 2027",
    status: "Open",
    note: "Half-day and full-day technical proposals",
  },
  {
    milestone: "Notification of Acceptance",
    date: "June 28, 2027",
    status: "Upcoming",
    note: "Includes meta-review and reviewer feedback",
  },
  {
    milestone: "Camera-Ready & Author Registration",
    date: "July 26, 2027",
    status: "Upcoming",
    note: "IEEE PDF eXpress compliance required",
  },
  {
    milestone: "Main Conference Symposium",
    date: "Oct 14–17, 2027",
    status: "Conference",
    note: "Zurich, Switzerland · In-person & archival proceedings",
  },
];

export const KEYNOTE_SPEAKERS: KeynoteSpeaker[] = [
  {
    id: "k1",
    name: "Prof. Dr. Helena Lindqvist",
    title: "Chair of Autonomous Manipulation & Tactile Systems",
    affiliation: "KTH Royal Institute of Technology",
    country: "Sweden",
    initials: "HL",
    institutionCode: "KTH · SE",
    accentTone: "navy",
    disciplinePattern: "kinematics",
    talkTitle: "Contact-Rich Dexterous Manipulation Under Unstructured Uncertainty",
    scheduledSlot: "Thursday, Oct 14 · 09:30 CEST · Auditorium Maximum",
    abstract:
      "Classical motion planning treats physical contact as a constraint to avoid; biological manipulation treats contact as the primary channel of information. This lecture examines hybrid force-vision foundation policies and high-bandwidth optical tactile skins that enable multi-fingered hands to assemble, re-grasp, and recover from unexpected slip in cluttered industrial and domestic environments without prior CAD models.",
    biography:
      "Helena Lindqvist is Full Professor of Robotics at KTH Stockholm and an IEEE Fellow. She has authored over 180 peer-reviewed publications on visuo-tactile control and serves as Senior Editor for the IEEE Transactions on Robotics.",
  },
  {
    id: "k2",
    name: "Prof. Dr. Matteo Bellini",
    title: "Director, Laboratory for Cyber-Physical Control",
    affiliation: "Politecnico di Milano",
    country: "Italy",
    initials: "MB",
    institutionCode: "POLIMI · IT",
    accentTone: "crimson",
    disciplinePattern: "control",
    talkTitle: "Certifiable Safety Filters for Learning-Enabled Mechatronic Systems",
    scheduledSlot: "Friday, Oct 15 · 09:00 CEST · Auditorium Maximum",
    abstract:
      "As neural controllers enter safety-critical aerospace, surgical, and manufacturing loops, empirical validation alone is insufficient. We present control barrier certificates synthesized via sum-of-squares programming and online reachability analysis that wrap arbitrary learned policies with formal stability and collision-avoidance guarantees at kilohertz rates.",
    biography:
      "Matteo Bellini directs the Cyber-Physical Control Lab at Politecnico di Milano. His work bridges nonlinear optimal control and formal verification, earning the European Control Award and two ERC Consolidator Grants.",
  },
  {
    id: "k3",
    name: "Prof. Dr. Keiko Takahashi",
    title: "Professor of Neuromorphic Perception & Edge Autonomy",
    affiliation: "University of Tokyo",
    country: "Japan",
    initials: "KT",
    institutionCode: "UTOKYO · JP",
    accentTone: "slate",
    disciplinePattern: "perception",
    talkTitle: "Microsecond Vision: Event-Based Sensing for High-Speed Aerial Robotics",
    scheduledSlot: "Saturday, Oct 16 · 09:00 CEST · Auditorium Maximum",
    abstract:
      "Frame-based cameras suffer from motion blur and latency bottlenecks during agile flight through dense canopies or disaster sites. This talk introduces neuromorphic event-camera pipelines paired with spiking neural accelerators that achieve sub-millisecond obstacle avoidance and dynamic state estimation under extreme illumination changes.",
    biography:
      "Keiko Takahashi leads the Edge Autonomy Group at the University of Tokyo's Research Center for Advanced Science and Technology. She received the RSJ Best Paper Award and serves on the ICRA Program Board.",
  },
  {
    id: "k4",
    name: "Prof. Dr. Lukas Vetterli",
    title: "Institute for Field Robotics & Alpine Infrastructure",
    affiliation: "ETH Zürich",
    country: "Switzerland",
    initials: "LV",
    institutionCode: "ETHZ · CH",
    accentTone: "ochre",
    disciplinePattern: "ethics",
    talkTitle: "Long-Horizon Field Autonomy in Extreme Alpine and Subterranean Terrains",
    scheduledSlot: "Sunday, Oct 17 · 10:30 CEST · Auditorium Maximum",
    abstract:
      "Deploying legged and wheeled-legged robots for glacial monitoring, tunnel inspection, and search-and-rescue demands resilient proprioceptive estimation and energy-aware locomotion. We review five years of field campaigns across the Swiss Alps, highlighting failure modes that never appear in laboratory benchmarks.",
    biography:
      "Lukas Vetterli is Professor of Field Robotics at ETH Zürich and co-founder of the Swiss National Centre of Competence in Digital Fabrication. His teams have won multiple international subterranean and alpine robotics challenges.",
  },
];

export const RESEARCH_TRACKS: ResearchTrack[] = [
  {
    id: "t1",
    code: "Track I",
    title: "Autonomous Robotics & Embodied Intelligence",
    chair: "Prof. Henrik Solberg",
    chairAffiliation: "NTNU Trondheim, Norway",
    summary:
      "Foundational algorithms for navigation, mobile manipulation, multi-robot coordination, and embodied foundation models operating in real-world physical environments.",
    topics: [
      "Visuo-tactile & dexterous manipulation",
      "Legged locomotion & whole-body control",
      "SLAM, semantic mapping & long-term autonomy",
      "Embodied vision-language-action architectures",
      "Multi-agent swarm coordination & task allocation",
      "Field robotics for agriculture, marine & alpine domains",
    ],
  },
  {
    id: "t2",
    code: "Track II",
    title: "Precision Control, Mechatronics & Actuation",
    chair: "Prof. Claire Beaumont",
    chairAffiliation: "TU Delft, Netherlands",
    summary:
      "Analytical and data-driven control theory, novel compliant actuators, soft robotics, and high-precision mechatronic hardware design.",
    topics: [
      "Model predictive control & safety-critical barrier methods",
      "Soft, continuum & bio-inspired actuation",
      "Micro- and nano-positioning mechatronic systems",
      "System identification & adaptive fault-tolerant control",
      "Energy-efficient drive trains & regenerative mechanics",
      "Hardware-in-the-loop (HIL) validation frameworks",
    ],
  },
  {
    id: "t3",
    code: "Track III",
    title: "Edge Intelligence, Sensing & Cyber-Physical Systems",
    chair: "Prof. Arvind Narayanan",
    chairAffiliation: "IIT Madras, India",
    summary:
      "Low-latency perception, neuromorphic hardware, sensor fusion, and resilient industrial cyber-physical architectures for smart manufacturing.",
    topics: [
      "Event-based & neuromorphic vision systems",
      "LiDAR-radar-inertial sensor fusion in degraded weather",
      "Real-time embedded ML & FPGA/ASIC accelerators",
      "Digital twins & predictive industrial maintenance",
      "Time-sensitive networking for deterministic automation",
      "Verification & security of autonomous cyber-physical loops",
    ],
  },
  {
    id: "t4",
    code: "Track IV",
    title: "Human-Robot Collaboration, Haptics & Governance",
    chair: "Prof. Miriam Okafor",
    chairAffiliation: "University of Oxford, UK",
    summary:
      "Safe physical human-robot interaction, shared autonomy, medical and assistive robotics, and standards for trustworthy engineering deployment.",
    topics: [
      "Physical human-robot interaction (pHRI) & variable impedance",
      "Intent recognition, gaze & shared-control interfaces",
      "Surgical, rehabilitation & assistive robotic platforms",
      "Explainability & auditability in autonomous decisions",
      "ISO/IEC safety standards & regulatory certification",
      "Sociotechnical impact & workforce integration studies",
    ],
  },
];

export const SCHEDULE_DAYS: ScheduleDay[] = [
  {
    id: "day1",
    label: "Day 1 · Thu Oct 14",
    date: "Thursday, October 14, 2027",
    theme: "Opening Ceremonies, Workshops & Tactile Manipulation",
    sessions: [
      {
        time: "08:00 – 09:00",
        title: "Delegate Registration & Morning Coffee",
        type: "Social",
        room: "Main Atrium (HG E)",
      },
      {
        time: "09:00 – 09:30",
        title: "Opening Address & Best Paper Award Nominations",
        type: "Plenary",
        room: "Auditorium Maximum (HG F 30)",
        chair: "General Chairs",
      },
      {
        time: "09:30 – 10:30",
        title: "Keynote I: Contact-Rich Dexterous Manipulation Under Unstructured Uncertainty",
        type: "Plenary",
        room: "Auditorium Maximum (HG F 30)",
        chair: "Prof. Dr. Helena Lindqvist (KTH Stockholm)",
      },
      {
        time: "11:00 – 12:30",
        title: "Session 1A: Tactile Sensing & Grasp Synthesis",
        type: "Technical Session",
        track: "Track I",
        room: "Lecture Hall HG E 3",
        chair: "Dr. Stefan Keller (ETH Zürich)",
        papers: [
          {
            id: "ICRAIE-104",
            title: "High-Density Optical Tactile Arrays for Slip Prediction in Cable Routing",
            authors: "M. Rossi, T. Weber, H. Lindqvist",
          },
          {
            id: "ICRAIE-118",
            title: "Bimanual Cloth Folding via Latent Force-Equilibrium Policies",
            authors: "Y. Chen, A. Patel, R. Nakamura",
          },
          {
            id: "ICRAIE-142",
            title: "Zero-Shot Sim-to-Real Peg-in-Hole Assembly with Impedance Priors",
            authors: "L. Moreau, K. Lindner",
          },
        ],
      },
      {
        time: "14:00 – 17:30",
        title: "Pre-Symposium Workshops: Certifiable Autonomy & Open-Source Hardware Benchmarks",
        type: "Workshop",
        room: "Seminar Rooms HG D 1.1 – D 3.2",
      },
      {
        time: "18:00 – 20:00",
        title: "Welcome Reception & Poster Preview",
        type: "Social",
        room: "Dozenfoyer & Terrace",
      },
    ],
  },
  {
    id: "day2",
    label: "Day 2 · Fri Oct 15",
    date: "Friday, October 15, 2027",
    theme: "Certifiable Control, Mechatronics & Edge Perception",
    sessions: [
      {
        time: "09:00 – 10:00",
        title: "Keynote II: Certifiable Safety Filters for Learning-Enabled Mechatronic Systems",
        type: "Plenary",
        room: "Auditorium Maximum (HG F 30)",
        chair: "Prof. Dr. Matteo Bellini (Politecnico di Milano)",
      },
      {
        time: "10:30 – 12:15",
        title: "Session 2A: Nonlinear & Predictive Control",
        type: "Technical Session",
        track: "Track II",
        room: "Lecture Hall HG E 5",
        chair: "Prof. Claire Beaumont (TU Delft)",
        papers: [
          {
            id: "ICRAIE-209",
            title: "Real-Time Control Barrier Functions for Quadrupedal Stair Ascent",
            authors: "F. Zimmermann, M. Bellini",
          },
          {
            id: "ICRAIE-224",
            title: "Distributed Tube-MPC for Tightly Coupled Aerial Towing Formations",
            authors: "S. Al-Mansoor, J. van Dijk",
          },
          {
            id: "ICRAIE-251",
            title: "Thermal-Aware Torque Limiting in Quasi-Direct-Drive Actuators",
            authors: "H. Park, D. Kowalski",
          },
        ],
      },
      {
        time: "13:30 – 15:15",
        title: "Interactive Poster & Live Hardware Demonstration Session I",
        type: "Poster & Demo",
        room: "Main Hallway & Robotics Arena",
      },
      {
        time: "15:45 – 17:30",
        title: "Session 2B: Industrial Cyber-Physical Systems & Digital Twins",
        type: "Technical Session",
        track: "Track III",
        room: "Lecture Hall HG E 7",
        chair: "Prof. Arvind Narayanan (IIT Madras)",
        papers: [
          {
            id: "ICRAIE-302",
            title: "Deterministic TSN Scheduling for Multi-Cell Robotic Welding Lines",
            authors: "R. Subramanian, E. Novak",
          },
          {
            id: "ICRAIE-319",
            title: "Physics-Informed Digital Twins for Predictive Bearing Diagnostics",
            authors: "C. Lindholm, P. Garcia",
          },
        ],
      },
    ],
  },
  {
    id: "day3",
    label: "Day 3 · Sat Oct 16",
    date: "Saturday, October 16, 2027",
    theme: "Neuromorphic Vision, HRI & Gala Banquet",
    sessions: [
      {
        time: "09:00 – 10:00",
        title: "Keynote III: Microsecond Vision: Event-Based Sensing for High-Speed Aerial Robotics",
        type: "Plenary",
        room: "Auditorium Maximum (HG F 30)",
        chair: "Prof. Dr. Keiko Takahashi (University of Tokyo)",
      },
      {
        time: "10:30 – 12:15",
        title: "Session 3A: Neuromorphic & Multimodal Perception",
        type: "Technical Session",
        track: "Track III",
        room: "Lecture Hall HG E 3",
        chair: "Dr. Tobias Frei (UZH / ETH)",
        papers: [
          {
            id: "ICRAIE-344",
            title: "Asynchronous Event-Inertial Odometry in Dense Smoke Environments",
            authors: "K. Takahashi, N. Sato",
          },
          {
            id: "ICRAIE-367",
            title: "4D Millimeter-Wave Radar & LiDAR Fusion for All-Weather Autonomous Shuttles",
            authors: "A. Lind, B. O'Connor",
          },
        ],
      },
      {
        time: "14:00 – 15:45",
        title: "Session 3B: Shared Autonomy & Physical Human-Robot Interaction",
        type: "Technical Session",
        track: "Track IV",
        room: "Lecture Hall HG E 5",
        chair: "Prof. Miriam Okafor (University of Oxford)",
        papers: [
          {
            id: "ICRAIE-411",
            title: "Gaze-Conditioned Shared Control for Assistive Wheelchair-Mounted Arms",
            authors: "M. Okafor, L. Bennett",
          },
          {
            id: "ICRAIE-428",
            title: "Auditable Safety Cases for Collaborative Assembly Cells Under ISO 10218",
            authors: "J. Schneider, M. Hofmann",
          },
        ],
      },
      {
        time: "19:30 – 22:30",
        title: "Official Conference Gala Banquet & Lifetime Achievement Address",
        type: "Social",
        room: "Zunfthaus zur Meisen, Limmatquai",
      },
    ],
  },
  {
    id: "day4",
    label: "Day 4 · Sun Oct 17",
    date: "Sunday, October 17, 2027",
    theme: "Field Robotics, Awards & Closing Plenary",
    sessions: [
      {
        time: "09:00 – 10:15",
        title: "Session 4A: Subterranean, Marine & Alpine Field Deployments",
        type: "Technical Session",
        track: "Track I",
        room: "Lecture Hall HG E 3",
        chair: "Prof. Henrik Solberg (NTNU)",
        papers: [
          {
            id: "ICRAIE-188",
            title: "Multi-Modal Terrain Traversability Estimation on Wet Glacial Moraines",
            authors: "L. Vetterli, S. Roth",
          },
          {
            id: "ICRAIE-195",
            title: "Acoustic-Visual Localization for Autonomous Under-Ice AUVs",
            authors: "H. Solberg, E. Kristiansen",
          },
        ],
      },
      {
        time: "10:30 – 11:30",
        title: "Keynote IV: Long-Horizon Field Autonomy in Extreme Alpine and Subterranean Terrains",
        type: "Plenary",
        room: "Auditorium Maximum (HG F 30)",
        chair: "Prof. Dr. Lukas Vetterli (ETH Zürich)",
      },
      {
        time: "11:30 – 12:30",
        title: "Best Paper Awards, Student Fellowship Recognition & Handover to ICRAIE 2028",
        type: "Plenary",
        room: "Auditorium Maximum (HG F 30)",
      },
    ],
  },
];

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  { name: "Prof. Dr. Lukas Vetterli", role: "General Co-Chair", affiliation: "ETH Zürich", country: "Switzerland" },
  { name: "Prof. Dr. Sabine Hartmann", role: "General Co-Chair", affiliation: "TU Munich", country: "Germany" },
  { name: "Prof. Dr. Henrik Solberg", role: "Program Chair", affiliation: "NTNU Trondheim", country: "Norway" },
  { name: "Prof. Dr. Claire Beaumont", role: "Program Co-Chair", affiliation: "TU Delft", country: "Netherlands" },
  { name: "Prof. Dr. Arvind Narayanan", role: "Publications Chair", affiliation: "IIT Madras", country: "India" },
  { name: "Prof. Dr. Miriam Okafor", role: "Workshops & Tutorials Chair", affiliation: "University of Oxford", country: "United Kingdom" },
  { name: "Dr. Tobias Frei", role: "Local Arrangements Chair", affiliation: "University of Zurich", country: "Switzerland" },
  { name: "Dr. Elena Vancea", role: "Doctoral Consortium & Grants", affiliation: "EPFL Lausanne", country: "Switzerland" },
];

export const REGISTRATION_TIERS: RegistrationTier[] = [
  {
    category: "Regular Delegate (IEEE / ACM Member)",
    earlyBird: "CHF 620",
    standard: "CHF 740",
    onsite: "CHF 820",
    includes: "Full 4-day technical access, proceedings archive, lunches, welcome reception & gala banquet",
  },
  {
    category: "Regular Delegate (Non-Member)",
    earlyBird: "CHF 710",
    standard: "CHF 840",
    onsite: "CHF 920",
    includes: "Full 4-day technical access, proceedings archive, lunches, welcome reception & gala banquet",
  },
  {
    category: "Student / Doctoral Researcher",
    earlyBird: "CHF 340",
    standard: "CHF 420",
    onsite: "CHF 480",
    includes: "Full 4-day technical access, doctoral consortium, proceedings archive & daily catering",
  },
  {
    category: "Workshop & Tutorial Pass Only",
    earlyBird: "CHF 190",
    standard: "CHF 230",
    onsite: "CHF 260",
    includes: "Access to Day 1 workshops, tutorials, and evening welcome reception",
  },
];

export const ACADEMIC_PARTNERS = [
  { name: "ETH Zürich · D-MAVT", role: "Host Institution" },
  { name: "Swiss National Science Foundation", role: "Research Patron" },
  { name: "European Robotics Association", role: "Technical Co-Sponsor" },
  { name: "IEEE Robotics & Automation Society", role: "Proceedings Partner" },
  { name: "Maxon Precision Motors", role: "Industrial Patron" },
  { name: "ABB Corporate Research", role: "Industrial Patron" },
];
