export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "HTML", icon: "SiHtml5" },
      { name: "CSS", icon: "SiCss3" },
      { name: "Sass", icon: "SiSass" },
      { name: "Tailwind CSS", icon: "SiTailwindcss" },
      { name: "Bootstrap", icon: "SiBootstrap" },
      { name: "React", icon: "SiReact" },
      { name: "Next.js", icon: "SiNextdotjs" },
      { name: "Vite", icon: "SiVite" },
      { name: "Styled Components", icon: "SiStyledcomponents" },
      { name: "Context API", icon: "SiReact" },
      { name: "React Query", icon: "SiReactquery" },
      { name: "Redux", icon: "SiRedux" },
      { name: "Redux Toolkit", icon: "SiRedux" },
      { name: "React Hook Form", icon: "SiReacthookform" },
      { name: "React Router", icon: "SiReactrouter" },
      { name: "shadcn/ui", icon: "SiShadcnui" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: "SiNodedotjs" },
      { name: "Express.js", icon: "SiExpress" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MongoDB", icon: "SiMongodb" },
      { name: "MySQL", icon: "SiMysql" },
    ],
  },
  {
    category: "Languages",
    items: [
      { name: "JavaScript", icon: "SiJavascript" },
      { name: "TypeScript", icon: "SiTypescript" },
      { name: "Python", icon: "SiPython" },
      { name: "C++", icon: "SiCplusplus" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: "SiGit" },
      { name: "GitHub", icon: "SiGithub" },
      { name: "GitLab", icon: "SiGitlab" },
      { name: "VS Code", icon: "SiVisualstudiocode" },
      { name: "Postman", icon: "SiPostman" },
      { name: "Vercel", icon: "SiVercel" },
      { name: "Babel", icon: "SiBabel" },
      { name: "GitHub Pages", icon: "SiGithubpages" },
      { name: "Gitpod", icon: "SiGitpod" },
    ],
  },
];

export const projects = [
  {
    title: "Blogify",
    role: "Full-stack MERN application",
    description:
      "A blog platform for publishing posts and engaging with a community.",
    highlights: [
      "JWT authentication and user profiles",
      "Image uploads powered by Cloudinary",
      "Likes, comments, and a user dashboard",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"],
    demoUrl: "https://blogifypk.vercel.app/",
    repoUrl: "https://github.com/Mr-Hassaan1/Blogify-Frontend",
    image: "/images/projects/blogify.webp",
  },
  {
    title: "Music Academy",
    role: "Next.js learning platform",
    description:
      "A responsive online learning experience with a clean, modern interface.",
    highlights: [
      "Responsive layouts for different screen sizes",
      "Built with Next.js and React",
      "Styled with Tailwind CSS",
    ],
    tech: ["Next.js", "React", "Tailwind CSS"],
    demoUrl: "https://musicacademy-pk.vercel.app/",
    repoUrl: "https://github.com/Mr-Hassaan1/Music-Academy",
    image: "/images/projects/music-academy.webp",
  },
  {
    title: "Blog App",
    role: "React blog application",
    description:
      "A lightweight, responsive interface for browsing and reading blog posts.",
    highlights: [
      "Responsive post browsing and reading",
      "Client-side navigation with React Router",
      "Built with React and Tailwind CSS",
    ],
    tech: ["React", "React Router", "Tailwind CSS"],
    demoUrl: "https://blog-app-pk.vercel.app/",
    repoUrl: "https://github.com/Mr-Hassaan1/Blog-App",
    image: "/images/projects/blog-app.webp",
  },
];
