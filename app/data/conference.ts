export interface ImportantDate {
  label: string;
  date: string;
  status: "upcoming" | "open" | "closed";
  note?: string;
}

export interface NewsItem {
  date: string;
  title: string;
  summary: string;
}

export interface Track {
  code: string;
  title: string;
  chairs: string;
  description: string;
  topics: string[];
}

export interface KeynoteSpeaker {
  id: string;
  name: string;
  title: string;
  affiliation: string;
  country: string;
  initials: string;
  talkTitle: string;
  dayTime: string;
  bio: string;
  abstract: string;
}

export interface ProgramSession {
  time: string;
  title: string;
  type: "Plenary" | "Technical" | "Workshop" | "Break" | "Social";
  room: string;
  chair?: string;
  papers?: {
    id: string;
    title: string;
    authors: string;
  }[];
}

export interface ProgramDay {
  id: string;
  label: string;
  date: string;
  theme: string;
  sessions: ProgramSession[];
}

export interface CommitteeMember {
  name: string;
  role: string;
  affiliation: string;
  country: string;
  group: "Organizing" | "Program" | "Steering";
}

export interface RegistrationTier {
  category: string;
  earlyBird: string;
  standard: string;
  onsite: string;
  notes: string;
}

export const CONFERENCE_META = {
  acronym: "ICRAIE 2027",
  edition: "4th International Conference",
  fullTitle: "International Conference on Research in Applied Informatics & Engineering",
  dates: "October 14–16, 2027",
  location: "ETH Zürich, Hönggerberg Campus · Zürich, Switzerland",
  proceedings: "Published in the European Informatics & Engineering Proceedings Series (ISSN 2790-4412)",
  secretariatEmail: "secretariat@icraie-conf.org",
  submissionSystem: "EasyChair / OpenReview Portal",
};

export const IMPORTANT_DATES: ImportantDate[] = [
  {
    label: "Abstract Registration",
    date: "April 18, 2027",
    status: "open",
    note: "23:59 AoE",
  },
  {
    label: "Full Paper Submission",
    date: "May 2, 2027",
    status: "open",
    note: "Hard deadline",
  },
  {
    label: "Notification of Acceptance",
    date: "July 11, 2027",
    status: "upcoming",
  },
  {
    label: "Camera-Ready & Copyright",
    date: "August 8, 2027",
    status: "upcoming",
  },
  {
    label: "Early Bird Registration",
    date: "August 22, 2027",
    status: "upcoming",
  },
  {
    label: "Conference Dates",
    date: "October 14–16, 2027",
    status: "upcoming",
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    date: "Dec 18, 2026",
    title: "Call for Papers & Track Chairs Announced",
    summary:
      "The 2027 submission portal is open for full research papers, short position papers, and doctoral consortium abstracts across six technical tracks.",
  },
  {
    date: "Dec 04, 2026",
    title: "Confirmed Keynote Speakers",
    summary:
      "Prof. Henrik Lindqvist (KTH), Prof. Mei-Ling Zhou (NUS), Prof. Aravind Subramanian (IIT Madras), and Dr. Claire Beaumont (INRIA) will deliver plenary lectures.",
  },
  {
    date: "Nov 19, 2026",
    title: "Special Issue in Journal of Applied Systems",
    summary:
      "Extended versions of the top 10% accepted papers will be invited for fast-track peer review in the 2028 Special Issue.",
  },
];

export const TRACKS: Track[] = [
  {
    code: "Track 1",
    title: "Trustworthy & Verifiable Machine Learning",
    chairs: "Dr. Lukas Weber (ETH Zürich), Prof. Priya Nair (IISc)",
    description:
      "Formal verification, out-of-distribution robustness, interpretability, and calibrated uncertainty in safety-critical learning systems.",
    topics: [
      "Formal robustness guarantees",
      "Uncertainty quantification",
      "Mechanistic interpretability",
      "Auditable model governance",
    ],
  },
  {
    code: "Track 2",
    title: "Distributed Systems & Edge Computing",
    chairs: "Prof. Matteo Conti (Politecnico di Milano), Dr. Hannah Kim (KAIST)",
    description:
      "Fault-tolerant consensus, low-latency edge orchestration, federated architectures, and energy-aware cloud-edge scheduling.",
    topics: [
      "Byzantine fault tolerance",
      "Federated optimization",
      "Serverless edge runtimes",
      "Deterministic networking",
    ],
  },
  {
    code: "Track 3",
    title: "Cyber-Physical Systems & Autonomous Control",
    chairs: "Prof. Kenji Takahashi (Univ. of Tokyo), Dr. Elena Popescu (TU Delft)",
    description:
      "Real-time embedded control, multi-agent robotics, sensor fusion, and safe human-in-the-loop actuation for industrial and mobility systems.",
    topics: [
      "Model predictive control",
      "Multi-robot coordination",
      "Safety-critical verification",
      "Digital twin synchronization",
    ],
  },
  {
    code: "Track 4",
    title: "Applied Natural Language & Knowledge Engineering",
    chairs: "Prof. Sofia Álvarez (UPC Barcelona), Dr. David Okafor (Univ. of Edinburgh)",
    description:
      "Domain-adapted language models, structured knowledge graphs, retrieval-grounded reasoning, and multilingual scientific text mining.",
    topics: [
      "Retrieval-augmented generation",
      "Scientific knowledge graphs",
      "Low-resource NLP",
      "Factuality & citation grounding",
    ],
  },
  {
    code: "Track 5",
    title: "Sustainable Computing & Green Infrastructure",
    chairs: "Dr. Astrid Lindholm (Chalmers), Prof. Carlos Mendes (USP)",
    description:
      "Carbon-aware workload placement, hardware-software co-design for energy proportionality, and lifecycle assessment of AI infrastructure.",
    topics: [
      "Carbon-aware scheduling",
      "Low-power accelerators",
      "Thermal-aware data centers",
      "Energy-efficient training",
    ],
  },
  {
    code: "Track 6",
    title: "Security, Privacy & Applied Cryptography",
    chairs: "Prof. Nadia Al-Mansoor (TU Munich), Dr. Thomas Vance (EPFL)",
    description:
      "Post-quantum protocols, zero-knowledge proofs for verifiable computation, differential privacy, and hardware-assisted trusted execution.",
    topics: [
      "Zero-knowledge computation",
      "Differential privacy",
      "Post-quantum key exchange",
      "Confidential computing",
    ],
  },
];

export const KEYNOTE_SPEAKERS: KeynoteSpeaker[] = [
  {
    id: "lindqvist",
    name: "Prof. Henrik Lindqvist",
    title: "Professor of Dependable Computing",
    affiliation: "KTH Royal Institute of Technology",
    country: "Sweden",
    initials: "HL",
    talkTitle: "Formal Contracts for Learning-Enabled Cyber-Physical Systems",
    dayTime: "Thursday, Oct 14 · 09:30–10:30",
    bio: "Henrik Lindqvist directs the Centre for Resilient Autonomous Systems at KTH. He is an IEEE Fellow and recipient of the 2024 European Control Award for foundational work on compositional verification.",
    abstract:
      "As neural components enter feedback loops in aviation, power grids, and surgical robotics, classical worst-case certification breaks down. This lecture presents assume-guarantee contracts that couple statistical generalization bounds with runtime reachability monitors, enabling provable safety envelopes without sacrificing adaptive performance.",
  },
  {
    id: "zhou",
    name: "Prof. Mei-Ling Zhou",
    title: "Provost's Chair in Computer Science",
    affiliation: "National University of Singapore",
    country: "Singapore",
    initials: "MZ",
    talkTitle: "Carbon-Proportional Distributed Inference at Continental Scale",
    dayTime: "Thursday, Oct 14 · 14:00–15:00",
    bio: "Mei-Ling Zhou leads the Systems & Sustainability Lab at NUS. Her research spans geo-distributed databases, scheduling theory, and the environmental footprint of large-scale computing.",
    abstract:
      "Data-center electricity demand is growing faster than grid decarbonization. We examine how latency-tolerant inference pipelines can shift computation across time zones and renewable availability windows while maintaining strict SLA guarantees and minimizing embodied hardware waste.",
  },
  {
    id: "subramanian",
    name: "Prof. Aravind Subramanian",
    title: "Institute Chair Professor of Electrical Engineering",
    affiliation: "IIT Madras",
    country: "India",
    initials: "AS",
    talkTitle: "Sub-Watt Edge Intelligence for Rural Infrastructure Monitoring",
    dayTime: "Friday, Oct 15 · 09:15–10:15",
    bio: "Aravind Subramanian has pioneered ultra-low-power mixed-signal architectures for environmental and structural sensing across South Asia, authoring over 180 refereed journal and conference papers.",
    abstract:
      "Deploying continuous monitoring on bridges, canals, and micro-grids requires energy-harvesting nodes that operate for years without battery replacement. This talk details co-designed sparse neural accelerators and event-driven wake-up radios operating below 400 microwatts.",
  },
  {
    id: "beaumont",
    name: "Dr. Claire Beaumont",
    title: "Directrice de Recherche",
    affiliation: "INRIA Saclay",
    country: "France",
    initials: "CB",
    talkTitle: "Zero-Knowledge Auditing of Proprietary Algorithmic Decisions",
    dayTime: "Saturday, Oct 16 · 09:30–10:30",
    bio: "Claire Beaumont heads the Verifiable Privacy group at INRIA Saclay and serves on the European Scientific Advisory Board on Digital Trust.",
    abstract:
      "Regulators and affected citizens increasingly demand proof that deployed models satisfy fairness, provenance, and compliance constraints—without forcing vendors to expose trade-secret weights. We survey recent breakthroughs in succinct zero-knowledge proofs tailored to matrix arithmetic.",
  },
];

export const PROGRAM_DAYS: ProgramDay[] = [
  {
    id: "day1",
    label: "Day 1 · Oct 14",
    date: "Thursday, October 14, 2027",
    theme: "Foundations, Verification & Sustainable Infrastructure",
    sessions: [
      {
        time: "08:15 – 09:00",
        title: "Registration & Morning Coffee",
        type: "Break",
        room: "HCI Foyer",
      },
      {
        time: "09:00 – 09:30",
        title: "Opening Remarks & General Chairs' Welcome",
        type: "Plenary",
        room: "Auditorium G3",
        chair: "Prof. Martin Keller & Prof. Elena Rossi",
      },
      {
        time: "09:30 – 10:30",
        title: "Keynote I: Formal Contracts for Learning-Enabled Cyber-Physical Systems",
        type: "Plenary",
        room: "Auditorium G3",
        chair: "Prof. Henrik Lindqvist (KTH)",
      },
      {
        time: "11:00 – 12:30",
        title: "Session 1A: Trustworthy & Verifiable Machine Learning",
        type: "Technical",
        room: "Room H101",
        chair: "Dr. Lukas Weber (ETH Zürich)",
        papers: [
          {
            id: "ICRAIE-014",
            title: "Tighter Lipschitz Bounds for Residual Graph Networks via Semidefinite Relaxations",
            authors: "M. Hartmann, S. Patel, J. Lindner",
          },
          {
            id: "ICRAIE-042",
            title: "Conformal Prediction Under Covariate Shift in Clinical Triage Pipelines",
            authors: "A. Lindqvist, R. Gómez, T. Sato",
          },
          {
            id: "ICRAIE-079",
            title: "Counterfactual Explanations with Guaranteed Feasibility on Mixed Tabular Manifolds",
            authors: "Y. Chen, K. Mensah",
          },
        ],
      },
      {
        time: "12:30 – 14:00",
        title: "Luncheon & Poster Previews",
        type: "Break",
        room: "Atrium Hall",
      },
      {
        time: "14:00 – 15:00",
        title: "Keynote II: Carbon-Proportional Distributed Inference at Continental Scale",
        type: "Plenary",
        room: "Auditorium G3",
        chair: "Prof. Mei-Ling Zhou (NUS)",
      },
      {
        time: "15:30 – 17:00",
        title: "Session 1B: Distributed Systems & Green Infrastructure",
        type: "Technical",
        room: "Room H102",
        chair: "Prof. Matteo Conti (Politecnico di Milano)",
        papers: [
          {
            id: "ICRAIE-023",
            title: "GeoShift: Carbon-Aware Batch Routing Across Federated European Clusters",
            authors: "L. van Dijk, F. Moreau, H. Schmidt",
          },
          {
            id: "ICRAIE-061",
            title: "Low-Overhead State Machine Replication over Programmable SmartNICs",
            authors: "D. Park, S. Al-Harbi",
          },
        ],
      },
      {
        time: "18:00 – 20:00",
        title: "Welcome Reception & Poster Session I",
        type: "Social",
        room: "ETH Main Building Semper Aula",
      },
    ],
  },
  {
    id: "day2",
    label: "Day 2 · Oct 15",
    date: "Friday, October 15, 2027",
    theme: "Edge Intelligence, Autonomous Control & Applied NLP",
    sessions: [
      {
        time: "09:15 – 10:15",
        title: "Keynote III: Sub-Watt Edge Intelligence for Rural Infrastructure Monitoring",
        type: "Plenary",
        room: "Auditorium G3",
        chair: "Prof. Aravind Subramanian (IIT Madras)",
      },
      {
        time: "10:45 – 12:15",
        title: "Session 2A: Cyber-Physical Systems & Robotics",
        type: "Technical",
        room: "Room H101",
        chair: "Prof. Kenji Takahashi (Univ. of Tokyo)",
        papers: [
          {
            id: "ICRAIE-031",
            title: "Distributed Barrier Certificates for Heterogeneous Aerial-Ground Swarms",
            authors: "E. Popescu, R. Alvarez, M. Rossi",
          },
          {
            id: "ICRAIE-055",
            title: "Event-Triggered Model Predictive Control with Bounded Packet Loss",
            authors: "T. Nakamura, J. Bauer",
          },
          {
            id: "ICRAIE-088",
            title: "Real-Time Sim-to-Real Calibration of Tactile Robotic Grippers",
            authors: "C. Wu, A. Kowalski",
          },
        ],
      },
      {
        time: "13:45 – 15:15",
        title: "Session 2B: Applied NLP & Scientific Knowledge Graphs",
        type: "Technical",
        room: "Room H102",
        chair: "Prof. Sofia Álvarez (UPC Barcelona)",
        papers: [
          {
            id: "ICRAIE-019",
            title: "Citation-Grounded Claim Verification in Biomedical Systematic Reviews",
            authors: "D. Okafor, N. Rossi, P. Mehta",
          },
          {
            id: "ICRAIE-064",
            title: "Cross-Lingual Entity Linking for European Patent Corpora",
            authors: "K. Lindner, B. Lefèvre",
          },
        ],
      },
      {
        time: "15:45 – 17:30",
        title: "Doctoral Consortium & Industry Panel: Bridging Academic Proofs and Production",
        type: "Workshop",
        room: "Auditorium G3",
        chair: "Dr. Astrid Lindholm (Chalmers)",
      },
      {
        time: "19:30 – 22:00",
        title: "Conference Banquet & Best Paper Award Ceremony",
        type: "Social",
        room: "Zunfthaus zur Meisen, Münsterhof",
      },
    ],
  },
  {
    id: "day3",
    label: "Day 3 · Oct 16",
    date: "Saturday, October 16, 2027",
    theme: "Applied Cryptography, Privacy & Closing Plenary",
    sessions: [
      {
        time: "09:30 – 10:30",
        title: "Keynote IV: Zero-Knowledge Auditing of Proprietary Algorithmic Decisions",
        type: "Plenary",
        room: "Auditorium G3",
        chair: "Dr. Claire Beaumont (INRIA Saclay)",
      },
      {
        time: "11:00 – 12:30",
        title: "Session 3A: Security, Privacy & Verifiable Computation",
        type: "Technical",
        room: "Room H101",
        chair: "Prof. Nadia Al-Mansoor (TU Munich)",
        papers: [
          {
            id: "ICRAIE-007",
            title: "Succinct Proofs of Training Data Lineage Under Differential Privacy",
            authors: "T. Vance, L. Moreau",
          },
          {
            id: "ICRAIE-052",
            title: "Hardware-Assisted Confidential Inference on RISC-V Enclaves",
            authors: "H. Zhang, M. Weber, A. Singh",
          },
        ],
      },
      {
        time: "13:30 – 15:00",
        title: "Workshop: Reproducibility Artifacts & Open Benchmarking Standards",
        type: "Workshop",
        room: "Room H102",
        chair: "ICRAIE Artifact Evaluation Committee",
      },
      {
        time: "15:15 – 16:00",
        title: "Closing Remarks & Handover to ICRAIE 2028",
        type: "Plenary",
        room: "Auditorium G3",
        chair: "Steering Committee",
      },
    ],
  },
];

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    name: "Prof. Martin Keller",
    role: "General Co-Chair",
    affiliation: "ETH Zürich",
    country: "Switzerland",
    group: "Organizing",
  },
  {
    name: "Prof. Elena Rossi",
    role: "General Co-Chair",
    affiliation: "University of Bologna",
    country: "Italy",
    group: "Organizing",
  },
  {
    name: "Prof. Thomas Lindner",
    role: "Program Committee Chair",
    affiliation: "TU Wien",
    country: "Austria",
    group: "Organizing",
  },
  {
    name: "Dr. Amara Osei",
    role: "Program Committee Co-Chair",
    affiliation: "University of Oxford",
    country: "United Kingdom",
    group: "Organizing",
  },
  {
    name: "Dr. Sabine Meier",
    role: "Local Arrangements & Finance Chair",
    affiliation: "ETH Zürich",
    country: "Switzerland",
    group: "Organizing",
  },
  {
    name: "Dr. Jonas Bergström",
    role: "Proceedings & Artifact Chair",
    affiliation: "Uppsala University",
    country: "Sweden",
    group: "Organizing",
  },
  {
    name: "Dr. Lukas Weber",
    role: "Track 1 Co-Chair",
    affiliation: "ETH Zürich",
    country: "Switzerland",
    group: "Program",
  },
  {
    name: "Prof. Priya Nair",
    role: "Track 1 Co-Chair",
    affiliation: "Indian Institute of Science",
    country: "India",
    group: "Program",
  },
  {
    name: "Prof. Matteo Conti",
    role: "Track 2 Co-Chair",
    affiliation: "Politecnico di Milano",
    country: "Italy",
    group: "Program",
  },
  {
    name: "Dr. Hannah Kim",
    role: "Track 2 Co-Chair",
    affiliation: "KAIST",
    country: "South Korea",
    group: "Program",
  },
  {
    name: "Prof. Kenji Takahashi",
    role: "Track 3 Co-Chair",
    affiliation: "University of Tokyo",
    country: "Japan",
    group: "Program",
  },
  {
    name: "Dr. Elena Popescu",
    role: "Track 3 Co-Chair",
    affiliation: "TU Delft",
    country: "Netherlands",
    group: "Program",
  },
  {
    name: "Prof. Sofia Álvarez",
    role: "Track 4 Co-Chair",
    affiliation: "UPC BarcelonaTech",
    country: "Spain",
    group: "Program",
  },
  {
    name: "Dr. David Okafor",
    role: "Track 4 Co-Chair",
    affiliation: "University of Edinburgh",
    country: "United Kingdom",
    group: "Program",
  },
  {
    name: "Dr. Astrid Lindholm",
    role: "Track 5 Co-Chair",
    affiliation: "Chalmers University of Technology",
    country: "Sweden",
    group: "Program",
  },
  {
    name: "Prof. Nadia Al-Mansoor",
    role: "Track 6 Co-Chair",
    affiliation: "Technical University of Munich",
    country: "Germany",
    group: "Program",
  },
  {
    name: "Prof. Jean-Luc Moreau",
    role: "Steering Committee Chair",
    affiliation: "EPFL",
    country: "Switzerland",
    group: "Steering",
  },
  {
    name: "Prof. Ingrid Solberg",
    role: "Steering Committee Member",
    affiliation: "NTNU Trondheim",
    country: "Norway",
    group: "Steering",
  },
  {
    name: "Prof. Arthur Pendelton",
    role: "Steering Committee Member",
    affiliation: "University of Waterloo",
    country: "Canada",
    group: "Steering",
  },
];

export const REGISTRATION_TIERS: RegistrationTier[] = [
  {
    category: "Regular Author / Partner Society Member",
    earlyBird: "CHF 580",
    standard: "CHF 690",
    onsite: "CHF 760",
    notes: "Includes proceedings access, lunches, welcome reception, and banquet ticket.",
  },
  {
    category: "Regular Non-Member",
    earlyBird: "CHF 680",
    standard: "CHF 790",
    onsite: "CHF 860",
    notes: "Includes proceedings access, lunches, welcome reception, and banquet ticket.",
  },
  {
    category: "Full-Time Student / Doctoral Consortium",
    earlyBird: "CHF 310",
    standard: "CHF 380",
    onsite: "CHF 430",
    notes: "Valid university student ID required. Includes lunches and welcome reception.",
  },
  {
    category: "Workshop-Only Pass (Day 2 or Day 3)",
    earlyBird: "CHF 210",
    standard: "CHF 250",
    onsite: "CHF 290",
    notes: "Access to all technical workshops and coffee breaks on the selected day.",
  },
];
