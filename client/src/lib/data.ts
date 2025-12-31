import { Github, Linkedin, Mail, Twitter, Code2, Palette, Database, Globe, Briefcase, Wrench } from "lucide-react";

export const personalInfo = {
  name: "Md Fokhrul Islam",
  title: "Full Stack Developer",
  bio: "I build accessible, pixel-perfect, secure, and performant web applications with a focus on user experience.",
  email: "hello@fokhrul.com",
  cvUrl: "#", // Update this with actual CV URL or set to a blob/file
  socials: [
    {
      name: "GitHub",
      url: "https://github.com",
      icon: Github,
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com",
      icon: Linkedin,
    },
    {
      name: "Twitter",
      url: "https://twitter.com",
      icon: Twitter,
    },
    {
      name: "Email",
      url: "mailto:hello@fokhrul.com",
      icon: Mail,
    }
  ]
};

export const aboutText = `I'm a passionate full-stack developer with a strong foundation in both frontend and backend technologies. With expertise in modern web technologies, I create scalable and user-friendly applications. I'm committed to writing clean, maintainable code and staying updated with the latest industry trends.`;

export const skills = [
  {
    category: "Technical",
    icon: Code2,
    items: ["Python", "Java", "C", "JavaScript", "HTML", "CSS", "SQL", "React", "TailwindCSS", "Node.js"]
  },
  {
    category: "Professional",
    icon: Briefcase,
    items: ["Documentation", "Project coordination", "Stakeholder communication", "Report writing", "Presentation design"]
  },
  {
    category: "Tools",
    icon: Wrench,
    items: ["Git/GitHub", "VS Code", "MS Office", "Google Workspace", "Jupyter", "Figma"]
  }
];

export const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-featured online store built with Next.js, Stripe, and Sanity CMS. Features include real-time inventory, user authentication, and a custom admin dashboard.",
    tags: ["Next.js", "TypeScript", "Stripe", "Sanity"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
    link: "#",
    github: "#"
  },
  {
    title: "Task Management App",
    description: "A collaborative task management tool with real-time updates using WebSockets. Supports drag-and-drop interfaces and team workspaces.",
    tags: ["React", "Node.js", "Socket.io", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=1000&auto=format&fit=crop",
    link: "#",
    github: "#"
  },
  {
    title: "AI Content Generator",
    description: "SaaS application leveraging OpenAI API to help marketers generate blog posts and social media content. Includes subscription management.",
    tags: ["OpenAI", "React", "Tailwind", "Firebase"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop",
    link: "#",
    github: "#"
  }
];

export const experience = [
  {
    company: "Tech Solutions Inc.",
    role: "Senior Frontend Developer",
    period: "2021 - Present",
    description: "Leading the frontend team in rebuilding the legacy dashboard using React and TypeScript. Improved load times by 40%."
  },
  {
    company: "Creative Agency",
    role: "Full Stack Developer",
    period: "2019 - 2021",
    description: "Developed custom websites and web applications for diverse clients. Implemented CMS solutions and integrated third-party APIs."
  },
  {
    company: "StartUp Hub",
    role: "Junior Developer",
    period: "2018 - 2019",
    description: "Collaborated on the development of a MVP for a fintech product. Assisted in backend API development and database design."
  }
];

export const education = [
  {
    institution: "University of Technology",
    degree: "Bachelor of Science in Computer Science",
    period: "2014 - 2018",
    description: "Graduated with Honors. Specialized in Software Engineering and Artificial Intelligence."
  }
];
