import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Code2,
  Globe,
  Database,
  Brain,
  Wrench,
  Sparkles,
  CircuitBoard,
  Network,
  Cpu,
  Zap,
  Bot,
  Cctv,
  Radar,
  Activity
} from "lucide-react";

const skills = [
  {
    title: "Programming Languages",
    icon: Code2,
    color: "from-cyan-500 to-blue-500",
    glowColor: "cyan-400",
    bgPattern: "circuit",
    items: [
      { name: "Python", img: "/tech/python.png" },
      { name: "Java", img: "/tech/java.png" },
      { name: "C++", img: "/tech/cpp.png" },
      { name: "JavaScript", img: "/tech/javascript.png" },
    ]
  },
  {
    title: "Frontend Development",
    icon: Globe,
    color: "from-purple-500 to-pink-500",
    glowColor: "purple-400",
    bgPattern: "network",
    items: [
      { name: "HTML", img: "/tech/html.png" },
      { name: "CSS", img: "/tech/css.png" },
      { name: "React.js", img: "/tech/react.png" },
      { name: "Tailwind CSS", img: "/tech/tailwind.png" },
    ]
  },
  {
    title: "Backend Development",
    icon: Code2,
    color: "from-emerald-500 to-teal-500",
    glowColor: "emerald-400",
    bgPattern: "server",
    items: [
      { name: "Django", img: "/tech/django.png" },
      { name: "Python", img: "/tech/python.png" },
    ]
  },
  {
    title: "Database",
    icon: Database,
    color: "from-blue-500 to-indigo-500",
    glowColor: "blue-400",
    bgPattern: "database",
    items: [
      { name: "MySQL", img: "/tech/mysql.png" },
    ]
  },
  {
    title: "AI & Machine Learning",
    icon: Brain,
    color: "from-orange-500 to-red-500",
    glowColor: "orange-400",
    bgPattern: "brain",
    items: [
      { name: "Machine Learning", img: "/tech/ml.png" },
      { name: "Deep Learning", img: "/tech/dl.png" },
    ]
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    color: "from-green-500 to-cyan-500",
    glowColor: "green-400",
    bgPattern: "tools",
    items: [
      { name: "Git", img: "/tech/git.png" },
      { name: "GitHub", img: "/tech/github.png" },
      { name: "Postman", img: "/tech/postman.png" },
      { name: "VS Code", img: "/tech/vs.png" },
      { name: "Figma", img: "/tech/figma.png" },
    ]
  }
];

const Skills = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  // Circuit line animation variants
  const circuitVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 0.6,
      transition: {
        duration: 2,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "loop",
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const skillItemVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      rotate: -10,
    },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
        delay: i * 0.05,
        duration: 0.4,
      }
    }),
    hover: {
      scale: 1.12,
      rotate: 5,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 200,
      }
    }
  };

  const iconPulse = {
    animate: {
      scale: [1, 1.1, 1],
      opacity: [0.7, 1, 0.7],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }
    }
  };

  // AI/Brain specific animations
  const brainWaveVariants = {
    animate: {
      scale: [1, 1.05, 1],
      opacity: [0.3, 0.6, 0.3],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      }
    }
  };

  const neuronPulse = {
    animate: {
      scale: [1, 1.3, 1],
      opacity: [0.2, 0.5, 0.2],
      transition: {
        duration: 0.8,
        repeat: Infinity,
        ease: "easeInOut",
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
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
      {/* Animated Circuit Background */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute inset-0 w-full h-full opacity-10">
          <motion.path
            d="M0,200 Q100,150 200,200 T400,200 T600,200 T800,200 T1000,200"
            stroke="#22d3ee"
            strokeWidth="2"
            fill="none"
            variants={circuitVariants}
            initial="hidden"
            animate="visible"
          />
          <motion.path
            d="M0,400 Q150,350 300,400 T600,400 T900,400 T1200,400"
            stroke="#34d399"
            strokeWidth="2"
            fill="none"
            variants={circuitVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.5 }}
          />
          <motion.path
            d="M200,0 Q250,100 200,200 T200,400 T200,600 T200,800"
            stroke="#a78bfa"
            strokeWidth="2"
            fill="none"
            variants={circuitVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1 }}
          />
          <motion.path
            d="M800,0 Q750,100 800,200 T800,400 T800,600 T800,800"
            stroke="#f472b6"
            strokeWidth="2"
            fill="none"
            variants={circuitVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.5 }}
          />
          {/* AI/ML specific circuit paths */}
          <motion.path
            d="M400,600 Q450,500 400,400 Q350,300 400,200"
            stroke="#fb923c"
            strokeWidth="1.5"
            fill="none"
            variants={circuitVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 2 }}
          />
          <motion.path
            d="M600,600 Q550,500 600,400 Q650,300 600,200"
            stroke="#f87171"
            strokeWidth="1.5"
            fill="none"
            variants={circuitVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 2.5 }}
          />
        </svg>
      </div>

      {/* Floating Particles - AI/ML themed */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${
              i % 3 === 0 ? 'w-1 h-1 bg-cyan-400/30' :
              i % 3 === 1 ? 'w-1.5 h-1.5 bg-orange-400/20' :
              'w-0.5 h-0.5 bg-purple-400/30'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 25, 0],
              opacity: [0, 0.6, 0],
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

      {/* Glowing Orbs - AI/Brain themed */}
      <motion.div
        className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
      {/* AI/Brain specific glow */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl"
        animate={brainWaveVariants.animate}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-red-500/5 rounded-full blur-3xl"
        animate={brainWaveVariants.animate}
        transition={{ delay: 0.5 }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header with Circuit Theme */}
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
            <CircuitBoard className="w-8 h-8 text-cyan-400" />
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold">
            <motion.span
              className="text-cyan-400 relative inline-block"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Technical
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
              Skills
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto flex items-center justify-center gap-2"
          >
            <Brain className="w-5 h-5 text-orange-400 animate-pulse" />
            Technologies and tools I use to build modern applications and intelligent systems
            <Cpu className="w-5 h-5 text-emerald-400 animate-pulse" />
          </motion.p>
        </motion.div>

        {/* Skills Grid with Staggered Animation */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skills.map((category, index) => {
            const Icon = category.icon;
            const isAI = category.title === "AI & Machine Learning";
            
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                whileHover="hover"
                onHoverStart={() => setHoveredCategory(index)}
                onHoverEnd={() => setHoveredCategory(null)}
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
                  overflow-hidden
                  cursor-pointer
                  ${isAI ? 'border-orange-500/30' : ''}
                `}
              >
                {/* Animated Glow Effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* AI/Brain specific neural network dots */}
                {isAI && (
                  <>
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-orange-400/20 rounded-full"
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
                    {/* Neural connection lines for AI card */}
                    <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
                      {[...Array(5)].map((_, i) => (
                        <motion.line
                          key={i}
                          x1={`${20 + Math.random() * 60}`}
                          y1={`${20 + Math.random() * 60}`}
                          x2={`${20 + Math.random() * 60}`}
                          y2={`${20 + Math.random() * 60}`}
                          stroke="#fb923c"
                          strokeWidth="0.5"
                          animate={{
                            opacity: [0.1, 0.5, 0.1],
                          }}
                          transition={{
                            duration: 2 + Math.random(),
                            repeat: Infinity,
                            delay: Math.random() * 2,
                            ease: "easeInOut",
                          }}
                        />
                      ))}
                    </svg>
                    {/* Brain wave icon */}
                    <motion.div
                      className="absolute bottom-2 right-2 opacity-5"
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <Brain size={40} className="text-orange-400" />
                    </motion.div>
                  </>
                )}

                {/* Circuit Lines Inside Card */}
                <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none">
                  <motion.path
                    d="M0,50 Q50,0 100,50 T200,50"
                    stroke="#22d3ee"
                    strokeWidth="1"
                    fill="none"
                    animate={{
                      pathLength: [0, 1],
                      opacity: [0, 0.3],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.2,
                    }}
                  />
                  <motion.path
                    d="M0,100 Q50,50 100,100 T200,100"
                    stroke="#34d399"
                    strokeWidth="1"
                    fill="none"
                    animate={{
                      pathLength: [0, 1],
                      opacity: [0, 0.3],
                    }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.2 + 0.5,
                    }}
                  />
                  {isAI && (
                    <>
                      <motion.path
                        d="M50,0 L50,200"
                        stroke="#fb923c"
                        strokeWidth="0.5"
                        fill="none"
                        animate={{
                          pathLength: [0, 1],
                          opacity: [0, 0.2],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 1,
                        }}
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="20"
                        stroke="#f87171"
                        strokeWidth="0.5"
                        fill="none"
                        animate={{
                          r: [20, 30, 20],
                          opacity: [0.1, 0.3, 0.1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    </>
                  )}
                </svg>

                {/* Header */}
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <motion.div
                      className={`
                        w-12 h-12 rounded-xl
                        bg-gradient-to-br ${category.color}
                        flex items-center justify-center
                        text-white shadow-lg
                        relative
                      `}
                      animate={hoveredCategory === index ? iconPulse.animate : {}}
                    >
                      <Icon size={25} />
                      <motion.div
                        className={`absolute -inset-1 rounded-xl bg-${category.glowColor}/20 blur-md`}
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
                      {isAI && (
                        <motion.div
                          className="absolute -inset-2 rounded-xl border-2 border-orange-400/0"
                          animate={{
                            borderColor: ["rgba(251,146,60,0)", "rgba(251,146,60,0.3)", "rgba(251,146,60,0)"],
                            scale: [1, 1.1, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />
                      )}
                    </motion.div>

                    <motion.h3
                      className="text-xl font-semibold text-white"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {category.title}
                    </motion.h3>

                    {/* Status Dot - Removed "Connected" text */}
                    <motion.div
                      className={`ml-auto w-2 h-2 rounded-full ${isAI ? 'bg-orange-400' : 'bg-cyan-400'}`}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </div>

                  {/* Skills Items */}
                  <motion.div
                    className="flex flex-wrap gap-3"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {category.items.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        custom={skillIndex}
                        variants={skillItemVariants}
                        whileHover="hover"
                        onHoverStart={() => setHoveredSkill(skill.name)}
                        onHoverEnd={() => setHoveredSkill(null)}
                        className={`
                          relative
                          flex items-center gap-2
                          px-3 py-2 rounded-xl
                          bg-slate-950/80
                          border border-slate-700
                          hover:border-cyan-400
                          transition-all duration-300
                          group/item
                          overflow-hidden
                          ${isAI && hoveredSkill === skill.name ? 'border-orange-400 shadow-lg shadow-orange-500/20' : ''}
                        `}
                      >
                        {/* Hover Glow */}
                        <motion.div
                          className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover/item:opacity-10 transition-opacity duration-300`}
                        />

                        {/* Icon Container with Connection Ring */}
                        <div className="relative">
                          <div className={`
                            w-9 h-9 rounded-full
                            bg-slate-900
                            border ${isAI ? 'border-orange-400/30' : 'border-cyan-400/30'}
                            flex items-center justify-center
                            relative
                          `}>
                            <img
                              src={skill.img}
                              alt={skill.name}
                              className="w-6 h-6 object-contain relative z-10"
                              onError={(e) => {
                                e.target.src = `https://ui-avatars.com/api/?name=${skill.name}&background=0D9488&color=fff&size=56`;
                              }}
                            />
                            <motion.div
                              className={`absolute inset-0 rounded-full border-2 ${isAI ? 'border-orange-400/0' : 'border-cyan-400/0'}`}
                              whileHover={{
                                borderColor: isAI ? "rgba(251,146,60,0.4)" : "rgba(6,182,212,0.4)",
                                scale: 1.2,
                              }}
                              transition={{ duration: 0.3 }}
                            />
                            {isAI && (
                              <motion.div
                                className="absolute -inset-1 rounded-full border border-orange-400/0"
                                animate={{
                                  borderColor: ["rgba(251,146,60,0)", "rgba(251,146,60,0.2)", "rgba(251,146,60,0)"],
                                  scale: [1, 1.3, 1],
                                }}
                                transition={{
                                  duration: 1.5,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                }}
                              />
                            )}
                          </div>
                        </div>

                        {/* Skill Name with Connection Effect */}
                        <motion.span
                          className={`text-sm text-gray-300 group-hover/item:text-white transition-colors duration-300 ${isAI && hoveredSkill === skill.name ? 'text-orange-300' : ''}`}
                          whileHover={{ x: 2 }}
                        >
                          {skill.name}
                        </motion.span>

                        {/* Connection Line Animation */}
                        <motion.div
                          className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${isAI ? 'from-orange-400 to-red-400' : 'from-cyan-400 to-emerald-400'}`}
                          initial={{ width: 0 }}
                          whileHover={{ width: "100%" }}
                          transition={{ duration: 0.3 }}
                        />

                        {/* AI/ML specific sparkle on hover */}
                        {isAI && hoveredSkill === skill.name && (
                          <motion.div
                            className="absolute -top-1 -right-1"
                            animate={{
                              scale: [0, 1, 0],
                              opacity: [0, 1, 0],
                            }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          >
                            <Sparkles className="w-3 h-3 text-orange-400" />
                          </motion.div>
                        )}
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Tech Counter with Zap - Removed "Connected" text */}
                  <motion.div
                    className="mt-4 pt-4 border-t border-slate-700/30 flex items-center justify-between text-xs text-gray-500"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <span className="flex items-center gap-1">
                      {isAI ? (
                        <Brain className="w-3 h-3 text-orange-400" />
                      ) : (
                        <Zap className="w-3 h-3 text-cyan-400" />
                      )}
                      {category.items.length} technologies
                    </span>
                    {isAI && (
                      <motion.span
                        animate={{
                          opacity: [0.3, 0.8, 0.3],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="text-orange-400/50 flex items-center gap-1"
                      >
                        <Activity className="w-3 h-3" />
                        Neural Network
                      </motion.span>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Circuit Decorative Element */}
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
            className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-cyan-500/5 via-orange-500/5 to-emerald-500/5 rounded-full border border-cyan-500/20"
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
              <CircuitBoard className="w-4 h-4 text-cyan-400" />
            </motion.div>
            <span className="text-gray-400 text-sm flex items-center gap-2">
              <Brain className="w-4 h-4 text-orange-400" />
              AI-Powered Tech Stack
              <Cpu className="w-4 h-4 text-emerald-400" />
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
              <Radar className="w-4 h-4 text-purple-400" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;