export const personalInfo = {
  name: "Mehzad Galib",
  title: "Data Analyst | Machine Learning Specialist | Transportation Researcher",
  roles: ["Data Analyst", "Machine Learning Specialist", "Researcher", "Transportation Researcher"],
  email: "m.galib.rajjo15@gmail.com",
  whatsapp: "+8801916898722",
  location: "Dhaka, Bangladesh",
  cvUrl: "https://drive.google.com/file/d/19MW53hETesFgFkMUZurtFhJeYxFILkxV/view?usp=drive_link",
  bio: `I am Mehzad Galib, currently pursuing MSc in Data Science at Bangladesh University of Engineering and Technology (BUET). My research interests span urban data science, deep learning, and natural language processing. I am passionate about leveraging data-driven approaches to solve real-world problems — from predicting stock markets with neural networks to uncovering hidden patterns in city infrastructure.`,
  stats: [
    { label: "MSc", value: "Data Science", sublabel: "BUET" },
    { label: "Research", value: "3+", sublabel: "Projects" },
    { label: "Focus", value: "Deep Learning", sublabel: "& Data Mining" },
  ],
};

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/Mehzad-Galib",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/mehzad-galib/",
    icon: "linkedin",
  },
  {
    name: "Email",
    url: "mailto:m.galib.rajjo15@gmail.com",
    icon: "email",
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/8801916898722",
    icon: "whatsapp",
  },
];

export const projects = [
  {
    id: 1,
    title: "TCGA: Topology-Conditioned Graph Attention Framework",
    subtitle: "Intra-Urban Transport Policy Targeting in Dhaka",
    category: "MSc · Data Mining",
    description:
      "Developed a two-stage framework for urban transport policy targeting. Stage 1: four-version unsupervised clustering audit on 827 zones refuted the four-archetype hypothesis, revealing a connectivity spectrum (K-Means k=2, silhouette 0.366–0.551). Stage 2: GAT pipeline computing exact Brandes betweenness centrality for 338,429 OSM nodes across 790 zones, pinpointing critical infrastructure bottlenecks.",
    tech: [
      "Python",
      "K-Means",
      "DBSCAN",
      "GMM",
      "NetworkX",
      "OSMnx",
      "Graph Attention",
    ],
    reportUrl: "/reports/tcga-framework.pdf",
    accent: "cyan",
  },
  {
    id: 2,
    title: "Predicting DSE Stock Market",
    subtitle: "Using RNN, LSTM & Transformer Models",
    category: "MSc · Deep Learning",
    description:
      "Predicted stock prices for five major sectors of the Dhaka Stock Exchange — Engineering, IT, Services, Telecommunications, and Fuel & Power — using deep learning models. Comparative analysis showed sector-specific performance: RNN achieved lowest error on pooled data, while Transformers excelled in structured, stable sectors.",
    tech: [
      "Python",
      "RNN",
      "LSTM",
      "Transformer",
      "time2vec",
      "Deep Learning",
    ],
    reportUrl: "/reports/dse-stock-prediction.pdf",
    accent: "violet",
  },
  {
    id: 3,
    title: "HatirJheel Water Taxi Service Study",
    subtitle: "User Perceptions & Alternative Transport Prospects",
    category: "BSc · Thesis",
    description:
      "Assessed user perceptions and prospects of HatirJheel circular waterway service as an alternative public transport mode in Dhaka. Surveyed 304 commuters, analyzed socioeconomic variables, trip patterns, service quality, and accessibility. Found 88% rated service quality as good and 81% used it for non-recreational purposes.",
    tech: ["Field Survey", "MS Excel", "SPSS", "Statistical Analysis"],
    reportUrl: "/reports/hatirjheel-water-taxi.pdf",
    accent: "emerald",
  },
  {
    id: 4,
    title: "Temporal and Spatial Variation of Employment",
    subtitle: "A Location Quotient Approach in Khulna & Barisal",
    category: "BSc · Regional Planning",
    description: "Conducted an in-depth regional analysis of 13 economic sectors across 16 districts using the Location Quotient method. Identified basic and non-basic economic activities to evaluate employment disparities and provided data-driven policy recommendations for regional development.",
    tech: ["Regional Planning", "Data Analysis", "Location Quotient", "MS Excel"],
    reportUrl: "/reports/Group 5_Project 3.pdf",
    accent: "indigo",
  },
  {
    id: 5,
    title: "Exploration of Migration Pattern and Factors",
    subtitle: "A Study on Rural Households in Bangladesh",
    category: "BSc · Rural Planning",
    description: "Analyzed rural-to-urban migration patterns and underlying socio-economic drivers using primary data from 343 households. Employed Chi-square tests, paired T-tests, and regression models in SPSS to identify push and pull factors influencing temporary, seasonal, and permanent migration.",
    tech: ["SPSS", "Statistical Analysis", "Field Survey", "Regression Models"],
    reportUrl: "/reports/PLAN 332_Final Report_Group6 1.pdf",
    accent: "rose",
  },
  {
    id: 6,
    title: "Word Sense Induction",
    subtitle: "Discovering Word Senses from Large-Scale Texts",
    category: "MSc · NLP",
    description: "Explored unsupervised methods for automatically discovering word senses from unannotated text. Analyzed state-of-the-art approaches including Schütze's Contextual Hypothesis and lexical chain-based hypergraph models, evaluating their performance against SemEval benchmarks.",
    tech: ["NLP", "Word Embeddings", "Clustering", "Machine Learning"],
    reportUrl: "/reports/Word Sense Induction Presentation.pdf",
    accent: "amber",
  },
];

export const skillCategories = [
  {
    title: "Programming",
    icon: "💻",
    skills: ["Python", "R", "C", "C++", "JavaScript"],
  },
  {
    title: "Data Science & Statistics",
    icon: "📊",
    skills: ["SPSS", "MS Excel", "Pandas", "NumPy", "Scikit-learn"],
  },
  {
    title: "Visualization",
    icon: "📈",
    skills: ["Matplotlib", "Power BI", "Tableau"],
  },
  {
    title: "Databases",
    icon: "🗄️",
    skills: ["MySQL", "PostgreSQL"],
  },
  {
    title: "Web Development",
    icon: "🌐",
    skills: ["MERN Stack", "HTML/CSS", "Bootstrap", "Tailwind"],
  },
  {
    title: "Machine Learning",
    icon: "🤖",
    skills: ["RNN", "LSTM", "Transformer", "Clustering", "NLP"],
  },
];

export const education = [
  {
    degree: "MSc in CSE (Data Science)",
    institution: "Bangladesh University of Engineering and Technology (BUET)",
    period: "2024 — Present",
    description:
      "Focusing on data mining, deep learning, and computational methods for urban analytics.",
    type: "masters",
  },
  {
    degree: "Bachelor of Urban and Regional Planning",
    institution: "Bangladesh University of Engineering and Technology (BUET)",
    period: "2018 — 2023",
    description:
      "Thesis on HatirJheel Water Taxi Service. Developed analytical skills in urban planning and data-driven research.",
    type: "bachelors",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "New Govt. Degree College, Rajshahi",
    period: "2015 — 2017",
    description: "Science group with focus on Mathematics and Physics.",
    type: "hsc",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Rajshahi Collegiate School, Rajshahi",
    period: "2007 — 2015",
    description: "Science group. Built the foundation for analytical thinking.",
    type: "ssc",
  },
];

export const blogs = [
  {
    id: 0,
    title: "GUIDELINE for MSc in DATA SCIENCE, CSE, BUET",
    date: "May 2024",
    summary: "A comprehensive guideline on the Data Science MSc program at CSE, BUET, covering admission, preparation, and curriculum.",
    url: "https://www.linkedin.com/pulse/guideline-msc-data-science-cse-buet-mehzad-galib-jf2gc/",
    tags: ["Data Science", "MSc", "BUET", "Guideline"],
  },
  {
    id: 1,
    title: "5 Things Every Developer Should Know about JavaScript ES6/ES2015",
    date: "May 8, 2021",
    summary: "A beginners Guide to the Fundamentals of new EcmaScript 2015 version.",
    url: "https://mehzad-galib.medium.com/5-things-every-developer-should-know-about-javascript-es6-es2015-6fd31ac14f01",
    tags: ["JavaScript", "ES6", "Web Dev"],
  },
  {
    id: 2,
    title: "React JS for Beginners: 10 Things Every React Developer Should Know",
    date: "May 7, 2021",
    summary: "A beginners Guide to the Fundamentals of React JS.",
    url: "https://mehzad-galib.medium.com/react-js-for-beginners-10-things-every-react-developer-should-know-f37e502b1a15",
    tags: ["React", "JavaScript", "Frontend"],
  },
  {
    id: 3,
    title: "10 Critical JavaScript Interview Questions You Will Be Asked",
    date: "May 8, 2021",
    summary: "A Beginners Guide to get good in JS Interview with proper explanation.",
    url: "https://mehzad-galib.medium.com/10-critical-javascript-interview-questions-you-will-be-asked-with-proper-explanation-ebef8b77ca24",
    tags: ["JavaScript", "Interview", "Programming"],
  },
  {
    id: 4,
    title: "10 JavaScript Operations You Were Looking For!",
    date: "May 5, 2021",
    summary: "10 Crucial JS Array, String, and Number Operations for Beginners.",
    url: "https://mehzad-galib.medium.com/10-javascript-operations-you-were-looking-for-array-string-number-9cb6e2c7cc53",
    tags: ["JavaScript", "Basics", "Coding"],
  },
  {
    id: 5,
    title: "Core ES6 Features Every Beginner Should Know: Blocks and Functions",
    date: "May 6, 2021",
    summary: "Features of ES6 like Block and Functions are described in detail.",
    url: "https://mehzad-galib.medium.com/core-es6-features-every-beginners-should-know-blocks-and-functions-dda085cb92af",
    tags: ["ES6", "JavaScript", "Programming"],
  },
];

export const experience = [
  {
    role: "Teaching Assistant (TA)",
    company: "Department of CSE, BUET",
    period: "Jan 2026 — Present",
    description:
      "Working maximum of 20 hours per week. Engaged in Laboratory Report Checking, preparing design studio/lab tutorials, and marking assignments.",
  },
  {
    role: "Research Management Associate",
    company: "Research and Innovation Center (RIC), CSE, BUET",
    period: "Feb 2025 — Sep 2025",
    description:
      "Worked under EDGE Project (funded by World Bank). Managed day-to-day RIC affairs, facilitated PIs with contract management, and handled recruitment documents.",
  },
  {
    role: "Urban Planning Trainee (Intern)",
    company: "Rajshahi Development Authority (RDA)",
    period: "Nov 2022 — Dec 2022",
    description:
      "Trained in urban planning and development procedures.",
  },
];

