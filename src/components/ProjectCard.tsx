import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

interface ProjectCardProps {
  title: string;
  role: string;
  description: string;
  highlights: string[];
  tech: string[];
  demoUrl: string;
  repoUrl: string;
  image: string;
}

export function ProjectCard({
  title,
  role,
  description,
  highlights,
  tech,
  demoUrl,
  repoUrl,
  image,
}: ProjectCardProps) {
  return (
    <motion.article
      className="project-case-study glass-panel card-glow group overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/20"
      whileHover={{ y: -6 }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
    >
      <div className="project-image relative h-52 w-full overflow-hidden">
        <Image
          src={image}
          alt={`${title} project preview`}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/5 to-transparent" />
      </div>

      <div className="project-card-content">
        <div>
          <p className="project-role">{role}</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{title}</h3>
          <p className="project-summary">{description}</p>
        </div>

        <div className="project-highlights">
          <p className="project-detail-label">What I built</p>
          <ul>
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>

        <div className="project-tech-list" aria-label={`${title} technologies`}>
          {tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="project-actions">
          <a
            href={demoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${title} live demo`}
            className="project-action-primary"
          >
            Live demo <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${title} source code on GitHub`}
            className="project-action-secondary"
          >
            <FaGithub className="h-4 w-4" /> Source
          </a>
        </div>
      </div>
    </motion.article>
  );
}
