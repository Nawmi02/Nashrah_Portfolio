import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Briefcase,
  CalendarDays,
  MapPin,
  CheckCircle,
  ExternalLink,
  FileText,
  Users,
} from "lucide-react";
import unysabLogo from "../assets/logo/unysab.jpg";

// Optional fields per item: website, logo, duration, length, location, tech, certificate
const experienceGroups = [
  {
    heading: "Professional Experience",
    icon: Briefcase,
    items: [
      {
        role: "Backend Web Development Intern",
        company: "Eutropia IT",
        website: "https://eutropia-it.com",
        type: "Internship",
        duration: "Aug 2026 - Dec 2026",
        length: "4 months",
        location: "Bangladesh",
        highlights: [
          "Built Dayleebit, a habit-tracking app with a Django REST API, Celery-scheduled reminders, streaks, XP and badges.",
          "Completed assigned backend development tasks carefully and on time.",
          "Wrote clean, reliable code and picked up new tools quickly.",
          "Worked closely with the team, following the company's development practices.",
        ],
        tech: ["Django REST Framework", "PostgreSQL", "Celery", "Redis", "Docker", "React Native (Expo)"],
        certificate: "/certificates/eutropia.png",
      },
    ],
  },
  {
    heading: "Leadership & Volunteering",
    icon: Users,
    items: [
      {
        role: "Associate Member (Batch 19)",
        company: "United Nations Youth & Students Association of Bangladesh (UNYSAB)",
        logo: unysabLogo,
        type: "Volunteering",
        highlights: [
          "Engaging with youth initiatives that promote the UN Sustainable Development Goals.",
        ],
      },
    ],
  },
];

const ExperienceCard = ({ exp, delay, isInView }) => (
  <motion.div
    initial={{ opacity: 0, x: -40 }}
    animate={isInView ? { opacity: 1, x: 0 } : {}}
    transition={{ delay, duration: 0.6 }}
    className="relative pl-8 md:pl-12"
  >
    {/* Timeline dot */}
    <span className="absolute -left-[9px] top-8 w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 shadow-lg shadow-cyan-500/30" />

    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-900/80 to-slate-800/50 p-6 md:p-8 backdrop-blur-xl hover:border-cyan-400/40 transition-colors"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          {exp.logo && (
            <img
              src={exp.logo}
              alt={`${exp.company} logo`}
              className="w-14 h-14 rounded-xl object-cover shrink-0 border border-slate-700"
            />
          )}
          <div>
            <h4 className="text-xl md:text-2xl font-bold text-white">{exp.role}</h4>
            {exp.website ? (
              <a
                href={exp.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-cyan-400 font-semibold hover:text-cyan-300"
              >
                {exp.company}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <p className="mt-1 text-cyan-400 font-semibold">{exp.company}</p>
            )}
          </div>
        </div>
        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
          {exp.type}
        </span>
      </div>

      {(exp.duration || exp.location) && (
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500">
          {exp.duration && (
            <span className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-emerald-400" />
              {exp.duration}
              {exp.length && ` · ${exp.length}`}
            </span>
          )}
          {exp.location && (
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-orange-400" />
              {exp.location}
            </span>
          )}
        </div>
      )}

      {exp.highlights?.length > 0 && (
        <ul className="mt-5 space-y-2">
          {exp.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-gray-300 text-sm leading-relaxed">
              <CheckCircle className="w-4 h-4 mt-0.5 text-cyan-400 shrink-0" />
              {h}
            </li>
          ))}
        </ul>
      )}

      {exp.tech?.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {exp.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1.5 text-xs rounded-lg bg-slate-800/80 border border-slate-700 text-gray-300"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {exp.certificate && (
        <a
          href={exp.certificate}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300"
        >
          <FileText className="w-4 h-4" />
          View Experience Certificate
        </a>
      )}
    </motion.div>
  </motion.div>
);

const Experience = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-24 px-6 bg-gradient-to-b from-slate-950 via-slate-900/95 to-slate-950 relative overflow-hidden"
    >
      <div className="absolute top-20 -left-40 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 -right-40 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 p-3 bg-cyan-500/10 rounded-full border border-cyan-500/20">
            <Briefcase className="w-8 h-8 text-cyan-400" />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold">
            <span className="text-cyan-400">Experience</span>
          </h2>
          <p className="text-gray-400 mt-4 text-lg">
            Internships, leadership and volunteering
          </p>
        </motion.div>

        <div className="space-y-14">
          {experienceGroups.map((group, gIndex) => {
            const GroupIcon = group.icon;
            return (
              <div key={group.heading}>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + gIndex * 0.2, duration: 0.5 }}
                  className="text-2xl font-bold text-white mb-8 flex items-center gap-3"
                >
                  <span className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                    <GroupIcon className="w-5 h-5 text-emerald-400" />
                  </span>
                  {group.heading}
                </motion.h3>

                <div className="relative border-l border-cyan-500/20 ml-3 md:ml-6 space-y-10">
                  {group.items.map((exp, index) => (
                    <ExperienceCard
                      key={`${exp.company}-${exp.role}`}
                      exp={exp}
                      delay={0.3 + gIndex * 0.2 + index * 0.15}
                      isInView={isInView}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
