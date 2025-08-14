import { Project, Certificate, Internship, Skill } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Campus Connect',
    description: 'A comprehensive campus management platform built with MERN stack, featuring secure authentication and real-time updates.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT', 'bcrypt'],
    featured: true
  },
  {
    id: '2',
    title: 'Vicinity',
    description: 'Full-stack property listing platform with advanced search, user authentication, and property management features.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'Cloudinary'],
    featured: true
  },
  {
    id: '3',
    title: 'Chat App',
    description: 'Real-time messaging application with Socket.io integration, supporting group chats and file sharing.',
    techStack: ['Node.js', 'Socket.io', 'React', 'MongoDB'],
  },
  {
    id: '4',
    title: 'ChatGPT to PDF',
    description: 'Web application that converts ChatGPT conversations to PDF format using PDFCrowd API integration.',
    techStack: ['JavaScript', 'HTML', 'CSS', 'PDFCrowd API'],
  },
  {
    id: '5',
    title: 'Conversational Chatbot',
    description: 'AI-powered chatbot built with Google Gemini SDK, featuring natural language processing and context awareness.',
    techStack: ['Python', 'Google Gemini SDK', 'JavaScript', 'React'],
  }
];

export const certificates: Certificate[] = [
  // {
  //   id: '1',
  //   title: 'Complete Web Development Bootcamp',
  //   platform: 'Coursera',
  //   certificateUrl: '#',
  //   issueDate: '2024'
  // },
  // {
  //   id: '2',
  //   title: 'React - The Complete Guide',
  //   platform: 'Coursera',
  //   certificateUrl: '#',
  //   issueDate: '2024'
  // },
  {
    id: '1',
    title: 'ServiceNow - Certified System Administrator',
    platform: 'ServiceNow',
    certificateUrl: 'https://drive.google.com/file/d/1e0MKHG2FZoFAhvqgC7L1gRQPgo6G4tNK/view?usp=sharing',
    issueDate: '2025'
  },
  // {
  //   id: '4',
  //   title: 'Python for Data Science',
  //   platform: 'Coursera',
  //   certificateUrl: '#',
  //   issueDate: '2023'
  // },
  {
    id: '2',
    title: 'ServiceNow - Certified Application Developer',
    platform: 'ServiceNow',
    certificateUrl: 'https://drive.google.com/file/d/164vf9f-zH3VKu24A1HCAZUEL9E4z60n1/view?usp=drive_link',
    issueDate: '2025'
  }
];

export const internships: Internship[] = [
  {
    id: '1',
    company: 'Vicinity Pvt. Ltd',
    role: 'Full-Stack Developer Intern',
    duration: 'jan 2025 - feb 2025',
    description: 'At Vicinity, I developed a full-stack property rental platform using MERN. I implemented secure authentication, media uploads using Cloudinary, and created dynamic UIs with React. I learned how to manage backend architecture and improve user experience through robust APIs.',
    techStack: ['MERN', 'Cloudinary', 'JWT', 'React']
  },
  {
    id: '2',
    company: 'Electromob Pvt. Ltd',
    role: 'Full-Stack Developer Intern',
    duration: 'may 2025 - Jul 2025',
    companyUrl: 'https://www.elecktromob.com/',
    description: 'Developed a feature-rich full-stack web application for booking electric bikes for both personal and rider-based rentals. Built scalable REST APIs, integrated real-time communication, and deployed using industry-standard cloud platforms.',
    keyFeatures: [
      '🔐 JWT Auth with role-based dashboards',
      '💬 Real-Time Chat (Socket.io)',
      '📆 Booking & Rental Management',
      '🛠️ Admin Dashboard for managing inventory, bookings, and support',
      '🗄️ MongoDB for backend data',
      '🖥️ Frontend in React.js (responsive & mobile-friendly)',
      '🚀 Deployed via Render (backend) and Vercel (frontend) using CI/CD'
    ],
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'React.js', 'Socket.io']
  }
];

export const skills: Skill[] = [
  // Languages
  { id: '1', name: 'Python', category: 'Languages' },
  { id: '2', name: 'C++', category: 'Languages' },
  { id: '3', name: 'JavaScript', category: 'Languages' },
  
  // Web
  { id: '4', name: 'HTML', category: 'Web' },
  { id: '5', name: 'CSS', category: 'Web' },
  { id: '6', name: 'Tailwind CSS', category: 'Web' },
  
  // Libraries
  { id: '7', name: 'React', category: 'Libraries' },
  { id: '8', name: 'Express', category: 'Libraries' },
  { id: '9', name: 'Mongoose', category: 'Libraries' },
  { id: '10', name: 'Redux', category: 'Libraries' },
  { id: '11', name: 'Axios', category: 'Libraries' },
  { id: '12', name: 'Matplotlib', category: 'Libraries' },
  
  // Tools
  { id: '13', name: 'VS Code', category: 'Tools' },
  { id: '14', name: 'GitHub', category: 'Tools' },
  { id: '15', name: 'Firebase', category: 'Tools' },
  { id: '16', name: 'Google Colab', category: 'Tools' },
  { id: '17', name: 'Jupyter', category: 'Tools' },
  
  // Databases
  { id: '18', name: 'MongoDB', category: 'Databases' },
  { id: '19', name: 'MySQL', category: 'Databases' }
];