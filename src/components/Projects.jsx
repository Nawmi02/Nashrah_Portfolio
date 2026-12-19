import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { 
  ExternalLink, 
  Code2, 
  Star, 
  Sparkles,
  Zap,
  Layers,
  Target,
  TrendingUp,
  Monitor,
  Square,
  Circle,
  Brain,
  Cpu,
  Database,
  Globe,
  Terminal,
  Box,
  Hexagon
} from "lucide-react";

const projects = [
  {
    title: "Dayleebit (Habit Builder)",
    category: "Full-Stack App Development",
    featured: true,
    internship: true,
    description:
      "A habit-tracking app for building good habits and breaking bad ones, with scheduled reminders, daily progress, streaks, points/XP, badges and an analytics consistency heatmap.",
    tech: ["Django REST Framework", "PostgreSQL", "Celery", "Redis", "React Native", "Expo", "TypeScript", "Docker"],
    challenge:
      "Delivering count-based scheduled reminders across devices, combining on-device notifications with server-side Celery Beat jobs, while keeping streaks and XP consistent.",
    impact:
      "Turned habit building into a rewarding routine through streaks, badges and analytics, running on mobile and web from a single Expo codebase.",
    github: "https://github.com/Nawmi02/Habit-Builder"
  },
  {
    title: "RecyConnect",
    category: "Web Development",
    featured: true,
    description:
      "A smart waste management platform designed to connect users with recycling solutions and promote sustainable practices.",
    tech: ["HTML", "Tailwind CSS", "Django", "Python"],
    challenge:
      "Building a platform that connects users with recycling solutions while managing different workflows efficiently.",
    impact:
      "Created a digital solution that encourages sustainable waste management practices.",
    github: "https://github.com/Nawmi02/RecyConnect"
  },
  {
    title: "CoDemy",
    category: "Web Development",
    featured: false,
    description:
      "An online learning platform focused on providing digital educational resources with a user-friendly experience.",
    tech: ["HTML", "Tailwind CSS", "Django"],
    challenge:
      "Developing an organized platform for delivering educational resources through an accessible web interface.",
    impact:
      "Provided a structured online learning experience through a web-based platform.",
    github: "https://github.com/Nawmi02/Code-Academy"
  },
  {
    title: "Student Performance Prediction System",
    category: "AI / Machine Learning",
    featured: true,
    description:
      "A machine learning based system that predicts student performance using academic and behavioral data analysis.",
    tech: ["Python", "Machine Learning", "Data Analysis"],
    challenge:
      "Developing predictive models to analyze academic patterns and estimate student performance.",
    impact:
      "Applied machine learning techniques to support data-driven performance analysis.",
    github: "https://github.com/Nawmi02/Student-Performance-Prediction-"
  }
];

const Projects = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [hoveredProject, setHoveredProject] = useState(null);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      }
    }
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.9,
      rotateX: -10,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 80,
        duration: 0.6,
      }
    },
    hover: {
      y: -12,
      scale: 1.02,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 150,
      }
    }
  };

  const techBadgeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
      }
    }),
    hover: {
      scale: 1.1,
      y: -2,
      transition: {
        type: "spring",
        stiffness: 300,
      }
    }
  };

  const detailItemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
      }
    }
  };

  // Floating shapes animation
  const floatShape = {
    animate: {
      y: [0, -20, 0],
      rotate: [0, 10, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }
    }
  };

  const floatShape2 = {
    animate: {
      y: [0, 15, 0],
      rotate: [0, -10, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 1,
      }
    }
  };

  const pulseCircle = {
    animate: {
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.6, 0.3],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="
        py-24
        px-6
        bg-gradient-to-b
        from-slate-950
        via-slate-900/95
        to-slate-950
        relative
        overflow-hidden
      "
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Laptop Icon */}
        <motion.div
          className="absolute top-10 right-10 text-cyan-400/10 hidden xl:block"
          animate={floatShape.animate}
        >
          <Monitor size={80} />
        </motion.div>

        {/* Floating Brain Icon */}
        <motion.div
          className="absolute bottom-20 left-10 text-purple-400/10 hidden xl:block"
          animate={floatShape2.animate}
        >
          <Brain size={70} />
        </motion.div>

        {/* Floating Circle */}
        <motion.div
          className="absolute top-1/3 left-5 text-emerald-400/10 hidden xl:block"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
            transition: {
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }
          }}
        >
          <Circle size={50} />
        </motion.div>

        {/* Floating Square */}
        <motion.div
          className="absolute bottom-1/3 right-5 text-orange-400/10 hidden xl:block"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 180, 270, 360],
            transition: {
              duration: 10,
              repeat: Infinity,
              ease: "linear",
            }
          }}
        >
          <Square size={45} />
        </motion.div>

        {/* Floating Hexagon */}
        <motion.div
          className="absolute top-1/4 left-1/4 text-cyan-400/5 hidden xl:block"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
            transition: {
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }
          }}
        >
          <Hexagon size={60} />
        </motion.div>

        {/* Floating Database */}
        <motion.div
          className="absolute bottom-1/4 right-1/4 text-emerald-400/5 hidden xl:block"
          animate={floatShape.animate}
        >
          <Database size={55} />
        </motion.div>

        {/* Pulsing Circles Background */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`circle-${i}`}
            className="absolute rounded-full border border-cyan-500/5"
            style={{
              width: 200 + i * 100,
              height: 200 + i * 100,
              left: `${10 + i * 25}%`,
              top: `${20 + i * 15}%`,
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.3, 0.1],
              rotate: [0, 360],
            }}
            transition={{
              duration: 15 + i * 5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}

        {/* Glowing Orbs */}
        <motion.div
          className="absolute top-20 -right-40 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, 20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 -left-40 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
          animate={pulseCircle.animate}
          transition={{ delay: 2 }}
        />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${
              i % 4 === 0 ? 'w-1 h-1 bg-cyan-400/20' :
              i % 4 === 1 ? 'w-1.5 h-1.5 bg-emerald-400/20' :
              i % 4 === 2 ? 'w-0.5 h-0.5 bg-purple-400/20' :
              'w-2 h-2 bg-orange-400/10'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 25, 0],
              opacity: [0, 0.5, 0],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{
              delay: 0.2,
              type: "spring",
              stiffness: 200,
              damping: 15,
            }}
            className="inline-block mb-4 p-3 bg-cyan-500/10 rounded-full border border-cyan-500/20"
          >
            <Terminal className="w-8 h-8 text-cyan-400" />
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold">
            <motion.span
              className="text-cyan-400 relative inline-block"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Featured
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.6, duration: 0.8 }}
              />
            </motion.span>
            {" "}
            <motion.span
              className="text-emerald-400 inline-block"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Projects
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto flex items-center justify-center gap-2"
          >
            <Code2 className="w-5 h-5 text-cyan-400" />
            <span>Projects built across web development and artificial intelligence</span>
            <Brain className="w-5 h-5 text-purple-400" />
          </motion.p>
        </motion.div>

        {/* Project Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => {
            const isAI = project.category === "AI / Machine Learning";
            
            return (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover="hover"
              onHoverStart={() => setHoveredProject(index)}
              onHoverEnd={() => setHoveredProject(null)}
              className={`
                relative
                group
                bg-gradient-to-br
                from-slate-900/80
                to-slate-800/50
                border
                border-slate-700/50
                rounded-2xl
                p-7
                backdrop-blur-xl
                transition-all
                duration-500
                overflow-hidden
                ${isAI ? 'border-purple-500/30' : ''}
              `}
            >
              {/* Glow Effect */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${isAI ? 'from-purple-500/0 via-orange-500/0 to-pink-500/0' : 'from-cyan-500/0 via-emerald-500/0 to-purple-500/0'}`}
                whileHover={{
                  background: isAI 
                    ? "linear-gradient(to bottom right, rgba(168,85,247,0.05), rgba(251,146,60,0.05), rgba(236,72,153,0.05))"
                    : "linear-gradient(to bottom right, rgba(6,182,212,0.05), rgba(16,185,129,0.05), rgba(168,85,247,0.05))",
                }}
                transition={{ duration: 0.5 }}
              />

              {/* AI specific neural network dots */}
              {isAI && (
                <>
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={`dot-${i}`}
                      className="absolute w-1 h-1 bg-purple-400/20 rounded-full"
                      style={{
                        left: `${10 + Math.random() * 80}%`,
                        top: `${10 + Math.random() * 80}%`,
                      }}
                      animate={{
                        scale: [1, 2, 1],
                        opacity: [0.1, 0.4, 0.1],
                      }}
                      transition={{
                        duration: 1.5 + Math.random(),
                        repeat: Infinity,
                        delay: Math.random() * 2,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </>
              )}

              {/* Top Badges */}
              <div className="flex gap-3 flex-wrap mb-6 relative z-10">
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className={`
                    px-3 py-1 rounded-md
                    ${isAI ? 'bg-purple-400/10 text-purple-400 border-purple-400/20' : 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20'}
                    border text-sm flex items-center gap-1
                  `}
                >
                  {isAI ? <Brain className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                  {project.category}
                </motion.span>

                {project.featured && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="
                      px-3 py-1 rounded-md
                      bg-yellow-400/10
                      text-yellow-400
                      border border-yellow-400/20
                      text-sm
                      flex items-center gap-1
                    "
                  >
                    <Star size={14} />
                    Featured
                  </motion.span>
                )}

                {project.internship && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.45 + index * 0.1 }}
                    className="px-3 py-1 rounded-md bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 text-sm flex items-center gap-1"
                  >
                    <Layers size={14} />
                    Internship Project
                  </motion.span>
                )}
              </div>

              {/* Title */}
              <motion.h3
                className="text-2xl font-bold text-white mb-4 relative z-10"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {project.title}
              </motion.h3>

              {/* Description */}
              <motion.p
                className="text-gray-400 leading-relaxed text-sm relative z-10"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                {project.description}
              </motion.p>

              {/* Technologies */}
              <motion.div
                className="flex flex-wrap gap-2 mt-6 relative z-10"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {project.tech.map((item, techIndex) => (
                  <motion.span
                    key={item}
                    custom={techIndex}
                    variants={techBadgeVariants}
                    whileHover="hover"
                    className={`
                      px-3 py-1.5 rounded-lg
                      bg-slate-800/80
                      border border-slate-700
                      text-gray-300
                      text-xs
                      hover:border-cyan-400/50
                      hover:text-cyan-400
                      transition-all
                      duration-300
                      cursor-default
                      flex items-center gap-1
                      ${isAI ? 'hover:border-purple-400/50 hover:text-purple-400' : ''}
                    `}
                  >
                    {isAI ? <Brain className="w-3 h-3 text-purple-400/50" /> : <Zap className="w-3 h-3 text-cyan-400/50" />}
                    {item}
                  </motion.span>
                ))}
              </motion.div>

              {/* Details Section */}
              <motion.div
                className={`border-t ${isAI ? 'border-purple-500/30' : 'border-slate-700/50'} mt-7 pt-6 relative z-10`}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                {/* Challenge */}
                <motion.div
                  variants={detailItemVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="mb-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Target className={`w-4 h-4 ${isAI ? 'text-purple-400' : 'text-cyan-400'}`} />
                    <h4 className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
                      Challenge
                    </h4>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed pl-6">
                    {project.challenge}
                  </p>
                </motion.div>

                {/* Impact */}
                <motion.div
                  variants={detailItemVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className={`w-4 h-4 ${isAI ? 'text-orange-400' : 'text-emerald-400'}`} />
                    <h4 className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
                      Impact
                    </h4>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed pl-6">
                    {project.impact}
                  </p>
                </motion.div>
              </motion.div>

              {/* GitHub Link with Image */}
              <motion.div
                className={`mt-7 pt-4 border-t ${isAI ? 'border-purple-500/30' : 'border-slate-700/30'} relative z-10`}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`
                    inline-flex items-center gap-2
                    ${isAI ? 'text-purple-400 hover:text-white' : 'text-cyan-400 hover:text-white'}
                    transition-all duration-300
                    text-sm group/link
                  `}
                  whileHover={{ x: 5 }}
                >
                  <img
                    src="/tech/github.png"
                    alt="GitHub"
                    className="w-4 h-4 object-contain"
                  />
                  <span>View Repository</span>
                  <ExternalLink size={15} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                </motion.a>
              </motion.div>

              {/* Decorative Corner Accent */}
              <motion.div
                className={`absolute -bottom-16 -right-16 w-32 h-32 ${isAI ? 'bg-purple-500/5' : 'bg-cyan-500/5'} rounded-full blur-2xl`}
                animate={{
                  scale: hoveredProject === index ? 1.5 : 1,
                }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          )})}
        </motion.div>

        {/* Bottom Decorative Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{
            delay: 0.8,
            type: "spring",
            stiffness: 100,
            damping: 10,
          }}
          className="mt-16 text-center"
        >
          <motion.div
            className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-cyan-500/5 via-purple-500/5 to-emerald-500/5 rounded-full border border-cyan-500/20"
            whileHover={{
              scale: 1.05,
              borderColor: "rgba(6,182,212,0.4)",
              boxShadow: "0 0 30px rgba(6,182,212,0.1)",
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <Monitor className="w-4 h-4 text-cyan-400" />
            </motion.div>
            <span className="text-gray-400 text-sm flex items-center gap-2">
              <Code2 className="w-4 h-4 text-emerald-400" />
              Building innovative solutions with code
              <Brain className="w-4 h-4 text-purple-400" />
            </span>
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                rotate: [0, -180, -360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
                delay: 1.5,
              }}
            >
              <Cpu className="w-4 h-4 text-emerald-400" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;