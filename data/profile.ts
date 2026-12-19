/**
 * ──────────────────────────────────────────────────────────────────────────
 *  ALL WEBSITE CONTENT LIVES HERE.
 *  Source: "Research profile / source-verified portfolio content" dossier
 *  (09 Oct 2026). Items that the dossier flags as unverified are kept
 *  conservative on purpose (no designation, no service dates, no totals).
 * ──────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Dr. Tanzila Kehkashan",
  shortName: "Tanzila Kehkashan",
  initials: "TK",
  // Social previews need the real address. Set NEXT_PUBLIC_SITE_URL, or Vercel provides it.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://example.com"),
  headline: "Computer Science Academic · AI Researcher · Founder, VLCMatrix Research Lab",
  subtitle:
    "Research in computer vision, natural language processing, explainable AI and data-efficient machine learning, with applications in healthcare, agriculture and cybersecurity.",
  affiliation: "University of Lahore, Sargodha",
  department: "Computer Science and Information Technology",

  /** Designation conflicts on the UOL page (Assistant vs Associate Professor).
   *  Leave null until confirmed in writing, then set e.g. "Associate Professor". */
  designation: null as string | null,

  /** Faculty portrait: put a file in /public/images and set e.g. "/images/tanzila.jpg"
   *  ONLY after the owner has given consent. null → elegant monogram is shown. */
  photo: null as string | null,

  /** The email was published in a GitHub README. Show it only after approval. */
  showEmail: false,
  email: "tanzila.kehkashan@gmail.com",
};

export const nav = [
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/publications", label: "Publications" },
  { href: "/teaching", label: "Teaching" },
  { href: "/contact", label: "Contact" },
];

export const keywords = [
  "Computer Vision",
  "Natural Language Processing",
  "Medical Image Analysis",
  "Vision-Language Learning",
  "Explainable AI",
  "Trustworthy AI",
  "Agentic AI Evaluation",
  "Video Captioning",
  "Crop Disease Detection",
  "Cybersecurity",
  "Transformers",
  "Data-Efficient Learning",
];

/** Counts are the listing counts on the UOL faculty page – not career totals. */
export const stats = [
  { value: 12, label: "Research articles", note: "UOL-listed" },
  { value: 8, label: "Conference papers", note: "UOL-listed" },
  { value: 29, label: "Courses taught", note: "UOL-listed" },
  { value: 15, label: "Master’s theses supervised", note: "UOL-listed" },
];

export const about = {
  paragraphs: [
    "Dr. Tanzila Kehkashan is a computer science academic at the University of Lahore, Sargodha, and the founder and head of the VLCMatrix Research Lab. She earned a PhD from Universiti Teknologi Malaysia in 2024 and an MSCS from the University of Central Punjab in 2006.",
    "Her research addresses computer vision, natural language processing, medical image analysis, vision-language learning and explainable AI, with published work in healthcare, agriculture, cybersecurity, video captioning and the evaluation of agentic AI.",
    "Alongside research and teaching, her publicly recorded work includes postgraduate supervision, curriculum-related activity, academic quality coordination and student project mentoring.",
  ],
  languages: [
    { name: "Urdu", level: "Native" },
    { name: "English", level: "Fluent" },
  ],
};

export const researchAreas = [
  {
    title: "Computer Vision & Medical Imaging",
    text: "Video captioning, transformer-based medical image analysis and detection models for clinical and industrial settings.",
    tag: "01",
  },
  {
    title: "Language & Vision-Language Learning",
    text: "Natural language processing, information retrieval, knowledge-intensive question answering and multimodal learning.",
    tag: "02",
  },
  {
    title: "Explainable & Trustworthy AI",
    text: "Interpretable models for clinical decision support, phishing detection and reliable, transparent predictions.",
    tag: "03",
  },
  {
    title: "Applied AI for Society",
    text: "Crop and disease detection, sustainable agriculture, healthcare and cybersecurity challenges.",
    tag: "04",
  },
  {
    title: "Agentic AI Evaluation",
    text: "Reviewing benchmarks and evaluation practice for agentic systems, from research benchmarks to deployment.",
    tag: "05",
  },
  {
    title: "Data-Efficient Machine Learning",
    text: "Learning strategies that deliver accuracy and sustainability with limited labelled data.",
    tag: "06",
  },
];

export const timeline = [
  { period: "2024", title: "PhD, Universiti Teknologi Malaysia", sub: "Malaysia" },
  {
    period: "2012 – Present",
    title: "Faculty, University of Lahore",
    sub: "Computer Science and IT, Sargodha campus",
  },
  {
    period: "2007 – 2012",
    title: "Head of Department",
    sub: "Govt. I. D. Janjua College for Women, Lalamusa, Punjab",
  },
  { period: "2006", title: "MSCS, University of Central Punjab", sub: "Pakistan" },
  {
    period: "2002 – 2006",
    title: "Software Developer / Database Designer",
    sub: "Updated Soft, Pakistan",
  },
];

/* ─────────────────────────  PUBLICATIONS  ───────────────────────── */

export type Publication = {
  id: string;
  year: number;
  title: string;
  venue: string;
  kind: "article" | "conference";
  /** null when no DOI is confirmed. Never invent one. */
  doi: string | null;
  /** "doi" = DOI listed in an official record; "listed" = on the UOL faculty list only */
  status: "doi" | "listed";
};

export const publications: Publication[] = [
  // Journal articles ------------------------------------------------
  {
    id: "agentic-ai-eval",
    year: 2026,
    title: "From benchmarks to deployment: a comprehensive review of agentic AI evaluation",
    venue: "Artificial Intelligence Review",
    kind: "article",
    doi: "10.1007/s10462-026-11571-0",
    status: "doi",
  },
  {
    id: "gastro-transformer",
    year: 2026,
    title: "Gastroenterological disease detection using transformer-based medical imaging for sustainable healthcare",
    venue: "Scientific Reports",
    kind: "article",
    doi: "10.1038/s41598-026-45222-9",
    status: "doi",
  },
  {
    id: "corn-yield",
    year: 2026,
    title: "Sustainable regional corn yield prediction for the United States through interpretable machine learning approach",
    venue: "Scientific Reports",
    kind: "article",
    doi: "10.1038/s41598-026-43213-4",
    status: "doi",
  },
  {
    id: "heart-disease",
    year: 2026,
    title: "Sustainable and interpretable heart disease prediction: a clinical decision support approach for biomedical healthcare applications",
    venue: "Scientific Reports",
    kind: "article",
    doi: "10.1038/s41598-026-37840-0",
    status: "doi",
  },
  {
    id: "adaptive-rerank",
    year: 2026,
    title: "Adaptive confidence ensemble reranking for reliable knowledge-intensive question answering",
    venue: "Scientific Reports",
    kind: "article",
    doi: "10.1038/s41598-026-54535-8",
    status: "doi",
  },
  {
    id: "wheat-swin",
    year: 2025,
    title: "Data-Efficient Wheat Disease Detection using Shifted Window Transformer: Enhancing Accuracy, Sustainability, and Global Food Security",
    venue: "IEEE Transactions on Consumer Electronics",
    kind: "article",
    doi: "10.1109/TCE.2025.3582267",
    status: "doi",
  },
  {
    id: "phishing",
    year: 2025,
    title: "Explainable phishing website detection for secure and sustainable cyber infrastructure",
    venue: "Scientific Reports",
    kind: "article",
    doi: "10.1038/s41598-025-27984-w",
    status: "doi",
  },
  {
    id: "ai-text-detection",
    year: 2025,
    title: "AI-generated text detection: A comprehensive review of methods, datasets, and applications",
    venue: "Computer Science Review",
    kind: "article",
    doi: "10.1016/j.cosrev.2025.100793",
    status: "doi",
  },
  {
    id: "video-captioning",
    year: 2024,
    title: "Combinatorial Analysis of Deep Learning and Machine Learning Video Captioning Studies: A Systematic Literature Review",
    venue: "IEEE Access",
    kind: "article",
    doi: "10.1109/ACCESS.2024.3357980",
    status: "doi",
  },
  {
    id: "sdn-security",
    year: 2022,
    title: "Security & Privacy in Software Defined Networks, Issues, Challenges and Cost of Developed Solutions: A Systematic Literature Review",
    venue: "Journal article · venue to be confirmed",
    kind: "article",
    doi: null,
    status: "listed",
  },
  {
    id: "upd-urdu",
    year: 2018,
    title: "UPD: A Plagiarism Detection Tool for Urdu Language Documents",
    venue: "International Journal of Multidisciplinary Sciences and Engineering",
    kind: "article",
    doi: null,
    status: "listed",
  },
  {
    id: "sw-quality",
    year: 2017,
    title: "Sw Quality Process Models: An Appraisal",
    venue: "Journal of Information Technology & Software Engineering",
    kind: "article",
    doi: "10.4172/2165-7866.1000202",
    status: "doi",
  },
  // Conference papers ---------------------------------------------
  {
    id: "h2gin",
    year: 2026,
    title: "H2GIN: Hierarchical Harmonic Graph Isomorphism Network for Neural Harmonic Pattern Recognition",
    venue: "ICACS 2026",
    kind: "conference",
    doi: "10.1109/ICACS69208.2026.11433128",
    status: "doi",
  },
  {
    id: "underwater-yolo",
    year: 2026,
    title: "Underwater Object Detection with YOLO: A Recall-Centric Training Strategy",
    venue: "ICIC proceedings",
    kind: "conference",
    doi: "10.1109/ICIC68258.2025.11413044",
    status: "doi",
  },
  {
    id: "sa-net",
    year: 2026,
    title: "SA-NET: A Self-attention Approach for Early and Accurate Skin Cancer Diagnosis Toward Intelligent Dermatology",
    venue: "Conference paper · venue to be confirmed",
    kind: "conference",
    doi: null,
    status: "listed",
  },
  {
    id: "surface-crack",
    year: 2025,
    title: "Surface Crack Detection: Advances in Automated Visual Inspection for Infrastructure Safety",
    venue: "Conference paper · venue to be confirmed",
    kind: "conference",
    doi: null,
    status: "listed",
  },
  {
    id: "marl-platooning",
    year: 2025,
    title: "A Multi-agent Reinforcement Learning Approach for Seamless and Safe Autonomous Vehicle Platooning",
    venue: "Conference paper · venue to be confirmed",
    kind: "conference",
    doi: null,
    status: "listed",
  },
  {
    id: "hc-mbnet",
    year: 2025,
    title: "HC-MBNet: A Hybrid Collaborative Multi-Branch Network for Spatiotemporal Gastrointestinal Disease Classification",
    venue: "ICCA 2025",
    kind: "conference",
    doi: "10.1109/ICCA66035.2025.11431042",
    status: "doi",
  },
  {
    id: "cadsnet",
    year: 2025,
    title: "CADSNet: Cross-Aligned Dual-Stream Network for Building Damage Assessment Using Disaster Satellite Imagery",
    venue: "ICCA 2025",
    kind: "conference",
    doi: null, // university DOI field is missing its "10.1109/" prefix – verify with IEEE
    status: "listed",
  },
  {
    id: "transparency-cloud",
    year: 2018,
    title: "Transparency service model for data security in cloud computing",
    venue: "iCoMET 2018",
    kind: "conference",
    doi: "10.1109/ICOMET.2018.8346365",
    status: "doi",
  },
];

/* ─────────────────────────  LAB  ───────────────────────── */

export const lab = {
  name: "VLCMatrix",
  full: "Vision and Language Computing Matrix Research Lab",
  description:
    "A multidisciplinary research group working across computer vision, language processing and machine learning, with a particular interest in interpretable, sustainable and domain-adaptable AI.",
  pillars: [
    { title: "Vision", text: "Detection, classification and analysis of images and video." },
    { title: "Language", text: "Understanding, retrieval and generation of text." },
    { title: "Computing", text: "Efficient, explainable and deployable learning systems." },
  ],
  collaboration:
    "Research collaborations reported on the university profile involve Malaysia, Qatar, Jordan and Saudi Arabia.",
  url: "https://www.linkedin.com/company/vlcmatrix-lab",
};

/* ─────────────────────────  TEACHING  ───────────────────────── */

export const courses = {
  Graduate: [
    "Advance Artificial Intelligence",
    "Deep Learning",
    "Advanced Human Computer Interaction",
    "Advanced Software Engineering",
    "Software Quality Assurance",
    "Research Methods",
    "System Programming",
    "Visual Programming",
  ],
  Undergraduate: [
    "Artificial Intelligence",
    "Artificial Neural Networks",
    "Intro. to Machine Learning",
    "Computer Vision",
    "Digital Image Processing",
    "Natural Language Processing",
    "Human Computer Interaction",
    "Database Systems",
    "Web Technologies",
    "Web Engineering",
    "Introduction to Software Engineering",
    "Fundamentals of Algorithms",
    "Data Structures and Algorithms",
    "Theory of Automata",
    "Computer Architecture",
    "Object Oriented Programming",
    "Advance Object Oriented Programming",
    "Programming Fundamentals",
    "Computer Programming",
    "Introduction to Computing",
    "Business Computing",
  ],
};

export const supervision = [
  { name: "Fatima Laraib", years: "2022–2024" },
  { name: "Wajeeha Zafar", years: "2022–2024" },
  { name: "Moeed Shahid", years: "2019–2024" },
  { name: "Syed Saleh Haider", years: "2021–2023" },
  { name: "Sufyan Maqsood", years: "2020–2022" },
  { name: "Hamza Mehmood", years: "" }, // source interval is reversed – omitted until confirmed
  { name: "Muhammad Zubair Choudhary", years: "2018–2020" },
  { name: "Shazia Parveen", years: "2018–2020" },
  { name: "Muqaddas Amir", years: "2017–2019" },
  { name: "Sarmad Zaid Abdullah", years: "2020–2022" },
  { name: "Faizan Ilahi", years: "2019–2021" },
  { name: "Ayesha Mumtaz", years: "2018–2020" },
  { name: "Aqsa Mehmood", years: "2018–2020" },
  { name: "Maham Zulfiqar", years: "2018–2020" },
  { name: "Muhammad Anees Shahid", years: "2018–2020" },
];

/** Titles only – the source dates are inconsistent, so none are displayed. */
export const service = [
  "Departmental Coordinator, QEC",
  "Member, Departmental Research Committee",
  "Member, Departmental Board of Studies",
  "Batch Head, BSCS F21 and BSCS W21",
  "Convener, CS Exams Committee",
  "Convener, UOL Programming Club",
  "Convener, FYP Management Committee",
  "Coordinator, Campus Literary Society",
  "Editor, Campus Magazine",
  "Member, CS Disciplinary Committee",
  "Member, CS Course Allocation and Timetable Committee",
];

/** Professional-development certificates (UTM, 2021) – not competitive awards. */
export const training = [
  "Analysing, Describing, and Interpreting Data (Qualitative Research)",
  "Cite It Right With EndNote",
  "How To Write & Publish A High Impact Journal",
  "Mendeley Training Certification of Achievement",
  "Strategies to Write a Review Paper",
  "Python for Data Analysis",
  "How to Develop MATLAB Apps with GUIs",
  "Typesetting UTM Thesis using LyX",
  "Writing High Impact Publications",
  "Thesis Writing Workshop",
  "Mendeley Reference Management System",
  "International Co-Authorship and Publication Workshop",
];

/* ─────────────────────────  GITHUB  ───────────────────────── */

export const repos = [
  {
    name: "Publications",
    url: "https://github.com/tanzila-kehkashan/Publications",
    text: "Publication archive with journal, review and conference folders, manuscript and citation references, and code.",
  },
  {
    name: "Natural-Language-Processing",
    url: "https://github.com/tanzila-kehkashan/Natural-Language-Processing",
    text: "Educational material on NLP prerequisites, text preprocessing, feature engineering and RNNs.",
  },
  {
    name: "Computer-Vision",
    url: "https://github.com/tanzila-kehkashan/Computer-Vision",
    text: "Learning notes on image fundamentals, preprocessing, segmentation, detection, classification and video analysis.",
  },
  {
    name: "Deep-Learning",
    url: "https://github.com/tanzila-kehkashan/Deep-Learning",
    text: "Course notes on mathematical foundations, PyTorch workflows, CNNs, recurrent networks, embeddings and transformers.",
  },
  {
    name: "Intro-to-ML",
    url: "https://github.com/tanzila-kehkashan/Intro-to-ML",
    text: "Introductory machine learning course repository.",
  },
  {
    name: "Mobile-Application-Development",
    url: "https://github.com/tanzila-kehkashan/Mobile-Application-Development",
    text: "Dart and mobile application development coursework.",
  },
];

export const links = [
  { label: "University of Lahore profile", short: "UOL", url: "https://faculty.uol.edu.pk/Faculty/14205/Tanzila%20Kehkashan" },
  { label: "UOL research portal", short: "Research Portal", url: "https://research.uol.edu.pk/profile-data?e=14205" },
  { label: "Google Scholar", short: "Scholar", url: "https://scholar.google.com/citations?user=5-_BJ0EAAAAJ&hl=en" },
  { label: "ORCID", short: "ORCID", url: "https://orcid.org/0000-0002-6325-4409" },
  { label: "Scopus", short: "Scopus", url: "https://www.scopus.com/authid/detail.uri?authorId=57203223489" },
  { label: "Web of Science", short: "WoS", url: "https://www.webofscience.com/wos/author/record/MIT-5219-2025" },
  { label: "ResearchGate", short: "ResearchGate", url: "https://www.researchgate.net/profile/Tanzila-Kehkashan-2" },
  { label: "LinkedIn", short: "LinkedIn", url: "https://pk.linkedin.com/in/tanzilakehkashan" },
  { label: "GitHub", short: "GitHub", url: "https://github.com/tanzila-kehkashan" },
  { label: "VLCMatrix Lab", short: "VLCMatrix", url: "https://www.linkedin.com/company/vlcmatrix-lab" },
];
