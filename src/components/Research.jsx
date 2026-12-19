import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  FlaskConical, 
  Microscope, 
  Brain, 
  Cpu, 
  Sparkles,
  Database,
  GitBranch,
  Layers,
  Orbit,
  Radar,
  Activity,
  Network,
  Zap,
  BookOpen,
  Users,
  MapPin,
  CalendarDays,
  ExternalLink
} from "lucide-react";

const publications = [
  {
    title: "A Comparative Analysis of Skeleton-Based Word Level Bangla Sign Language Recognition Using Hybrid ST-GCN-Transformer on the BdSLW60 Dataset",
    authors: ["Nashrah Zakir", "Md. Mizanur Rahman", "Lamia Akter Jesmin", "Prof. Dr. Nasima Begum"],
    me: "Nashrah Zakir",
    venue: "2026 29th International Conference on Computer and Information Technology (ICCIT)",
    venueShort: "ICCIT 2026",
    date: "18–20 December 2026",
    location: "Cox's Bazar, Bangladesh",
    status: "Accepted",
    link: null, // add the IEEE Xplore / DOI link once published
  },
];

const researchProjects = [
  {
    title: "A Real-Time Two-Way Communication System for Bangla Sign Language Using Deep Learning Based Gesture Recognition and Speech/Text-to-Sign Conversion",
    category: "Deep Learning | Computer Vision | Mobile App",
    description: "Undergraduate thesis (completed) that developed a real-time two-way Bangla Sign Language communication system: video-based sign recognition with I3D and Video Swin Transformer (Swin-T) models, sign-to-text/speech conversion, and speech/text-to-sign representation, delivered through a Flutter mobile app.",
    technologies: ["I3D", "Video Swin-T", "Flutter", "PyTorch", "OpenCV", "Python"],
    status: "Completed Thesis",
    icon: Brain,
    gradient: "from-purple-500 to-pink-500",
    bgGradient: "from-purple-500/10 to-pink-500/10",
  },
  {
    title: "Skeleton-Based Word-Level Bangla Sign Language Recognition: ST-GCN vs Hybrid ST-GCN-Transformer",
    category: "Deep Learning | Skeleton-Based Recognition",
    description: "Compared a standalone ST-GCN with a hybrid ST-GCN-Transformer on the BdSLW60 dataset (60 word classes) using MediaPipe Holistic skeleton keypoints, under five-fold signer-independent cross-validation with three seeds. ST-GCN reached 63.14% ± 4.44% accuracy vs 51.67% ± 7.77% for the hybrid model, with 3.4× fewer parameters. Accepted at ICCIT 2026.",
    technologies: ["ST-GCN", "Transformer", "MediaPipe", "PyTorch", "OpenCV", "Python"],
    status: "Completed Research",
    icon: Network,
    gradient: "from-blue-500 to-cyan-400",
    bgGradient: "from-blue-500/10 to-cyan-400/10",
  },
  {
    title: "Autonomous Firefighter Robot",
    category: "Robotics | Embedded System",
    description: "An Arduino-based Autonomous Fire Fighting Robot designed to detect fire, scan the surrounding area, move using DC motors, aim the nozzle with a servo motor, and activate a 3–12V DC water pump through a relay module to extinguish small flames automatically.",
    technologies: ["Arduino", "Sensors", "Embedded C", "IoT"],
    status: "Completed Project",
    icon: Cpu,
    gradient: "from-red-500 to-orange-500",
    bgGradient: "from-red-500/10 to-orange-500/10",
  }
];

const Research = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [hoveredResearch, setHoveredResearch] = useState(null);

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

  // Floating shapes for background
  const floatAnimation = {
    y: [0, -20, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }
  };

  const floatAnimation2 = {
    y: [0, 20, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 1,
    }
  };

  const rotateAnimation = {
    rotate: [0, 360],
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: "linear",
    }
  };

  const pulseAnimation = {
    scale: [1, 1.2, 1],
    opacity: [0.3, 0.6, 0.3],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    }
  };

  return (
    <section
      ref={sectionRef}
      id="research"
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
        {/* Floating Research Icons */}
        <motion.div
          className="absolute top-10 right-10 text-cyan-400/10 hidden xl:block"
          animate={floatAnimation}
        >
          <Microscope size={70} />
        </motion.div>
        
        <motion.div
          className="absolute bottom-20 left-10 text-purple-400/10 hidden xl:block"
          animate={floatAnimation2}
        >
          <Brain size={60} />
        </motion.div>

        <motion.div
          className="absolute top-1/3 left-5 text-emerald-400/10 hidden xl:block"
          animate={rotateAnimation}
        >
          <Orbit size={50} />
        </motion.div>

        <motion.div
          className="absolute bottom-1/3 right-5 text-orange-400/10 hidden xl:block"
          animate={floatAnimation}
        >
          <Radar size={45} />
        </motion.div>

        <motion.div
          className="absolute top-1/4 right-1/4 text-pink-400/10 hidden xl:block"
          animate={floatAnimation2}
        >
          <Network size={55} />
        </motion.div>

        <motion.div
          className="absolute bottom-1/4 left-1/4 text-blue-400/10 hidden xl:block"
          animate={rotateAnimation}
        >
          <GitBranch size={50} />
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
          animate={pulseAnimation}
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
            <FlaskConical className="w-8 h-8 text-cyan-400" />
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold">
            <motion.span
              className="text-cyan-400 relative inline-block"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Research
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
              Work
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto flex items-center justify-center gap-2"
          >
            <Brain className="w-5 h-5 text-purple-400" />
            <span>My research interests and academic investigations in AI, deep learning and intelligent systems</span>
            <Cpu className="w-5 h-5 text-emerald-400" />
          </motion.p>
        </motion.div>

        {/* Publications */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
              <BookOpen className="w-5 h-5 text-emerald-400" />
            </span>
            Publications
          </h3>

          <div className="space-y-6">
            {publications.map((pub) => (
              <motion.div
                key={pub.title}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-slate-900/80 to-slate-800/50 p-6 md:p-8 backdrop-blur-xl hover:border-emerald-400/40 transition-colors"
              >
                <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan-400 to-emerald-400" />

                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
                    {pub.status}
                  </span>
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/20">
                    {pub.venueShort}
                  </span>
                </div>

                <h4 className="text-lg md:text-xl font-bold text-white leading-snug">
                  {pub.title}
                </h4>

                <p className="mt-4 text-sm text-gray-400 flex items-start gap-2">
                  <Users className="w-4 h-4 mt-0.5 text-purple-400 shrink-0" />
                  <span>
                    {pub.authors.map((a, i) => (
                      <span key={a}>
                        <span className={a === pub.me ? "text-white font-semibold" : ""}>{a}</span>
                        {i < pub.authors.length - 1 && ", "}
                      </span>
                    ))}
                  </span>
                </p>

                <p className="mt-2 text-sm text-gray-400 flex items-start gap-2">
                  <BookOpen className="w-4 h-4 mt-0.5 text-cyan-400 shrink-0" />
                  <span className="italic">{pub.venue}</span>
                </p>

                <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500">
                  <span className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-emerald-400" />
                    {pub.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-orange-400" />
                    {pub.location}
                  </span>
                </div>

                {pub.link && (
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300"
                  >
                    View Paper <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Research Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {researchProjects.map((research, index) => {
            const Icon = research.icon;
            
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover="hover"
                onHoverStart={() => setHoveredResearch(index)}
                onHoverEnd={() => setHoveredResearch(null)}
                className={`
                  relative
                  group
                  bg-gradient-to-br
                  from-slate-900/80
                  to-slate-800/50
                  border
                  border-slate-700/50
                  rounded-2xl
                  p-6
                  backdrop-blur-xl
                  transition-all
                  duration-500
                  overflow-hidden
                `}
              >
                {/* Glow Effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${research.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Top Icon with Animation */}
                <motion.div
                  className={`
                    w-14 h-14 rounded-xl
                    bg-gradient-to-br ${research.gradient}
                    flex items-center justify-center
                    text-white shadow-lg
                    relative
                    mb-5
                  `}
                  whileHover={{
                    scale: 1.1,
                    rotate: 5,
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Icon size={28} />
                  <motion.div
                    className={`absolute -inset-1 rounded-xl bg-${research.gradient.split(' ')[1]}/20 blur-md`}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>

                {/* Status Badge */}
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="
                    inline-block px-3 py-1 text-xs rounded-full
                    bg-emerald-400/10 text-emerald-300
                    border border-emerald-400/20
                    mb-4
                  "
                >
                  <Activity className="w-3 h-3 inline-block mr-1" />
                  {research.status}
                </motion.span>

                {/* Title */}
                <motion.h3
                  className="text-xl font-bold text-white leading-snug"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {research.title}
                </motion.h3>

                {/* Category */}
                <motion.p
                  className="text-cyan-400 text-sm mt-3"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <Layers className="w-3 h-3 inline-block mr-1" />
                  {research.category}
                </motion.p>

                {/* Description */}
                <motion.p
                  className="text-gray-400 text-sm mt-4 leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  {research.description}
                </motion.p>

                {/* Technologies */}
                <motion.div
                  className="flex flex-wrap gap-2 mt-5"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {research.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      custom={techIndex}
                      variants={techBadgeVariants}
                      whileHover="hover"
                      className="
                        px-3 py-1.5 text-xs rounded-lg
                        bg-slate-800/80
                        border border-slate-700
                        text-gray-300
                        hover:border-cyan-400/50
                        hover:text-cyan-400
                        transition-all
                        duration-300
                        cursor-default
                        flex items-center gap-1
                      "
                    >
                      <Zap className="w-3 h-3 text-cyan-400/50" />
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>

                {/* Research Status Indicator */}
                <motion.div
                  className="mt-5 pt-4 border-t border-slate-700/30 flex items-center justify-between text-xs text-gray-500"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <span className="flex items-center gap-1">
                    <GitBranch className="w-3 h-3 text-cyan-400" />
                    Research Project
                  </span>
                  <motion.span
                    animate={{
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="text-emerald-400/50 flex items-center gap-1"
                  >
                    <Activity className="w-3 h-3" />
                    {research.status.startsWith("Completed") ? "Completed" : "Active"}
                  </motion.span>
                </motion.div>

                {/* Decorative Corner Accent */}
                <motion.div
                  className={`absolute -bottom-16 -right-16 w-32 h-32 ${research.bgGradient} rounded-full blur-2xl`}
                  animate={{
                    scale: hoveredResearch === index ? 1.5 : 1,
                  }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            );
          })}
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
              <Microscope className="w-4 h-4 text-cyan-400" />
            </motion.div>
            <span className="text-gray-400 text-sm flex items-center gap-2">
              <Brain className="w-4 h-4 text-purple-400" />
              Advancing AI & Deep Learning Research
              <Database className="w-4 h-4 text-emerald-400" />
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
              <Cpu className="w-4 h-4 text-orange-400" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Research;