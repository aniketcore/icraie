export const siteConfig = {
  shortName: "ICRAIE 2027",
  edition: "11th Edition",
  fullName:
    "11th IEEE International Conference and Workshops on Recent Advances and Innovations in Engineering",
  ieeeRecord: "IEEE Record #50510",
  theme: "Recent Advances and Innovations in Engineering",
  dates: "1 – 3 December 2027",
  venueShort: "Poornima College of Engineering",
  city: "Jaipur, Rajasthan, India",
  email: "maheshbundele@poornima.org",
  copyright: "© 2027 Poornima College of Engineering. All Rights Reserved.",
  links: {
    paperSubmission: "https://www.icraie.poornima.org/Call_for_Papers.html",
    ieeeTemplate: "https://www.ieee.org/conferences/publishing/templates.html",
    registrationPortal: "https://www.icraie.poornima.org/Registration.html",
    programBookletView: "https://www.icraie.poornima.org/",
    programBookletPreview: "https://www.icraie.poornima.org/",
    venueMap:
      "https://www.google.com/maps/search/?api=1&query=Poornima+College+of+Engineering+Sitapura+Jaipur+302022+India",
  },
};

export interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Announcement",
    children: [
      { label: "Call for Papers", href: "/announcement/call-for-papers" },
      { label: "Author Guidelines", href: "/conference/authors-guideline" },
      { label: "Call for Workshops", href: "/announcement/call-for-workshops" },
      { label: "Call for Tutorials", href: "/announcement/call-for-tutorials" },
      { label: "Call for Sponsorship", href: "/call-for-sponsors" },
      { label: "Important Dates", href: "/announcement/important-dates" },
    ],
  },
  {
    label: "Conference",
    children: [
      { label: "Keynote Speakers", href: "/conference/keynote-speakers" },
      { label: "Author's Guideline", href: "/conference/authors-guideline" },
      {
        label: "Final Manuscript Submission",
        href: "/conference/final-manuscript-submission",
      },
      { label: "Schedule", href: "/schedule" },
      { label: "Program Booklet", href: "/program-booklet" },
    ],
  },
  {
    label: "Committee",
    children: [
      { label: "Advisory Committee", href: "/committee/advisory-committee" },
      { label: "Organizing Committee", href: "/committee/organizing-committee" },
      { label: "Technical Committee", href: "/committee/technical-committee" },
    ],
  },
  { label: "Registration", href: "/registration" },
  { label: "Venue", href: "/venue" },
  {
    label: "More",
    children: [
      { label: "Past Events", href: "/more/past-events" },
      { label: "IEEE No-Show Policy", href: "/more/ieee-no-show-policy" },
      { label: "Disclaimer", href: "/more/disclaimer" },
    ],
  },
  { label: "Contact", href: "/contact-us" },
];

export const importantDates = [
  { label: "Workshop Proposal Submission", date: "31 May 2027" },
  { label: "Full Paper & Tutorial Submission", date: "30 June 2027" },
  { label: "Acceptance Notification", date: "31 August 2027" },
  { label: "Camera-Ready Submission (Reg: 15 Nov)", date: "30 October 2027" },
  { label: "Conference Dates", date: "1 – 3 December 2027", highlight: true },
];

export const conferenceTopics = [
  {
    title: "Track I: Computer Science Engineering / Information Technology",
    items: [
      "Artificial Intelligence, Neural Networks & Soft Computing",
      "Genetic Algorithms, Optimization & Computer Algorithms",
      "Automated Software Engineering & Computational Intelligence",
      "Parallel, Distributed, Mobile & High Performance Computing",
      "Security, Cryptography & Internet of Things (IoT)",
      "Data Mining, Big Data, NLP & ICT for Healthcare",
    ],
  },
  {
    title: "Track II: Electronics & Communication Engineering",
    items: [
      "Wireless Communication, Sensor & Cognitive Radio Networks",
      "Digital Signal Processing & Modulation Techniques",
      "VLSI, VHDL, System-On-Chip & Real-Time Embedded Systems",
      "Remote Sensing, Radar & Satellite Communications",
      "Smart Antennas, RF ICs, EMI/EMC & Optical Communications",
      "Nanoelectronics, Quantum Computing & Vehicular Electronics",
    ],
  },
  {
    title: "Track III: Electrical Engineering",
    items: [
      "Renewable Energy Sources, Smart & Micro Grids",
      "Power System Stability, Control & Optimization",
      "Power Electronics Drives, Control & Power Quality",
      "Hybrid Electrical Vehicles & Wireless Power Transmission",
      "High Voltage AC/DC, Insulation & Lightning Protection",
      "SCADA, Energy Efficiency & Audit, Electrical Machines",
    ],
  },
  {
    title: "Workshops & Tutorials (3 December 2027)",
    items: [
      "Big Data & Pervasive Computing",
      "Software Defined Networking / NFV & Hardware Security",
      "Smart City & Wearable Sensors Devices and Technologies",
      "Smart Grid, Micro Grids & Renewable Energy",
      "Thin Film Technology",
      "Image & Video Processing and Wireless Sensor Networks",
    ],
  },
];

export const organizers = [
  {
    role: "Organized By",
    name: "Universiti Teknologi MARA (UiTM) Kedah Branch",
    location: "Sungai Petani, Kedah, Malaysia",
  },
  {
    role: "In Collaboration With",
    name: "Poornima College of Engineering",
    location: "Jaipur, Rajasthan, India",
  },
  {
    role: "Technical & Financial Sponsor",
    name: "IEEE Delhi Section",
    location: "Co-sponsored with IEEE CS Poland, CIS & IE/IA Malaysia",
  },
];

export const keynoteSpeakers = [
  {
    name: "Prof. Maria Ganzha",
    initials: "MG",
    photo: "/images/poornima/prof-maria-ganzha.jpg",
    title: "Associate Professor & Tutorial Chair",
    affiliation: "Warsaw University of Technology, Poland",
    focus: "Semantic Technologies & IoT Interoperability",
    bio: "Maria Ganzha is an Associate Professor at the Warsaw University of Technology (Warsaw, Poland). She holds an MS and a PhD in mathematics from Moscow State University, Russia, and a Doctor of Science degree in Computer Science from the Polish Academy of Sciences. She has published close to 200 research papers, serves on editorial boards of 5 journals and a book series, and has been invited to program committees of more than 250 conferences. She is also the Principal Investigator of the SRIPAS team in the INTER-IoT project.",
  },
  {
    name: "Prof. Rajkumar Buyya",
    initials: "RB",
    photo: "/images/poornima/prof-rajkumar-buyya.jpg",
    title: "Redmond Barry Distinguished Professor & Director, CLOUDS Lab",
    affiliation: "University of Melbourne, Australia",
    focus: "Cloud Computing & Distributed Systems",
    bio: "Dr. Rajkumar Buyya is a Redmond Barry Distinguished Professor and Director of the Cloud Computing and Distributed Systems (CLOUDS) Laboratory at the University of Melbourne, Australia, and founding CEO of Manjrasoft Pty Ltd. A former Australian Research Council Future Fellow (2012–2016), IEEE Fellow, and founding Editor-in-Chief of IEEE Transactions on Cloud Computing, he is among the most highly cited authors in computer science and software engineering worldwide (h-index 123, g-index 271, 79,000+ citations) and received the Scopus Researcher of the Year 2017 award.",
  },
  {
    name: "Prof. Paweł Gepner",
    initials: "PG",
    photo: "/images/poornima/prof-pawel-gepner.jpg",
    title: "Platform Architect, High Performance Computing",
    affiliation: "Intel, France",
    focus: "High Performance Computing & Server Architecture",
    bio: "Paweł Gepner holds master's and PhD degrees in Computer Science from Warsaw University of Technology, Poland, and has authored 50 technical papers on Computer Science and Technology. Joining Intel in 1996, he became EMEA Architect focused on HPC in 2001 and has led server and HPC development projects including fault-tolerant IA-32 systems, Bull's Itanium 2 system, and collaborations with TASK, SKODA, VW, and CERN.",
  },
  {
    name: "Mr. Kamarul Sahrin Said",
    initials: "KS",
    photo: "/images/poornima/mr-kamarul-sahrin-said.jpg",
    title: "Senior Operations Manager",
    affiliation: "Intel, Malaysia",
    focus: "Global Hardware Manufacturing & Test Engineering",
    bio: "Kamarul Sahrin Said received his B.E. in Electrical Engineering from the University of Illinois at Urbana-Champaign, USA in 1993. He is a senior technical leader with more than twenty years of experience across Motorola, Intel, Cisco, and Altera Corporation in product development, hardware design, new factory start-up, manufacturing and test engineering, quality management, and global supply chain operations in Malaysia and China.",
  },
];

export const registrationNotes = [
  "IEEE Member — Full Conference / Main Conference / Workshop: Student $250 / $200 / $150 (INR 7,000 / 6,000 / 5,000); Professional $350 / $300 / $250 (INR 8,000 / 7,000 / 6,000); Industry $450 / $400 / $350 (INR 9,000 / 8,000 / 7,000).",
  "IEEE Non-Member — Full Conference / Main Conference / Workshop: Student $350 / $250 / $200 (INR 8,000 / 7,000 / 6,000); Professional $450 / $400 / $350 (INR 9,000 / 8,000 / 7,000); Industry $550 / $500 / $450 (INR 10,000 / 9,000 / 8,000).",
  "Attendee (Non-Author): Full Conference $150 (INR 3,000), Main Conference $150 (INR 2,000), Workshop $100 (INR 2,000).",
  "Registration fee includes conference kit/material, tea breaks, lunch, and Gala dinner (per Registration page); accommodation is not included (limited paid hostel accommodation available on prior request).",
  "Payment may be made via Demand Draft (payable at Jaipur), NEFT, or Wire Transfer (Bank of India, Savings). Extra pages beyond 6 incur 500 INR / USD 50 per page.",
  "At least one author must register and present each accepted paper for IEEE Xplore submission. Full-time student proof is required for student rates, and no refunds are permitted.",
  "Soft copy submission (named with PAPER ID) is sent by track: Track I (icraie.cse@poornima.org), Track II (icraie.ece@poornima.org), Track III (icraie.ee@poornima.org).",
];

export const sponsorTiers = [
  {
    name: "Gold Patron",
    amount: "INR 200,000 (USD 3,000)",
    highlight: true,
    benefits: [
      "Three free conference registrations and two tutorial registrations.",
      "Acknowledgement in the General Chair's statement in the conference proceedings.",
      "A coffee break designated as supported by your company.",
      "Two stalls for exhibiting products.",
      "One page coverage about the company in the middle of the Conference Souvenir.",
    ],
  },
  {
    name: "Silver Patron",
    amount: "INR 100,000 (USD 1,500)",
    highlight: false,
    benefits: [
      "One free conference registration (in place of a one-day pass).",
      "Acknowledgement in the General Chair's statement in the conference proceedings.",
      "Listing of company name and logo on all conference and workshop proceedings.",
      "Two stalls for exhibiting products and one page in the Conference Souvenir.",
    ],
  },
  {
    name: "Bronze Patron",
    amount: "INR 50,000 (USD 750)",
    highlight: false,
    benefits: [
      "One free day pass.",
      "Listing of company name and logo (if provided) on the conference website.",
      "Acknowledgement in the General Chair's statement in the conference proceedings.",
      "One stall for exhibiting products.",
    ],
  },
];

export const advisoryCommittee = [
  {
    name: "Prof. Ir. Dr. Jonathan Goh Hui Hwang",
    affiliation: "Taylor's University, Malaysia",
  },
  {
    name: "Prof. Dr. Yap Pow Seng",
    affiliation: "Taylor's University, Malaysia",
  },
  {
    name: "Assoc. Prof. Ir. Dr. Pang Wai Leong",
    affiliation: "Taylor's University, Malaysia",
  },
  {
    name: "Assoc. Prof. Dr. Abdulkareem Sh. Mahdi Al-Obaidi",
    affiliation: "Taylor's University, Malaysia",
  },
  {
    name: "Ir. Dr. Phang Siew Wei",
    affiliation: "Taylor's University, Malaysia",
  },
  {
    name: "Dr. Firnaaz Ahamed",
    affiliation: "Taylor's University, Malaysia",
  },
  {
    name: "Ts. Dr. Steve Teoh Chee Hooi",
    affiliation: "Taylor's University, Malaysia",
  },
];

export const organizingCommittee = [
  {
    role: "General Chair",
    members: ["Professor Ts. Dr. Sim Yee Wai", "Dr. Mahesh Bundele"],
  },
  {
    role: "General Co-Chair",
    members: [
      "Associate Professor Ts. Dr. Choo Hui Leng",
      "Associate Professor Dr. Noor Ayuni binti Che Zakaria",
    ],
  },
  {
    role: "Organizing Chair",
    members: ["Ts. Dr. Tan Ming Hui", "Ir. Dr. Phang Swee King"],
  },
  {
    role: "Finance Chair",
    members: ["Dr. Nurul 'Atiqah Bt Ahmad"],
  },
  {
    role: "Secretariat",
    members: ["Ir. Ts. Dr. Muhammad Amir Aziat Bin Ishak"],
  },
  {
    role: "Publicity Chair",
    members: ["Dr. Bahman Nasiri Tabrizi", "Dr. Praveena Nair A/P Sivasankaran"],
  },
  {
    role: "Publication Chair",
    members: [
      "Dr. Fazliyatul Azwa Binti Md Rezali",
      "Ir. Noor Idayu Mohd Tahir",
      "Ts. Dr. Lee Ching Hao",
    ],
  },
  {
    role: "Registration Chair",
    members: ["Dr. Hafisoh Binti Ahmad", "Dr. Noor Zafirah Binti Abu Bakar"],
  },
  {
    role: "Event Chair",
    members: ["Ts. Dr. Ku Pei Xuan"],
  },
  {
    role: "Committee Members",
    members: [
      "Associate Professor Ir. Dr. Rifqi Irzuan Bin Abdul Jalal",
      "Associate Professor Ts. Dr. Goh Wei Wei",
      "Ir. Ts. Dr. Nagentrau A/L Muniandy",
      "Ir. Dr. Amares Singh",
      "Ts. Dr. Sachin Sharma A/L Ashok Kumar",
    ],
  },
];

export const technicalCommittee = [
  { name: "Prof. Dr. Chong Kok Keong", affiliation: "Universiti Tunku Abdul Rahman, Malaysia" },
  { name: "Dr. Tan Woei Chong", affiliation: "Tunku Abdul Rahman University of Management and Technology, Malaysia" },
  { name: "Ts. Dr. Lee Han Kee", affiliation: "Universiti Tunku Abdul Rahman, Malaysia" },
  { name: "Dr. Felicia Wong Yen Myan", affiliation: "Hong Kong University of Science and Technology (Guangzhou), China" },
  { name: "Ir. Dr. Yang Chuan Choong", affiliation: "International Islamic University Malaysia, Malaysia" },
  { name: "Dr. Soon Kok Heng", affiliation: "Swinburne University of Technology Sarawak, Malaysia" },
  { name: "Assoc. Prof. Dr. Gavin Lai Nai Yeen", affiliation: "University of Nottingham Ningbo China, China" },
  { name: "Ir. Ts. Dr. Koay Seong Chun", affiliation: "Universiti Tunku Abdul Rahman, Malaysia" },
  { name: "Ts. Dr. Chan Ming Yeng", affiliation: "Tunku Abdul Rahman University of Management and Technology, Malaysia" },
  { name: "Ts. Dr. Ho Shuh Huey", affiliation: "Tunku Abdul Rahman University of Management and Technology, Malaysia" },
  { name: "Ts. Dr. Miko Chang May Lee", affiliation: "Swinburne University of Technology Sarawak, Malaysia" },
  { name: "Ir. Dr. Wong Wei Ru", affiliation: "Universiti Malaya, Malaysia" },
  { name: "Dr. Soong Ming Foong", affiliation: "Universiti Malaya, Malaysia" },
  { name: "Ir. Dr. Soon Kian Lun", affiliation: "Asia Pacific University of Technology and Innovation, Malaysia" },
  { name: "Ir. Dr. Mun Hou Kit", affiliation: "Universiti Tunku Abdul Rahman, Malaysia" },
  { name: "Dr. Hoon Yap", affiliation: "Universiti Tunku Abdul Rahman, Malaysia" },
  { name: "Dr. Ho Hann Woei", affiliation: "Universiti Sains Malaysia, Malaysia" },
  { name: "Dr. Zhou Ye", affiliation: "Universiti Sains Malaysia, Malaysia" },
  { name: "Dr. Yu Kok Hwa", affiliation: "Universiti Sains Malaysia, Malaysia" },
  { name: "Prof. Dr. Ari Happonen", affiliation: "Lappeenranta-Lahti University of Technology (LUT), Finland" },
  { name: "Assoc. Prof. Dr. Wang Biao", affiliation: "Nanjing University of Aeronautics and Astronautics, China" },
  { name: "Assoc. Prof. Dr. Jaganatha Pandian", affiliation: "Vellore Institute of Technology, India" },
  { name: "Dr. Jeffrey Chin Kong Leong", affiliation: "Universiti Tunku Abdul Rahman, Malaysia" },
  { name: "Assoc. Prof. Ir. Ts. Dr. Florence Choong Chiao Mei", affiliation: "Heriot-Watt University Malaysia, Malaysia" },
  { name: "Ts. Dr. Nishata Royan A/P Rajendran Royan", affiliation: "University of Wollongong Malaysia, Malaysia" },
  { name: "Dr. S. Kanna A/L Subramaniyan", affiliation: "Universiti Tun Hussein Onn Malaysia, Malaysia" },
  { name: "Ir. Ts. Dr. Saifulnizan Bin Jamian", affiliation: "Universiti Tun Hussein Onn Malaysia, Malaysia" },
  { name: "Ir. Ts. Dr. Reena Sri Selvarajan", affiliation: "Asia Pacific University of Technology and Innovation, Malaysia" },
  { name: "Ir. Dr. Mohd Azman bin Abas", affiliation: "Universiti Teknologi Malaysia, Malaysia" },
  { name: "Assoc. Prof. Ir. Dr. Irnie Azlin Zakaria", affiliation: "Universiti Teknologi MARA, Malaysia" },
  { name: "Assoc. Prof. Dr. Samsul Haimi Bin Dahlan", affiliation: "Universiti Tun Hussein Onn Malaysia, Malaysia" },
  { name: "Ts. Pyi Phyo Aung", affiliation: "Sunway University, Malaysia" },
  { name: "Assoc. Prof. Dr. Lim Einly", affiliation: "Universiti Malaya, Malaysia" },
  { name: "Ir. Ts. Dr. Mohd Faizal Fauzan", affiliation: "Universiti Kebangsaan Malaysia, Malaysia" },
  { name: "Dr. Chan Bee Ting", affiliation: "University of Nottingham Malaysia, Malaysia" },
  { name: "Ir. Ts. Dr. Tajul Adli Abdul Razak", affiliation: "Universiti Kuala Lumpur, Malaysia" },
  { name: "Dr. Muhammad Nur Farhan Saniman", affiliation: "Universiti Kuala Lumpur, Malaysia" },
  { name: "Dr. Fareez Abdullah", affiliation: "Heriot-Watt University Malaysia, Malaysia" },
  { name: "Dr. Shafizal Mat", affiliation: "Universiti Teknikal Malaysia Melaka, Malaysia" },
  { name: "Dr. Daing Mohamad Nafiz Daing Idris", affiliation: "Universiti Malaysia Pahang, Malaysia" },
  { name: "Prof. Ravi Kumar Sharma", affiliation: "Manipal University Jaipur, India" },
  { name: "Prof. Giedrius Janušas", affiliation: "Kaunas University of Technology, Lithuania" },
  { name: "Dr. King Yeong Jin", affiliation: "SEGi University, Malaysia" },
  { name: "Prof. Dr. Andhe Satyanarayana Murthy", affiliation: "Malla Reddy University, India" },
  { name: "Dr. Melody Kimi", affiliation: "Universiti Malaysia Sarawak, Malaysia" },
];

export const venueInfo = {
  name: "Poornima College of Engineering, Jaipur",
  addressLines: [
    "Poornima College of Engineering",
    "ISI-6, RIICO Institutional Area, Goner Road",
    "Sitapura, Jaipur – 302022",
    "Rajasthan, India",
  ],
  description: [
    "Poornima College of Engineering (PCE), established in 2000, is the flagship institution of the Poornima Group of Colleges in Jaipur, Rajasthan, India. It offers seven B.Tech. programs (Computer Engineering, Electronics & Communication Engineering, Electrical Engineering, Electronics & Instrumentation Engineering, Information Technology, Mechanical Engineering, and Civil Engineering) along with two M.Tech. programs (Computer Engineering and VLSI Design).",
    "ICRAIE 2027 is organized by Universiti Teknologi MARA (UiTM) Kedah Branch, Malaysia in collaboration with Poornima College of Engineering, Jaipur, with IEEE Delhi Section as technical and financial sponsor.",
  ],
  nearby: [
    { place: "Sanganer Airport (Jaipur International Airport)", distance: "~12 km" },
    { place: "Durgapura Railway Station", distance: "~15 km" },
    { place: "Sindhi Camp Bus Stand (NH-8, NH-11, NH-12)", distance: "~22 km" },
    { place: "Jaipur Main Railway Station", distance: "~23 km" },
  ],
};

export const pastEvents = [
  { year: "2019", label: "ICRAIE 2019", href: "http://icraie.poornima.org/ICRAIE2019/index.html" },
  { year: "2018", label: "ICRAIE 2018", href: "http://icraie.poornima.org/ICRAIE2018/index.html" },
  { year: "2016", label: "ICRAIE 2016", href: "http://icraie.poornima.org/ICRAIE2016/index.html" },
  { year: "2014", label: "ICRAIE 2014", href: "http://icraie.poornima.org/ICRAIE2014/index.html" },
];
