export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  duration: string;
  highlights: string[];
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  type: string;
  year: string;
  description: string;
  category: "VLSI & Hardware" | "Embedded Systems" | "Software & AI";
  tech: string[];
  detailedHighlights?: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  metrics: string;
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface Achievement {
  id: string;
  description: string;
  category: "Hackathon" | "Competition" | "Academic" | "Workshop";
  location?: string;
}

export interface ResumeData {
  name: string;
  titles: string[];
  contact: ContactInfo;
  summary: string;
  skills: {
    languages: string[];
    edaTools: string[];
    hardware: string[];
    databases: string[];
    spokenLanguages: { name: string; proficiency: string }[];
  };
  internships: Internship[];
  projects: Project[];
  education: EducationItem[];
  certifications: Certification[];
  achievements: Achievement[];
}

export const resumeData: ResumeData = {
  name: "M. AKSHAYA",
  titles: ["ECE Undergraduate", "VLSI Physical Design", "Full Stack Developer"],
  contact: {
    email: "akshayaakshaya6618@gmail.com",
    phone: "6382934644",
    location: "Hosur, Tamil Nadu",
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com"
  },
  summary: "Motivated ECE undergraduate with hands-on experience in VLSI physical design, embedded systems, and electronics systems. Proficient in Verilog, Python, and FPGA-based hardware design with EDA tools including Cadence, Vivado, and Keil uVision. Seeking an entry-level role in VLSI Physical Design or Embedded Systems to deliver production-ready engineering solutions. Experienced in developing privacy-focused AI systems with prompt engineering and end-to-end ML workflows. Seeking an entry-level Software Engineer role to build impactful, production-ready intelligent systems.",
  skills: {
    languages: ["C", "Python", "Java", "Verilog", "HTML", "CSS", "JavaScript"],
    edaTools: ["Xilinx", "Vivado", "Cadence", "Keil uVision", "MATLAB", "Cisco Packet Tracer"],
    hardware: ["FPGA", "Raspberry Pi"],
    databases: ["SQL", "MongoDB"],
    spokenLanguages: [
      { name: "Tamil", proficiency: "Native" },
      { name: "English", proficiency: "Professional" },
      { name: "Telugu", proficiency: "Conversational" },
      { name: "Kannada", proficiency: "Conversational" }
    ]
  },
  internships: [
    {
      id: "intern-1",
      company: "Nexwave Technologies Pvt. Ltd.",
      role: "Full Stack Developer Intern",
      duration: "2025",
      highlights: [
        "Developed modern web Applications.",
        "Gained hands-on Experience on Software Mobile Applications."
      ],
      skills: ["Full Stack Development", "Web Applications", "Software Mobile Applications"]
    },
    {
      id: "intern-2",
      company: "ACE Electronics Pvt. Ltd.",
      role: "Electronics Systems Intern",
      duration: "June 2025",
      highlights: [
        "Implemented electronics prototypes and contributed to component-level debugging, signal testing, and hardware performance evaluation."
      ],
      skills: ["Electronics Prototyping", "Component-level Debugging", "Signal Testing", "Hardware Performance Evaluation"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "8T SRAM Cell Design",
      type: "Personal Project",
      year: "2024",
      description: "Designed an optimized 8T SRAM cell in Cadence/Verilog, improving read stability and reducing power consumption vs. standard 6T designs across process corners.",
      category: "VLSI & Hardware",
      tech: ["Cadence", "Verilog", "SRAM Cell Design", "Low Power Design"]
    },
    {
      id: "proj-2",
      title: "Smart Blind Stick",
      type: "Personal Project",
      year: "2024",
      description: "Built an electronic walking aid using ultrasonic sensors and Raspberry Pi for real-time obstacle detection and audio feedback for visually impaired users.",
      category: "Embedded Systems",
      tech: ["Raspberry Pi", "Ultrasonic Sensors", "Python", "Hardware Prototyping"]
    },
    {
      id: "proj-3",
      title: "Smart Electric-Fence Safety Controller",
      type: "Personal Project",
      year: "2024",
      description: "Engineered a real-time breach-detection system on FPGA using Verilog that auto-isolates circuits upon unauthorized access.",
      category: "VLSI & Hardware",
      tech: ["FPGA", "Verilog", "Breach Detection", "Circuit Isolation"]
    },
    {
      id: "proj-4",
      title: "Text Summarization System & Personal Portfolio",
      type: "Personal Project",
      year: "2024",
      description: "Developed a Python/NLP pipeline for automated text condensation; designed and deployed a responsive personal portfolio using HTML, CSS, and JavaScript.",
      category: "Software & AI",
      tech: ["Python", "NLP", "HTML", "CSS", "JavaScript", "Responsive Web Design"]
    }
  ],
  education: [
    {
      degree: "B.E – Electronics & Communication Engineering",
      institution: "SRM Valliammai Engineering College, Chennai",
      duration: "2022 – 2026",
      metrics: "CGPA: 9.0 / 10"
    },
    {
      degree: "12th Grade",
      institution: "GGHSS, Bagalur",
      duration: "2021 – 2022",
      metrics: "Score: 90%"
    }
  ],
  certifications: [
    { name: "TCS – Career Edge", issuer: "TCS" },
    { name: "Scalar – C++, JavaScript, Python", issuer: "Scalar" },
    { name: "VAC – No-Code Machine Learning", issuer: "Value Added Course" },
    { name: "Cisco – IoT & Digital Transformation", issuer: "Cisco" },
    { name: "Udemy – Cloud Computing", issuer: "Udemy" },
    { name: "Hackathon Certificate – DSCET", issuer: "DSCET" },
    { name: "Vecoders – Prompcraft", issuer: "Vecoders" },
    { name: "Robotics Simulators Workshop", issuer: "Robotics" },
    { name: "Antenna Design Workshop", issuer: "Antenna Design" }
  ],
  achievements: [
    {
      id: "ach-1",
      description: "Secured 3rd Place in Stranger Codes event at Talos Symposium",
      category: "Competition",
      location: "Chennai Institute of Technology (CIT)"
    },
    {
      id: "ach-2",
      description: "Participated in TECHDIVATHON 2.0 Hackathon",
      category: "Hackathon",
      location: "Panimalar Engineering College, Chennai"
    },
    {
      id: "ach-3",
      description: "Attended Workshop on Artificial Intelligence & Machine Learning (AI/ML)",
      category: "Workshop"
    },
    {
      id: "ach-4",
      description: "Paper Presentation – 'Audio Players': Research on audio system architectures",
      category: "Academic",
      location: "College-level Technical Symposium"
    }
  ]
};
