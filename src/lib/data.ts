import { Code, Megaphone, PenTool, BarChart, Bot, Mail, Globe, Server, Settings, FileText, Linkedin, Sparkles, CheckCircle, Handshake, Target, Palette, Search, MessageSquare, Briefcase, Mic, PencilRuler, Zap, Users } from 'lucide-react';

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/#about' },
  { name: 'Services', href: '/#services' },
  { name: 'Contact', href: '/contact' },
];

export const departments = [
  {
    name: 'Sivex Studio',
    description: 'High-end websites, web apps, automations, e-commerce, SEO, maintenance, and complex builds.',
    link: '/studio',
  },
  {
    name: 'Sivex Marketing',
    description: 'SMM, content creation, paid ads, market research, creative production, strategy, and customer journey optimization.',
    link: '/marketing',
  },
  {
    name: 'CVEEEZ',
    description: 'AI CV builder, job portal, recruitment services, e-commerce platform, and HR tools.',
    link: '/cveeez',
  },
];


const studioServices = [
    { icon: Globe, titleKey: 'webDev.title', descriptionKey: 'webDev.description' },
    { icon: Target, titleKey: 'landingPages.title', descriptionKey: 'landingPages.description' },
    { icon: Server, titleKey: 'webApps.title', descriptionKey: 'webApps.description' },
    { icon: Code, titleKey: 'ecom.title', descriptionKey: 'ecom.description' },
    { icon: Zap, titleKey: 'automation.title', descriptionKey: 'automation.description' },
    { icon: Handshake, titleKey: 'integrations.title', descriptionKey: 'integrations.description' },
];

const marketingServices = [
    { icon: Users, titleKey: 'smm.title', descriptionKey: 'smm.description' },
    { icon: PenTool, titleKey: 'contentCreation.title', descriptionKey: 'contentCreation.description' },
    { icon: BarChart, titleKey: 'paidAds.title', descriptionKey: 'paidAds.description' },
    { icon: Target, titleKey: 'mktgStrategy.title', descriptionKey: 'mktgStrategy.description' },
    { icon: Search, titleKey: 'marketResearch.title', descriptionKey: 'marketResearch.description' },
    { icon: Palette, titleKey: 'ugc.title', descriptionKey: 'ugc.description' },
    { icon: PencilRuler, titleKey: 'branding.title', descriptionKey: 'branding.description' },
    { icon: MessageSquare, titleKey: 'whatsappCampaigns.title', descriptionKey: 'whatsappCampaigns.description' },
    { icon: Zap, titleKey: 'mktgAutomation.title', descriptionKey: 'mktgAutomation.description' },
    { icon: Bot, titleKey: 'community.title', descriptionKey: 'community.description' },
];

const cveeezServices = [
    { icon: FileText, titleKey: 'cvWriting.title', descriptionKey: 'cvWriting.description' },
    { icon: Mail, titleKey: 'coverLetter.title', descriptionKey: 'coverLetter.description' },
    { icon: Linkedin, titleKey: 'linkedin.title', descriptionKey: 'linkedin.description' },
    { icon: Briefcase, titleKey: 'careerConsult.title', descriptionKey: 'careerConsult.description' },
    { icon: Mic, titleKey: 'interviewCoach.title', descriptionKey: 'interviewCoach.description' },
    { icon: Sparkles, titleKey: 'portfolio.title', descriptionKey: 'portfolio.description' },
];

export const allServices = {
    studio: studioServices,
    marketing: marketingServices,
    cveeez: cveeezServices
};


export const whyChooseUsReasons = [
  {
    icon: CheckCircle,
    title: 'Strategy', 
    description: 'Data-driven strategies that ensure every digital touchpoint is optimized for success.' 
  },
  {
    icon: CheckCircle,
    title: 'Creativity', 
    description: 'Innovative and bold creative solutions that capture attention and drive engagement.' 
  },
  {
    icon: CheckCircle,
    title: 'ROI', 
    description: 'A relentless focus on delivering measurable return on investment for all our partners.' 
  },
  {
    icon: CheckCircle,
    title: 'Engineering', 
    description: 'Robust, scalable, and secure applications built with cutting-edge technology.' 
  },
  {
    icon: CheckCircle,
    title: 'Fast Execution', 
    description: 'Agile development and project management for rapid delivery without compromising quality.' 
  },
];

export const xfuseStudioServices = [
  "High-end websites",
  "Web apps / dashboards",
  "Automations",
  "E-commerce",
  "SEO",
  "Maintenance",
  "Complex builds",
];

export const technologies = ["React", "Next.js", "Node.js", "TypeScript", "GraphQL", "Firebase", "Vercel", "Three.js"];

export const xfuseMarketingServices = [
    "Social Media Management",
    "Content Creation",
    "Paid Advertising",
    "Market Research",
    "Creative Production",
    "Marketing Strategy",
    "Customer Journey Mapping"
];

export const marketingTeam = [
    { name: "Jane Doe", role: "Head of Marketing", imageId: "team1" },
    { name: "John Smith", role: "Lead Strategist", imageId: "team2" },
    { name: "Emily White", role: "Content Director", imageId: "team3" },
];

export const testimonials = [
    { quote: "Sivex Marketing transformed our online presence. Their strategic approach to content is second to none.", author: "CEO of Innovate Inc." },
    { quote: "The customer journey map they developed gave us incredible insights. Highly recommended.", author: "Marketing Director at TechCorp" },
];

export const portfolioProjects = [
  {
    titleKey: "portfolio.project1.title",
    department: "Studio",
    departmentKey: "departments.studioTitle",
    imageId: "portfolio1"
  },
  {
    titleKey: "portfolio.project2.title",
    department: "Studio",
    departmentKey: "departments.studioTitle",
    imageId: "portfolio2"
  },
  {
    titleKey: "portfolio.project3.title",
    department: "Marketing",
    departmentKey: "departments.marketingTitle",
    imageId: "portfolio3"
  },
  {
    titleKey: "portfolio.project4.title",
    department: "Marketing",
    departmentKey: "departments.marketingTitle",
    imageId: "portfolio4"
  },
  {
    titleKey: "portfolio.project5.title",
    department: "CVEEEZ",
    departmentKey: "departments.cveeezTitle",
    imageId: "portfolio5"
  },
  {
    titleKey: "portfolio.project6.title",
    department: "CVEEEZ",
    departmentKey: "departments.cveeezTitle",
    imageId: "portfolio6"
  }
];
