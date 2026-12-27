export const siteConfig = {
  shortName: "ICRAIE 2025",
  edition: "9th Edition",
  fullName:
    "9th International Conference on Recent Advances and Innovations in Engineering",
  ieeeRecord: "IEEE Record #65839",
  theme: "Advanced Technologies for a Sustainable and Automated Future",
  dates: "23 – 24 August 2025",
  venueShort: "Taylor's University Lakeside Campus",
  city: "Kuala Lumpur, Malaysia",
  email: "ICRAIE25@taylors.edu.my",
  copyright: "© 2025 Taylor's University. All Rights Reserved.",
  links: {
    paperSubmission: "https://edas.info/newPaper.php?c=33236",
    ieeeTemplate: "https://www.ieee.org/conferences/publishing/templates.html",
    registrationPortal:
      "https://taylorspay.taylors.edu.my/TaylorsPay/TEPP/9D3B20774CED69158BE2BA3AAFFC4BEBF9E4A5FFD04F510EE6D493F7E75A802C",
    programBookletView:
      "https://drive.google.com/file/d/16Adn96gRkpDl6bP5L4kGLEwm5gL0RNZe/view",
    programBookletPreview:
      "https://drive.google.com/file/d/16Adn96gRkpDl6bP5L4kGLEwm5gL0RNZe/preview",
    venueMap:
      "https://www.google.com/maps/search/?api=1&query=Taylor%27s+University+Lakeside+Campus+Subang+Jaya+Malaysia",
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
  { label: "Sponsors", href: "/call-for-sponsors" },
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
  { label: "Full Paper Submission Deadline", date: "30 June 2025" },
  { label: "Acceptance Notification", date: "15 July 2025" },
  { label: "Registration Deadline", date: "31 July 2025" },
  { label: "Final Paper Submission Deadline", date: "31 July 2025" },
  { label: "Conference Dates", date: "23 – 24 August 2025", highlight: true },
];

export const conferenceTopics = [
  {
    title: "Artificial Intelligence, Cybersecurity & Machine Learning in Engineering",
    items: [
      "AI-driven design and optimization",
      "Predictive maintenance and smart diagnostics",
      "Securing industrial control systems",
      "Cyber-physical security",
      "Blockchain for engineering applications",
    ],
  },
  {
    title: "Internet of Things (IoT) & Smart Systems",
    items: [
      "IoT in industrial automation",
      "Smart cities and infrastructure",
      "Cyber-physical systems",
    ],
  },
  {
    title: "Advanced Materials & Nanotechnology",
    items: [
      "Nanomaterials for engineering applications",
      "Advanced composites and smart materials",
      "3D printing and additive manufacturing",
    ],
  },
  {
    title: "Robotics, Automation & Industry 4.0",
    items: [
      "Autonomous systems and robots in industry and other fields",
      "Human-robot interaction",
      "Robotic control and perception",
      "Digital twins and simulation",
      "Smart factories and lean manufacturing",
    ],
  },
  {
    title: "Transportation & Automotive Engineering",
    items: [
      "Electric and autonomous vehicles",
      "Smart transportation systems and infrastructure",
    ],
  },
  {
    title: "Computer Science & Engineering",
    items: [
      "Software engineering and development",
      "Computer architecture and hardware",
      "Databases and big data",
      "Cybersecurity and data protection",
    ],
  },
  {
    title: "Aerospace Engineering",
    items: [
      "Unmanned aerial systems (UAS)",
      "Space exploration technologies",
      "Advanced propulsion and materials for aerospace",
    ],
  },
  {
    title: "Energy Systems & Power Engineering",
    items: [
      "Smart grids and energy storage",
      "Renewable energy integration",
      "Renewable energy technologies",
      "Energy efficiency technologies",
    ],
  },
];

export const organizers = [
  {
    role: "Organized By",
    name: "Taylor's University",
    location: "Subang Jaya, Selangor, Malaysia",
  },
  {
    role: "In Collaboration With",
    name: "Poornima College of Engineering",
    location: "Jaipur, Rajasthan, India",
  },
  {
    role: "Technically Sponsored By",
    name: "IEEE Robotics & Automation Society (RAS)",
    location: "Malaysia Chapter",
  },
];

export const keynoteSpeakers = [
  {
    name: "Prof. Dr. Chong Kok Keong",
    initials: "CK",
    title: "Senior Professor",
    affiliation: "Lee Kong Chian Faculty of Engineering and Science, UTAR",
    focus: "Solar Energy Engineering, Nanomaterials & Green Technologies",
    bio: "Prof. Dr. Chong Kok-Keong received his B.Sc. (Hons) 1st class degree from University of Malaya in 1998 and Ph.D. (Optical Engineering) degree from Universiti Teknologi Malaysia in 2002. He was a Fulbright visiting scholar at Princeton University, USA in 2015 and currently serves as Senior Professor at Universiti Tunku Abdul Rahman (UTAR). With more than 25 years in solar energy engineering, his research spans emerging solar cell technologies, concentrating solar power, nanomaterials, and green technologies. He has published over 130 articles in high-impact journals including Nature and is listed in Stanford University's top 2% scientists worldwide. He has led ten external grants totalling RM 7 million, completed over 32 consultancy projects, and received honors including TRSM 2018, the MTSF Science & Technology Award 2017, and Fellowships of the Academy of Science Malaysia (2019) and AAET (2018). He serves as Associate Editor for Frontiers in Energy Research and the International Journal of Photoenergy.",
  },
  {
    name: "Prof. Ir. Dr. Hazlee Azil Illias",
    initials: "HA",
    title: "Professor",
    affiliation: "Faculty of Engineering, Universiti Malaya",
    focus: "High Voltage Engineering, Insulation Diagnostics & AI in Power Systems",
    bio: "Professor Ir. Dr. Hazlee Azil Illias is a leading expert in high voltage engineering and electrical insulation diagnostics at the Department of Electrical Engineering, Universiti Malaya. He earned his Ph.D. in Electrical Engineering from the University of Southampton, UK, and is a Chartered Engineer (UK), Professional Engineer (Malaysia), Fellow of the IET, and Senior Member of IEEE. He has authored over 70 ISI-indexed journal papers, secured nearly RM 3 million in research grants, and supervised over 45 postgraduate theses. His work covers partial discharge phenomena, condition monitoring, lightning overvoltage, and AI-based diagnostics in power systems. Recognized among Stanford's Top 2% Scientists globally, he also serves as Director of the Corporate Ranking Centre at Universiti Malaya and Associate Editor of IET Science Measurement and Technology.",
  },
  {
    name: "Prof. Ir. Dr. Khalina Abdan",
    initials: "KA",
    title: "Professor",
    affiliation: "Faculty of Engineering, Universiti Putra Malaysia",
    focus: "Sustainable Materials, Green Building & Natural Fiber Composites",
    bio: "Prof. Ir. Dr. Khalina Abdan is a Professional Engineer (Malaysia) and Fellow of the Academy of Science Malaysia, renowned for her contributions to engineering and sustainable materials at the Faculty of Engineering, Universiti Putra Malaysia. With over two decades of academic and professional leadership, she has pioneered green building materials and natural fiber composites—transforming local biomass and agricultural residues into sustainable industrial solutions, including commercialized oil palm and kenaf fiber composites. Her research has produced multiple patents, prestigious awards, and inclusion among the world's top 2% of scientists in 2023. She continues to shape national standards and advance Malaysia's sustainable technology ecosystem.",
  },
  {
    name: "Assoc. Prof. Ir. Dr. Yap Tze Chuen",
    initials: "YT",
    title: "Associate Professor",
    affiliation: "Heriot-Watt University Malaysia",
    focus: "Additive Manufacturing, Tribology & Sustainable Technology",
    bio: "Associate Professor Ir. Dr. Yap Tze Chuen is a Chartered Engineer (UK), Professional Engineer (Malaysia), and Senior Fellow of the Higher Education Academy (UK) at Heriot-Watt University Malaysia. Holding a Ph.D. in Engineering from Multimedia University and over two decades of academic and professional experience, his research focuses on dry wear and friction, additive manufacturing, and sustainable technology. He has secured over RM 900,000 in funded projects with publications indexed in Scopus, Web of Science, and Google Scholar, serves on international journal editorial boards, and contributes to the Institution of Mechanical Engineers (UK) and the Engineering Accreditation Council Malaysia.",
  },
];

export const registrationNotes = [
  "An 8% government Sales and Service Tax (SST) will be added to the invoice.",
  "Only one additional paper qualifies for a 50% discount for the same registering and presenting author.",
  "Registration fees include conference proceedings, lunches, souvenirs, and access to all technical sessions.",
  "Fees do not include accommodation, visa application fees, or transportation.",
  "At least one author for each accepted final paper must pre-register.",
  "All payments made are non-refundable.",
];

export const sponsorTiers = [
  {
    name: "Gold Sponsor",
    amount: "RM 6,000",
    highlight: true,
    benefits: [
      "Full-page company advertisement in the conference e-booklet for maximum exposure.",
      "Two complimentary conference passes for representatives to attend all sessions.",
      "Strategically located booth space with complete setup, including display board and furniture.",
      "Company logo prominently featured across the conference booklet, website, banners, and posters.",
    ],
  },
  {
    name: "Silver Sponsor",
    amount: "RM 4,000",
    highlight: false,
    benefits: [
      "Half-page company advertisement in the conference e-booklet for effective promotion.",
      "One complimentary conference pass to access all sessions and network with attendees.",
      "Well-positioned booth space with complete setup, including display board and furniture.",
      "Company logo placement across the conference booklet, website, banners, and posters.",
    ],
  },
  {
    name: "Bronze Sponsor",
    amount: "RM 2,000",
    highlight: false,
    benefits: [
      "Basic booth setup with display board and furniture for showcasing products and brochures.",
      "Company logo placement across the conference booklet, website, banners, and posters.",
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
  name: "Taylor's University Lakeside Campus",
  addressLines: [
    "Taylor's University (Lakeside Campus)",
    "No. 1, Jalan Taylor's",
    "47500 Subang Jaya",
    "Selangor Darul Ehsan, Malaysia",
  ],
  description: [
    "Taylor's University is a leading private university located in Subang Jaya, Selangor, Malaysia. Established in 1969, it has grown into one of the country's most prestigious institutions of higher learning, known for its strong emphasis on academic excellence, industry-focused education, and global outlook across business, engineering, computing, hospitality, design, and health sciences.",
    "Recognized for its innovative teaching methods, strong industry partnerships, and vibrant campus life, Taylor's University consistently ranks among the top private universities in Malaysia and Southeast Asia.",
  ],
  nearby: [
    { place: "Sunway Lagoon Theme Park", distance: "3.1 km" },
    { place: "Sunway Pyramid", distance: "3.6 km" },
    { place: "Pavilion Bukit Jalil", distance: "11.2 km" },
    { place: "Bukit Bintang Walkway", distance: "21.5 km" },
    { place: "Petronas Twin Towers", distance: "25.5 km" },
  ],
};

export const pastEvents = [
  { year: "2023", label: "IEEE ICRAIE 2023", href: "https://fskmtech.com/icraie2023/" },
  { year: "2021", label: "IEEE ICRAIE 2021", href: "https://icraie2021.wixsite.com/icraie2021/" },
  { year: "2020", label: "IEEE ICRAIE 2020", href: "http://www.icraie.poornima.org/" },
  { year: "2019", label: "IEEE ICRAIE 2019", href: "https://icraie19.wixsite.com/icraie2019" },
  { year: "2016", label: "IEEE ICRAIE 2016", href: "https://icraie.poornima.org/ICRAIE2016/" },
  { year: "2014", label: "IEEE ICRAIE 2014", href: "https://icraie.poornima.org/ICRAIE2014/" },
];
