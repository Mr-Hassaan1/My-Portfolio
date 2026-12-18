import { motion } from 'framer-motion';
import type { ComponentType } from 'react';

interface SkillCardProps {
  name: string;
  Icon: ComponentType<{ className?: string }>;
}

export function SkillCard({ name, Icon }: SkillCardProps) {
  return (
    <motion.div
      className="skill-tile group flex min-h-[68px] items-center gap-3 rounded-2xl p-3"
      whileHover={{ y: -3 }}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="skill-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-violet-200">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <h4 className="text-sm font-medium leading-4 text-slate-100">{name}</h4>
      </div>
    </motion.div>
  );
}
