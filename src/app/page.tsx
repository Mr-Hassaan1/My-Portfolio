"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  GraduationCap,
  Mail,
} from "lucide-react";
import {
  FaCss3,
  FaGithub,
  FaLaptopCode,
  FaLinkedinIn,
} from "react-icons/fa";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillCard } from "@/components/SkillCard";
import { ProjectCard } from "@/components/ProjectCard";
import { AnimatedTyping } from "@/components/AnimatedTyping";
import { Navbar } from "@/components/Navbar";
import { projects, skills } from "@/data/sections";
import {
  SiHtml5,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiBootstrap,
  SiTailwindcss,
  SiSass,
  SiVite,
  SiStyledcomponents,
  SiReactquery,
  SiRedux,
  SiReacthookform,
  SiReactrouter,
  SiShadcnui,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPython,
  SiCplusplus,
  SiGit,
  SiGithub,
  SiGitlab,
  SiPostman,
  SiVercel,
  SiBabel,
  SiGithubpages,
  SiGitpod,
} from "react-icons/si";

const iconMap = {
  SiHtml5,
  SiCss3: FaCss3,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiBootstrap,
  SiTailwindcss,
  SiSass,
  SiVite,
  SiStyledcomponents,
  SiReactquery,
  SiRedux,
  SiReacthookform,
  SiReactrouter,
  SiShadcnui,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPython,
  SiCplusplus,
  SiGit,
  SiGithub,
  SiGitlab,
  SiVisualstudiocode: FaLaptopCode,
  SiPostman,
  SiVercel,
  SiBabel,
  SiGithubpages,
  SiGitpod,
};

export default function Home() {
  return (
    <>
      <main className="relative overflow-hidden px-6 pb-28 sm:px-10 lg:px-16">
        <Navbar />

        <section
          id="home"
          className="hero-section relative -mx-6 flex min-h-[calc(100svh-160px)] scroll-mt-24 items-center justify-center overflow-hidden px-6 py-16 text-center sm:-mx-10 sm:px-10 lg:-mx-16 lg:px-16"
        >
          <div className="hero-wireframe" aria-hidden="true">
            <svg viewBox="0 0 420 420" fill="none">
              <path
                d="M210 27 337 84 391 210 337 336 210 393 83 336 29 210 83 84 210 27Z"
                stroke="currentColor"
              />
              <path
                d="m83 84 254 252M337 84 83 336M210 27v366M29 210h362M83 84l254 0-127 309-127-309ZM83 336l254 0-127-309-127 309Z"
                stroke="currentColor"
              />
              <circle cx="210" cy="210" r="96" stroke="currentColor" />
              <ellipse cx="210" cy="210" rx="96" ry="38" stroke="currentColor" />
              <ellipse
                cx="210"
                cy="210"
                rx="38"
                ry="96"
                stroke="currentColor"
              />
            </svg>
          </div>

          <motion.div
            className="hero-content relative z-10 mx-auto w-full max-w-5xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-violet-400/20 bg-violet-400/10 px-5 py-3 font-mono text-sm text-violet-200 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.8)]" />
              Available for exciting opportunities
            </div>

            <h1 className="hero-title font-extrabold leading-[1.05] tracking-[-0.065em] text-white">
              MERN Stack
              <span className="hero-title-gradient block">Developer</span>
            </h1>
            <p className="mt-7 text-lg font-medium text-slate-200 sm:text-xl">
              Hi, I&apos;m Muhammad Hassaan Tahir
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              I build modern, thoughtful web experiences from the first line of
              code to the final pixel.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-violet-100"
              >
                Explore my work <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white hover:border-violet-300/50 hover:bg-white/5"
              >
                Get in touch
              </a>
              <a
                href="/Muhammad-Hassaan-Tahir-CV.pdf"
                download="Muhammad-Hassaan-Tahir-CV.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/5 px-6 py-3 text-sm font-medium text-violet-100 hover:border-violet-300/40 hover:bg-violet-300/10"
              >
                Download CV <Download className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10">
              <AnimatedTyping />
            </div>
          </motion.div>
        </section>

        <motion.section
          id="about"
          className="mx-auto mt-8 max-w-7xl"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" },
          }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="mb-10 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-sky-300/70">
              About me
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Hi, I’m Muhammad Hassaan Tahir.
            </h2>
          </div>
          <div className="about-layout">
            <div className="about-profile-column">
              <article className="about-profile-card">
                <div className="about-profile-meta">
                  <span className="about-monogram">MHT</span>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                    Professional summary
                  </p>
                </div>
                <div className="mt-8">
                  <h3 className="text-2xl font-semibold leading-tight text-white sm:text-3xl">
                    MERN Stack Developer focused on building user-friendly web
                    applications.
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                    MERN Stack Developer experienced in building responsive web
                    applications, REST APIs, authentication, and MongoDB data
                    models with React, Node.js, and Express.
                  </p>
                </div>
                <div className="about-focus-list">
                  <span>
                    <Code2 className="h-4 w-4" /> React &amp; Next.js
                  </span>
                  <span>
                    <Code2 className="h-4 w-4" /> Node.js &amp; REST APIs
                  </span>
                  <span>
                    <Code2 className="h-4 w-4" /> MongoDB &amp; SQL
                  </span>
                </div>
              </article>

              <article className="about-education-card">
                <div className="about-education-icon">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-violet-300">
                    Education
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-white">
                    Associate Degree in Computer Science
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Riphah International University · 2022–2024
                  </p>
                  <p className="mt-3 text-xs text-slate-500">
                    MERN Stack Web Development · Technocation · 2025
                  </p>
                </div>
              </article>
            </div>

            <article className="about-experience-card">
              <div className="about-experience-heading">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-violet-300">
                    Career journey
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">
                    Experience
                  </h3>
                </div>
                <span className="about-experience-total">
                  <BriefcaseBusiness className="h-4 w-4" />
                  1 year professional
                </span>
              </div>

              <div className="about-timeline">
                <div className="about-timeline-entry">
                  <p className="about-timeline-date">Sep 2025 – Aug 2026</p>
                  <h4>MERN Stack Developer</h4>
                  <p className="about-timeline-company">
                    Technocation Pvt. Ltd. · Rawalpindi
                  </p>
                  <p className="about-timeline-description">
                    Developed full-stack MERN applications, responsive React
                    interfaces, REST APIs, authentication, and MongoDB data
                    models. Worked with Next.js routing and deployed projects
                    to Vercel, Netlify, and Render.
                  </p>
                </div>
                <div className="about-timeline-entry">
                  <p className="about-timeline-date">Jun 2025 – Aug 2025</p>
                  <h4>MERN Stack Developer Intern</h4>
                  <p className="about-timeline-company">
                    Technocation Pvt. Ltd. · Rawalpindi
                  </p>
                  <p className="about-timeline-description">
                    Built reusable React components, integrated REST APIs, and
                    supported authentication, database operations, and
                    application debugging.
                  </p>
                </div>
                <div className="about-timeline-entry">
                  <p className="about-timeline-date">2022 – Present</p>
                  <h4>Freelance Graphic Designer</h4>
                  <p className="about-timeline-company">Self-employed</p>
                  <p className="about-timeline-description">
                    Create branding and promotional graphics, coordinating
                    directly with clients from brief through final delivery.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </motion.section>

        <section
          id="skills"
          className="mx-auto mt-14 max-w-7xl scroll-mt-28 sm:scroll-mt-32"
        >
          <SectionHeading
            align="center"
            eyebrow="Skills"
            title="Modern stack, polished workflow"
            description="A collection of frontend, backend, database, and tooling skills used to build fast and delightful digital products."
          />
          <div className="skills-grid-layout">
            {skills.map((category) => (
              <div
                key={category.category}
                className={`skills-category ${category.category === "Frontend" ? "skills-category-featured" : ""}`}
              >
                <div className="skills-category-heading">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-300/70">
                      Expertise
                    </p>
                    <h3 className="mt-1 text-xl font-semibold text-white">
                      {category.category}
                    </h3>
                  </div>
                  <span className="skills-count">
                    {String(category.items.length).padStart(2, "0")} skills
                  </span>
                </div>
                <div className="skills-items-grid">
                  {category.items.map((item) => {
                    const Icon = iconMap[
                      item.icon as keyof typeof iconMap
                    ] as unknown as React.ComponentType<{ className?: string }>;
                    return (
                      <SkillCard
                        key={item.name}
                        name={item.name}
                        Icon={Icon}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <motion.section
          id="projects"
          className="mx-auto mt-20 max-w-7xl"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" },
          }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            align="center"
            eyebrow="Projects"
            title="Selected work, from feature to implementation."
            description="A closer look at what I built, how each project works, and the tools behind it."
          />
          <div className="grid gap-8 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </motion.section>

        <motion.section
          id="contact"
          className="mx-auto mt-20 max-w-7xl"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" },
          }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeading
            align="left"
            eyebrow="Get in touch"
            title="Let’s make your next idea work on the web."
            description="Have a project, opportunity, or collaboration in mind? I’d love to hear from you."
          />
          <div className="contact-panel">
            <div className="contact-copy">
              <span className="contact-availability">
                <span />
                Open to opportunities
              </span>
              <h3>Good work starts with a conversation.</h3>
              <p>
                I’m a MERN Stack Developer interested in building useful,
                reliable web experiences with a great team.
              </p>
              <a
                className="contact-github-link"
                href="https://github.com/Mr-Hassaan1"
                target="_blank"
                rel="noreferrer"
              >
                Explore my GitHub <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="contact-methods">
              <a
                className="contact-method"
                href="mailto:mr.hassaan05@gmail.com"
              >
                <span className="contact-method-icon">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="contact-method-copy">
                  <span>Email me</span>
                  <strong>mr.hassaan05@gmail.com</strong>
                </span>
                <ArrowUpRight className="contact-method-arrow h-4 w-4" />
              </a>
              <a
                className="contact-method"
                href="https://github.com/Mr-Hassaan1"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-method-icon">
                  <FaGithub className="h-5 w-5" />
                </span>
                <span className="contact-method-copy">
                  <span>GitHub</span>
                  <strong>github.com/Mr-Hassaan1</strong>
                </span>
                <ArrowUpRight className="contact-method-arrow h-4 w-4" />
              </a>
              <a
                className="contact-method"
                href="https://www.linkedin.com/in/mr-hassaan1"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-method-icon">
                  <FaLinkedinIn className="h-5 w-5" />
                </span>
                <span className="contact-method-copy">
                  <span>LinkedIn</span>
                  <strong>linkedin.com/in/mr-hassaan1</strong>
                </span>
                <ArrowUpRight className="contact-method-arrow h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.section>
      </main>
    </>
  );
}
