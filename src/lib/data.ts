import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    throw new Error(`Image with id "${id}" not found.`);
  }
  return image;
};

export const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Publications', href: '#publications' },
  { name: 'Contact', href: '#contact' },
];

export const about = {
  name: 'Sumit Kumar Verma!',
  title: 'Empowering students through knowledge, guidance, and mentorship.',
  bio: "A dedicated teaching professional with a strong passion for shaping young minds, fostering critical thinking, and inspiring students to achieve academic excellence through innovative and engaging teaching methodologies.",
  headshot: getImage('headshot'),
};

export const skills = [
  '10+ Years of Teaching Experience',
  '16+ Technical Subjects Taught & Mastered',
  '2500+ Students Mentored',
  'Curriculum Development',
  'Student Mentoring',
  'Academic Support',
];

export const experiences = [
  {
    role: "Assistant Professor",
    institution: "St. Xavier’s College of Management & Technology",
    period: "July 2025 - Present",
    description: ""
  },
  {
    role: "Head of Department (BCA)",
    institution: "Arcade Business College, Patna",
    period: "June 2023 - July 2025",
    description: ""
  },
  {
    role: "Visiting Faculty",
    institution: "J.D Women’s, Ganga Devi, Dwarika, S.K College",
    period: "2018 - 2024",
    description: "Java, Data Structures, BCA Subjects"
  },
  {
    role: "Software Developer",
    institution: "DIT, Dehradun",
    period: "2013",
    description: ""
  },
  {
    role: "Software Engineer",
    institution: "IBM Global, Bangalore",
    period: "2010 - 2012",
    description: ""
  }
];

export const researchInterests = [
  "Teaching & Mentoring Delivering lectures on Computer Science and IT subjects, including Java, Python, Data Structures, and DBMS.",
  "Curriculum Development Designing and updating technical course content to match industry trends, ensuring students are job-ready.",
  "Workshops & Seminars Conducting workshops on programming, web development, and emerging technologies to enhance practical learning.",
  "Research & Publications Published research papers in computer science and contributed to academic development.",
];

export const programmingSkills = [
  {
    name: 'JavaScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    name: 'TypeScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  },
  {
    name: 'React',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'Next.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
  },
  {
    name: 'Node.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'Python',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
  {
    name: 'HTML5',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  },
  {
    name: 'CSS3',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  },
];

export const publications = [
  {
    id: 1,
    title: 'Security Threats in Cloud Computing A Study on Data Protection and Mitigation Strategies',
    description: 'Cloud computing, data protection, security threats, mitigation strategies, cloud security, IaaS, PaaS, SaaS, shared responsibility, cybersecurity.',
    category: 'Research Paper',
    image: getImage('project-1'),
    link: 'https://shodhsamagam.com/uploads/issues_tbl/1758541311ecurity-Threats-in-Cloud-Computing-A-Study-on-Data-Protection-and-Mitigation-Strategiessss.pdf',
  },
  
];
