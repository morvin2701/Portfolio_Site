import { 
  Code2, 
  Brain, 
  Database, 
  Smartphone, 
  Server, 
  Cloud, 
  Eye, 
  Cpu,
  Github,
  Linkedin,
  Instagram,
  Facebook,
  Mail,
  Palette,
  Terminal
} from 'lucide-react';
import { Project, Experience, Skill, Specialty, SocialLink } from './types';

export const PERSONAL_INFO = {
  name: "Morvin Vekariya",
  title: "Software Developer • AI-ML Engineer • Creator",
  tagline: "Building intelligent software solutions — from AI systems to modern web apps.",
  email: "morvinvekariya@gmail.com",
  aboutBio: "I build production-grade applications across AI/ML, Flutter mobile apps, full-stack Node.js systems, modern React & Tailwind web applications, and SQL Server data engineering. I focus on delivering scalable systems with clean architecture and strong problem-solving.",
  copyrightYear: 2025
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "DataCare Next",
    category: "Flutter Mobile App",
    description: "A comprehensive jewellery ERP/POS mobile system featuring live rate updates, AMC management, and real-time gold/silver API integration. Supports both Android and iOS with image tagging and online synchronization.",
    techStack: ["Flutter", "Dart", "API", "Mobile"],
    image: "https://picsum.photos/id/119/800/600",
    links: {}
  },
  {
    id: 2,
    title: "PixelWalls",
    category: "AI Wallpaper Generator",
    description: "A futuristic text-to-image model interface designed to generate high-quality wallpapers. Built with a modern, responsive UI using Tailwind CSS and TypeScript, featuring real-time generation previews.",
    techStack: ["TypeScript", "Tailwind CSS", "React", "AI Model"],
    image: "https://picsum.photos/id/34/800/600",
    links: { demo: "https://pixelwalls-wzsz.vercel.app/" }
  },
  {
    id: 3,
    title: "Next AI Lab",
    category: "AI Web Platform",
    description: "An AI image generator web platform allowing prompt-based generation. Includes secure authentication, an admin panel, and a clean dark/light UI powered by a Node.js backend.",
    techStack: ["Node.js", "AI", "React", "API"],
    image: "https://picsum.photos/id/56/800/600",
    links: { demo: "https://aiimagegenerator-topaz.vercel.app/" }
  },
  {
    id: 4,
    title: "YOLO Vehicle Counting",
    category: "Computer Vision",
    description: "Drone footage analysis tool for real-time detection and counting of vehicles using computer vision algorithms. Built with YOLO architecture and Python.",
    techStack: ["Python", "YOLO", "OpenCV", "AI"],
    image: "https://picsum.photos/id/111/800/600",
    links: {}
  },
  {
    id: 5,
    title: "SQL Analytics Dashboards",
    category: "Data Engineering",
    description: "Advanced aggregation and analytics for the jewellery domain. Features fast, optimized queries and MIS reports providing real-time data insights.",
    techStack: ["SQL Server", "Analytics", "Data"],
    image: "https://picsum.photos/id/48/800/600",
    links: {}
  }
];

export const SPECIALTIES: Specialty[] = [
  { title: "AI/ML Development", icon: Brain, description: "Building intelligent agents and predictive models." },
  { title: "Modern Web Apps", icon: Palette, description: "Responsive React & Tailwind CSS solutions." },
  { title: "Flutter Apps", icon: Smartphone, description: "Cross-platform mobile experiences." },
  { title: "SQL Databases", icon: Database, description: "Advanced queries and data architecture." },
  { title: "Node.js Backend", icon: Server, description: "Scalable APIs and server-side logic." },
  { title: "Computer Vision", icon: Eye, description: "Image processing and object detection." },
  { title: "Cloud & Deployment", icon: Cloud, description: "Deploying and managing scalable apps." },
  { title: "System Design", icon: Cpu, description: "Automation and efficient architecture." },
];

export const SKILLS: Skill[] = [
  { name: "Python", level: 90, category: "Language" },
  { name: "Dart (Flutter)", level: 85, category: "Framework" },
  { name: "TypeScript", level: 85, category: "Language" },
  { name: "SQL Server", level: 85, category: "Database" },
  { name: "Node.js", level: 75, category: "Framework" },
  { name: "YOLO / OpenCV", level: 80, category: "AI" },
  { name: "Tailwind CSS", level: 90, category: "Tool" },
  { name: "FastAPI", level: 70, category: "Framework" },
];

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    role: "Developer & AI-ML Engineer",
    company: "DataCare Softech",
    period: "2023 - Present",
    description: [
      "Leading AI/ML research initiatives and model integration.",
      "Developing modern web interfaces using React, TypeScript, and Tailwind CSS.",
      "Building cross-platform Flutter mobile applications for iOS and Android.",
      "Architecting SQL Server databases for high-performance data handling."
    ]
  },
  {
    id: 2,
    role: "B.Tech CSE – AI/ML",
    company: "Adani University",
    period: "2022 - 2026",
    description: [
      "Pursuing Bachelor of Technology in Computer Science with specialization in AI & ML.",
      "Conducting lab-based AI research and academic projects.",
      "Focusing on advanced algorithms, neural networks, and system design."
    ]
  },
  {
    id: 3,
    role: "Schooling",
    company: "Shiv Ashish World School, Ahmedabad",
    period: "Completed",
    description: [
      "Completed higher secondary education with a focus on Science and Mathematics.",
      "Participated in various tech-related extracurricular activities and foundational coding."
    ]
  }
];

export const SOCIALS: SocialLink[] = [
  { name: "GitHub", url: "https://github.com", icon: Github },
  { name: "LinkedIn", url: "https://linkedin.com", icon: Linkedin },
  { name: "Instagram", url: "https://instagram.com", icon: Instagram },
  { name: "Facebook", url: "https://facebook.com", icon: Facebook },
  { name: "Email", url: `mailto:${PERSONAL_INFO.email}`, icon: Mail },
];