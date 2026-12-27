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
  photo?: string;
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
  acronym: "ICRAIE 2020",
  edition: "4th IEEE International Conference & Workshops",
  fullTitle: "International Conference on Recent Advances and Innovations in Engineering",
  dates: "December 1–3, 2020",
  location: "Jaipur, Rajasthan, India",
  venueShort: "Poornima College of Engineering",
  submissionPortal: "EasyChair Conference Management System",
  proceedingsPublisher: "IEEE Xplore Digital Library",
  isbn: "IEEE Record #50510",
  issn: "PDF eXpress ID: 51050XP",
  contactEmail: "maheshbundele@poornima.org",
  acceptanceRate: "≤ 25%",
  expectedDelegates: "3 Tracks",
  participatingCountries: "4 Keynotes",
};

export const IMPORTANT_DATES: ImportantDate[] = [
  {
    milestone: "Workshop Proposal Submission",
    date: "May 31, 2020",
    status: "Open",
    note: "Decisions communicated June 15, 2020 · CFP due June 30, 2020",
  },
  {
    milestone: "Full Paper & Tutorial Submission",
    date: "June 30, 2020",
    status: "Open",
    note: "Double-blind review via EasyChair (4–6 pages, A4 IEEE format)",
  },
  {
    milestone: "Acceptance Notification",
    date: "August 31, 2020",
    status: "Upcoming",
    note: "Oral, poster, or minor-correction acceptance decisions",
  },
  {
    milestone: "Camera-Ready Paper Submission",
    date: "October 30, 2020",
    status: "Upcoming",
    note: "IEEE PDF eXpress (ID: 51050XP) & similarity under 25%",
  },
  {
    milestone: "Registration & Conference",
    date: "Dec 1–3, 2020",
    status: "Conference",
    note: "Registration deadline Nov 15, 2020 · Workshops on Dec 3, 2020",
  },
];

export const KEYNOTE_SPEAKERS: KeynoteSpeaker[] = [
  {
    id: "k1",
    name: "Prof. Maria Ganzha",
    title: "Associate Professor & Tutorial Chair",
    affiliation: "Warsaw University of Technology",
    country: "Poland",
    initials: "MG",
    institutionCode: "WUT · PL",
    photo: "/images/poornima/prof-maria-ganzha.jpg",
    accentTone: "navy",
    disciplinePattern: "kinematics",
    talkTitle: "Keynote Address — Semantic Technologies & IoT Interoperability",
    scheduledSlot: "ICRAIE 2020 · December 1–3, 2020 · Poornima College of Engineering",
    abstract:
      "Principal Investigator of the SRIPAS team in the INTER-IoT project, focusing on semantic technologies and interoperability across heterogeneous Internet of Things platforms.",
    biography:
      "Maria Ganzha is an Associate Professor at the Warsaw University of Technology (Warsaw, Poland). She holds an MS and a PhD in mathematics from Moscow State University, Russia, and a Doctor of Science degree in Computer Science from the Polish Academy of Sciences. She has published close to 200 research papers, serves on editorial boards of 5 journals and a book series, and has been invited to program committees of more than 250 conferences.",
  },
  {
    id: "k2",
    name: "Prof. Rajkumar Buyya",
    title: "Redmond Barry Distinguished Professor & Director, CLOUDS Lab",
    affiliation: "University of Melbourne",
    country: "Australia",
    initials: "RB",
    institutionCode: "UMELB · AU",
    photo: "/images/poornima/prof-rajkumar-buyya.jpg",
    accentTone: "crimson",
    disciplinePattern: "control",
    talkTitle: "Keynote Address — Cloud Computing & Distributed Systems",
    scheduledSlot: "ICRAIE 2020 · December 1–3, 2020 · Poornima College of Engineering",
    abstract:
      "Insights from the Cloud Computing and Distributed Systems (CLOUDS) Laboratory at the University of Melbourne on scalable distributed architectures and commercializing cloud innovations.",
    biography:
      "Dr. Rajkumar Buyya is a Redmond Barry Distinguished Professor and Director of the CLOUDS Laboratory at the University of Melbourne, Australia, and founding CEO of Manjrasoft Pty Ltd. A former Australian Research Council Future Fellow (2012–2016) and IEEE Fellow, he is among the most highly cited authors in computer science and software engineering worldwide (h-index 123, 79,000+ citations). He served as founding Editor-in-Chief of IEEE Transactions on Cloud Computing and received the Scopus Researcher of the Year 2017 award.",
  },
  {
    id: "k3",
    name: "Prof. Paweł Gepner",
    title: "Platform Architect, High Performance Computing",
    affiliation: "Intel, France",
    country: "France",
    initials: "PG",
    institutionCode: "INTEL · FR",
    photo: "/images/poornima/prof-pawel-gepner.jpg",
    accentTone: "slate",
    disciplinePattern: "perception",
    talkTitle: "Keynote Address — High Performance Computing Architectures",
    scheduledSlot: "ICRAIE 2020 · December 1–3, 2020 · Poornima College of Engineering",
    abstract:
      "Perspectives from Intel's HPC architecture leadership on large-scale server development, fault-tolerant computing, and teraflop-class systems deployed across research and industry.",
    biography:
      "Paweł Gepner holds master's and PhD degrees in Computer Science from Warsaw University of Technology, Poland, and has authored 50 technical papers on Computer Science and Technology. Joining Intel in 1996, he became EMEA Architect focused on HPC in 2001 and has led server and HPC initiatives including fault-tolerant IA-32 systems, Bull's Itanium 2 system, and collaborations with TASK, SKODA, VW, and CERN.",
  },
  {
    id: "k4",
    name: "Mr. Kamarul Sahrin Said",
    title: "Senior Operations Manager",
    affiliation: "Intel, Malaysia",
    country: "Malaysia",
    initials: "KS",
    institutionCode: "INTEL · MY",
    photo: "/images/poornima/mr-kamarul-sahrin-said.jpg",
    accentTone: "ochre",
    disciplinePattern: "ethics",
    talkTitle: "Keynote Address — Global Hardware Manufacturing & Test Excellence",
    scheduledSlot: "ICRAIE 2020 · December 1–3, 2020 · Poornima College of Engineering",
    abstract:
      "Drawing on more than two decades across global semiconductor leaders, exploring operational excellence in manufacturing, test engineering, hardware design, and supply chain strategy.",
    biography:
      "Kamarul Sahrin Said received his B.E. in Electrical Engineering from the University of Illinois at Urbana-Champaign, USA in 1993. He is a senior technical leader with over twenty years of experience at Motorola, Intel, Cisco, and Altera Corporation across product development, hardware design, new factory start-up, manufacturing and test engineering, quality management, and global operations in Malaysia and China.",
  },
];

export const RESEARCH_TRACKS: ResearchTrack[] = [
  {
    id: "t1",
    code: "Track I",
    title: "Computer Science Engineering / Information Technology",
    chair: "Dr. Ajay Khunteta",
    chairAffiliation: "icraie.cse@poornima.org",
    summary:
      "Original and unpublished research spanning artificial intelligence, distributed computing, security, algorithms, data engineering, and intelligent software systems.",
    topics: [
      "Artificial Intelligence, Neural Networks & Soft Computing",
      "Automated Software Engineering & Computer Algorithms",
      "Parallel, Distributed, Mobile & High Performance Computing",
      "Security, Cryptography & Internet of Things (IoT)",
      "Data Mining, Warehousing & Big Data Applications",
      "Natural Language Processing & ICT for Healthcare",
    ],
  },
  {
    id: "t2",
    code: "Track II",
    title: "Electronics & Communication Engineering",
    chair: "Track Chair (ECE)",
    chairAffiliation: "icraie.ece@poornima.org",
    summary:
      "Advances in wireless communications, digital signal processing, VLSI/chip design, embedded systems, remote sensing, and nanoelectronics.",
    topics: [
      "Wireless Communication, Sensor & Cognitive Radio Networks",
      "Digital Signal Processing & Modulation Techniques",
      "VLSI, VHDL, System-On-Chip & Real-Time Embedded Systems",
      "Remote Sensing, Radar & Satellite Communications",
      "Smart Antennas, RF ICs, EMI/EMC & Optical Communications",
      "Nanoelectronics, Quantum Computing & Vehicular Electronics",
    ],
  },
  {
    id: "t3",
    code: "Track III",
    title: "Electrical Engineering",
    chair: "Dr. Surendra Yadav",
    chairAffiliation: "icraie.ee@poornima.org",
    summary:
      "Research in renewable energy, power system stability, smart and micro grids, power electronics drives, high voltage engineering, and electric vehicles.",
    topics: [
      "Renewable Energy Sources, Smart & Micro Grids",
      "Power System Stability, Control & Optimization",
      "Power Electronics Drives, Control & Power Quality",
      "Hybrid Electrical Vehicles & Wireless Power Transmission",
      "High Voltage AC/DC, Insulation & Lightning Protection",
      "SCADA, Energy Efficiency & Audit, Electrical Machines",
    ],
  },
  {
    id: "t4",
    code: "Workshops",
    title: "Workshops & Tutorials (ICRAIE 2020)",
    chair: "Marcin Paprzycki / Surendra Yadav",
    chairAffiliation: "icraie.wschair@poornima.org",
    summary:
      "One-day (6–7 hour) workshops held in parallel on 3 December 2020 alongside full-day (6 hour) and half-day (3 hour) tutorials chaired by Maria Ganzha and Yogesh Singh.",
    topics: [
      "Big Data & Pervasive Computing",
      "Software Defined Networking / NFV & Hardware Security",
      "Smart City & Wearable Sensors Devices and Technologies",
      "Smart Grid, Micro Grids & Renewable Energy",
      "Thin Film Technology",
      "Image & Video Processing and Wireless Sensor Networks",
    ],
  },
];

export const SCHEDULE_DAYS: ScheduleDay[] = [
  {
    id: "day1",
    label: "Day 1 · Dec 1",
    date: "Tuesday, December 1, 2020",
    theme: "Opening Session, Plenary Keynotes & Technical Presentations",
    sessions: [
      {
        time: "Day 1",
        title: "Opening Ceremony & Welcome Address (UiTM Kedah & Poornima College of Engineering)",
        type: "Plenary",
        room: "Main Auditorium · Poornima College of Engineering",
        chair: "Organizing Chairs",
      },
      {
        time: "Keynote",
        title: "Keynote Lecture: Prof. Maria Ganzha — Warsaw University of Technology",
        type: "Plenary",
        room: "Main Auditorium",
        chair: "Prof. Maria Ganzha (Poland)",
      },
      {
        time: "Keynote",
        title: "Keynote Lecture: Prof. Rajkumar Buyya — University of Melbourne",
        type: "Plenary",
        room: "Main Auditorium",
        chair: "Prof. Rajkumar Buyya (Australia)",
      },
      {
        time: "Oral",
        title: "Track I Sessions: Computer Science Engineering / Information Technology",
        type: "Technical Session",
        track: "Track I",
        room: "Track I Hall · icraie.cse@poornima.org",
        chair: "Oral format: 15 min presentation + 3–5 min Q&A",
      },
    ],
  },
  {
    id: "day2",
    label: "Day 2 · Dec 2",
    date: "Wednesday, December 2, 2020",
    theme: "Industry Keynotes, Track II & III Sessions & Poster Display",
    sessions: [
      {
        time: "Keynote",
        title: "Keynote Lecture: Prof. Paweł Gepner — Intel, France",
        type: "Plenary",
        room: "Main Auditorium",
        chair: "Prof. Paweł Gepner (France)",
      },
      {
        time: "Keynote",
        title: "Keynote Lecture: Mr. Kamarul Sahrin Said — Intel, Malaysia",
        type: "Plenary",
        room: "Main Auditorium",
        chair: "Mr. Kamarul Sahrin Said (Malaysia)",
      },
      {
        time: "Oral",
        title: "Track II Sessions: Electronics & Communication Engineering",
        type: "Technical Session",
        track: "Track II",
        room: "Track II Hall · icraie.ece@poornima.org",
        chair: "Oral format: 15 min presentation + 3–5 min Q&A",
      },
      {
        time: "Oral",
        title: "Track III Sessions: Electrical Engineering",
        type: "Technical Session",
        track: "Track III",
        room: "Track III Hall · icraie.ee@poornima.org",
        chair: "Oral format: 15 min presentation + 3–5 min Q&A",
      },
      {
        time: "Poster",
        title: "Poster Presentations (3–4 A3 size posters per paper)",
        type: "Poster & Demo",
        room: "Exhibition & Poster Area",
      },
    ],
  },
  {
    id: "day3",
    label: "Day 3 · Dec 3",
    date: "Thursday, December 3, 2020",
    theme: "Parallel One-Day Workshops & Tutorials",
    sessions: [
      {
        time: "Full Day",
        title: "Parallel Workshops (6–7 hours): Big Data, SDN/NFV, Smart City, Smart Grid & IoT",
        type: "Workshop",
        track: "Workshops",
        room: "Seminar Rooms · icraie.wschair@poornima.org",
        chair: "Marcin Paprzycki & Surendra Yadav",
      },
      {
        time: "Tutorial",
        title: "Half-Day (3 hr) & Full-Day (6 hr) Tutorials",
        type: "Workshop",
        track: "Workshops",
        room: "Tutorial Halls · icraie.tutorialchair@poornima.edu.in",
        chair: "Maria Ganzha & Yogesh Singh",
      },
      {
        time: "Closing",
        title: "Valedictory Session & Outstanding Paper Award Recognition",
        type: "Plenary",
        room: "Main Auditorium",
      },
    ],
  },
];

// Committees data preserved from the previous ICRAIE '25 website (sites.google.com/view/icraie25)
export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  { name: "Professor Ts. Dr. Sim Yee Wai", role: "General Chair", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Dr. Mahesh Bundele", role: "General Chair", affiliation: "Poornima College of Engineering", country: "India" },
  { name: "Assoc. Prof. Ts. Dr. Choo Hui Leng", role: "General Co-Chair", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Assoc. Prof. Dr. Noor Ayuni binti Che Zakaria", role: "General Co-Chair", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Ts. Dr. Tan Ming Hui", role: "Organizing Chair", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Ir. Dr. Phang Swee King", role: "Organizing Chair", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Dr. Nurul 'Atiqah Bt Ahmad", role: "Finance Chair", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Ir. Ts. Dr. Muhammad Amir Aziat Bin Ishak", role: "Secretariat", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Dr. Bahman Nasiri Tabrizi", role: "Publicity Chair", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Dr. Praveena Nair A/P Sivasankaran", role: "Publicity Chair", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Dr. Fazliyatul Azwa Binti Md Rezali", role: "Publication Chair", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Ir. Noor Idayu Mohd Tahir", role: "Publication Chair", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Ts. Dr. Lee Ching Hao", role: "Publication Chair", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Dr. Hafisoh Binti Ahmad", role: "Registration Chair", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Dr. Noor Zafirah Binti Abu Bakar", role: "Registration Chair", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Ts. Dr. Ku Pei Xuan", role: "Event Chair", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Prof. Ir. Dr. Jonathan Goh Hui Hwang", role: "Advisory Committee", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Prof. Dr. Yap Pow Seng", role: "Advisory Committee", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Assoc. Prof. Ir. Dr. Pang Wai Leong", role: "Advisory Committee", affiliation: "Taylor's University", country: "Malaysia" },
  { name: "Assoc. Prof. Dr. Abdulkareem Sh. Mahdi Al-Obaidi", role: "Advisory Committee", affiliation: "Taylor's University", country: "Malaysia" },
];

export const REGISTRATION_TIERS: RegistrationTier[] = [
  {
    category: "IEEE Member — Student",
    earlyBird: "$250",
    standard: "$200",
    onsite: "$150",
    includes: "Indian (INR): 7,000 Full Package · 6,000 Main Conference · 5,000 Workshop. Student ID required.",
  },
  {
    category: "IEEE Member — Professional",
    earlyBird: "$350",
    standard: "$300",
    onsite: "$250",
    includes: "Indian (INR): 8,000 Full Package · 7,000 Main Conference · 6,000 Workshop. IEEE ID required.",
  },
  {
    category: "IEEE Member — Industry",
    earlyBird: "$450",
    standard: "$400",
    onsite: "$350",
    includes: "Indian (INR): 9,000 Full Package · 8,000 Main Conference · 7,000 Workshop. IEEE ID required.",
  },
  {
    category: "IEEE Non-Member — Student",
    earlyBird: "$350",
    standard: "$250",
    onsite: "$200",
    includes: "Indian (INR): 8,000 Full Package · 7,000 Main Conference · 6,000 Workshop. Full-time student proof required.",
  },
  {
    category: "IEEE Non-Member — Professional",
    earlyBird: "$450",
    standard: "$400",
    onsite: "$350",
    includes: "Indian (INR): 9,000 Full Package · 8,000 Main Conference · 7,000 Workshop.",
  },
  {
    category: "IEEE Non-Member — Industry",
    earlyBird: "$550",
    standard: "$500",
    onsite: "$450",
    includes: "Indian (INR): 10,000 Full Package · 9,000 Main Conference · 8,000 Workshop.",
  },
  {
    category: "Attendee (Non-Author)",
    earlyBird: "$150",
    standard: "$150",
    onsite: "$100",
    includes: "Indian (INR): 3,000 Full Package · 2,000 Main Conference · 2,000 Workshop. Kit, tea & lunch.",
  },
];

export const ACADEMIC_PARTNERS = [
  { name: "Poornima College of Engineering", role: "Collaborating Host · Jaipur" },
  { name: "UiTM Kedah Branch", role: "Organizing Institution · Malaysia" },
  { name: "IEEE Delhi Section", role: "Technical & Financial Sponsor" },
  { name: "IEEE Computer Society, Poland", role: "Technical Co-Sponsor" },
  { name: "IEEE Poland Section CIS Chapter", role: "Technical Co-Sponsor" },
  { name: "IEEE IE/IA Joint Chapter, Malaysia", role: "Technical Co-Sponsor" },
];
