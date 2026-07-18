import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  BookOpen, 
  Flame, 
  Star, 
  GitFork, 
  Users,
  Sparkles,
  Code2,
  Brain,
  Zap,
  Trophy,
  Award,
  TrendingUp,
  CheckCircle,
  Clock,
  BarChart3,
  GitBranch,
  Terminal,
  Cpu
} from "lucide-react";

const learning = [
  {
    title: "React & Modern Frontend",
    progress: "70%",
    icon: Code2,
    color: "from-cyan-400 to-blue-500"
  },
  {
    title: "Full Stack Web Development",
    progress: "60%",
    icon: Globe,
    color: "from-emerald-400 to-teal-500"
  },
  {
    title: "Machine Learning & Deep Learning",
    progress: "45%",
    icon: Brain,
    color: "from-purple-400 to-pink-500"
  },
  {
    title: "Data Structures & Algorithms",
    progress: "70%",
    icon: GitBranch,
    color: "from-yellow-400 to-orange-500"
  },
  {
    title: "System Design",
    progress: "65%",
    icon: Cpu,
    color: "from-red-400 to-rose-500"
  }
];

const languages = [
  {
    name: "Python",
    value: "75%",
    color: "from-blue-400 to-cyan-400"
  },
  {
    name: "JavaScript",
    value: "30%",
    color: "from-yellow-400 to-orange-400"
  },
  {
    name: "HTML",
    value: "10%",
    color: "from-red-400 to-rose-400"
  },
  {
    name: "CSS",
    value: "20%",
    color: "from-purple-400 to-pink-400"
  },
  {
    name: "Django",
    value: "30%",
    color: "from-emerald-400 to-teal-400"
  }
];

const CodingProfile = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [hoveredStat, setHoveredStat] = useState(null);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      }
    }
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.95,
      rotateX: -5,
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
      y: -8,
      scale: 1.01,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 150,
      }
    }
  };

  const progressVariants = {
    hidden: { width: 0 },
    visible: (progress) => ({
      width: progress,
      transition: {
        duration: 1.2,
        ease: "easeOut",
        delay: 0.3,
      }
    })
  };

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

  const pulseAnimation = {
    scale: [1, 1.2, 1],
    opacity: [0.3, 0.6, 0.3],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    }
  };

  const githubStats = [
    {
      icon: <Star className="w-6 h-6" />,
      number: "0",
      title: "Stars",
      gradient: "from-yellow-400 to-orange-400"
    },
    {
      icon: <Flame className="w-6 h-6" />,
      number: "56",
      title: "Contributions",
      gradient: "from-red-400 to-orange-400"
    },
    {
      icon: <GitFork className="w-6 h-6" />,
      number: "10",
      title: "Repositories",
      gradient: "from-purple-400 to-pink-400"
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="coding-profile"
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
        <motion.div
          className="absolute top-10 right-10 text-cyan-400/10 hidden xl:block"
          animate={floatAnimation}
        >
          <Code2 size={70} />
        </motion.div>
        
        <motion.div
          className="absolute bottom-20 left-10 text-emerald-400/10 hidden xl:block"
          animate={floatAnimation2}
        >
          <Terminal size={60} />
        </motion.div>

        <motion.div
          className="absolute top-1/3 left-5 text-purple-400/10 hidden xl:block"
          animate={pulseAnimation}
        >
          <Brain size={50} />
        </motion.div>

        <motion.div
          className="absolute bottom-1/3 right-5 text-orange-400/10 hidden xl:block"
          animate={floatAnimation}
        >
          <Trophy size={45} />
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
            <Terminal className="w-8 h-8 text-cyan-400" />
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold">
            <motion.span
              className="text-cyan-400 relative inline-block"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Coding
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
              Profile
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto flex items-center justify-center gap-2"
          >
            <Code2 className="w-5 h-5 text-cyan-400" />
            <span>My coding journey, GitHub activity and continuous learning progress</span>
            <Sparkles className="w-5 h-5 text-emerald-400" />
          </motion.p>
        </motion.div>

        {/* GitHub Analytics */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="
            bg-gradient-to-br
            from-slate-900/80
            to-slate-800/50
            border
            border-cyan-500/20
            rounded-2xl
            p-8
            backdrop-blur-xl
            hover:border-cyan-400/30
            transition-all
            duration-500
            relative
            overflow-hidden
          "
        >
          {/* Glow Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-emerald-500/0 to-purple-500/0"
            whileHover={{
              background: "linear-gradient(to bottom right, rgba(6,182,212,0.05), rgba(16,185,129,0.05), rgba(168,85,247,0.05))",
            }}
            transition={{ duration: 0.5 }}
          />

          <div className="relative z-10">
            {/* GitHub Header */}
            <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-14 h-14 rounded-full bg-slate-800 border border-cyan-500/30 flex items-center justify-center p-2"
                >
                  <img
                    src="/tech/github.png"
                    alt="GitHub"
                    className="w-full h-full object-contain"
                  />
                </motion.div>

                <div>
                  <motion.h3
                    className="text-2xl font-bold text-white"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    Nashrah Zakir's GitHub Analytics
                  </motion.h3>
                  <p className="text-cyan-400 text-sm flex items-center gap-2">
                    <GitBranch className="w-4 h-4" />
                    @Nawmi02
                  </p>
                </div>
              </div>

              <motion.a
                href="https://github.com/Nawmi02"
                target="_blank"
                className="
                  text-cyan-400 hover:text-white
                  transition-all duration-300
                  flex items-center gap-2
                  group/link
                "
                whileHover={{ x: 5 }}
              >
                <span>View GitHub</span>
                <TrendingUp className="w-4 h-4 opacity-0 group-hover/link:opacity-100 transition-opacity" />
              </motion.a>
            </div>

            {/* GitHub Stats - 3 Cards (Removed Followers) */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              {githubStats.map((item, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover="hover"
                  onHoverStart={() => setHoveredStat(index)}
                  onHoverEnd={() => setHoveredStat(null)}
                  className="
                    relative
                    bg-slate-950
                    border border-slate-800
                    rounded-xl
                    p-5
                    hover:border-cyan-400/50
                    transition-all
                    duration-300
                    overflow-hidden
                    group/stat
                  "
                >
                  {/* Glow Effect */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover/stat:opacity-10 transition-opacity duration-500`}
                  />

                  <div className="relative z-10">
                    <div className={`text-${item.gradient.split(' ')[0].replace('from-', '')}`}>
                      {item.icon}
                    </div>
                    <motion.h3
                      className="text-3xl font-bold text-white mt-3"
                      whileHover={{ scale: 1.05, x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {item.number}
                    </motion.h3>
                    <p className="text-gray-400 text-sm">{item.title}</p>
                  </div>

                  {/* Decorative Corner */}
                  <motion.div
                    className={`absolute -bottom-8 -right-8 w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-full blur-xl opacity-0 group-hover/stat:opacity-20 transition-opacity duration-500`}
                  />
                </motion.div>
              ))}
            </div>

            {/* Contribution Graph */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-cyan-400" />
                  56 contributions in the last year
                </h3>
                <motion.span
                  animate={{
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="text-emerald-400/50 text-xs flex items-center gap-1"
                >
                  <CheckCircle className="w-3 h-3" />
                  Active
                </motion.span>
              </div>

              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="/tech/github-contribution.png"
                  alt="GitHub Contribution"
                  className="w-full rounded-lg"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          {/* Currently Learning */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="
              bg-gradient-to-br
              from-slate-900/80
              to-slate-800/50
              border
              border-cyan-500/20
              rounded-2xl
              p-8
              backdrop-blur-xl
              hover:border-cyan-400/30
              transition-all
              duration-500
              relative
              overflow-hidden
            "
          >
            {/* Glow Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-emerald-500/0 to-purple-500/0"
              whileHover={{
                background: "linear-gradient(to bottom right, rgba(6,182,212,0.05), rgba(16,185,129,0.05), rgba(168,85,247,0.05))",
              }}
              transition={{ duration: 0.5 }}
            />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                  <BookOpen className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Currently Learning</h3>
              </div>

              {learning.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="mb-5 last:mb-0"
                >
                  <div className="flex justify-between mb-2 text-sm">
                    <span className="text-gray-300 flex items-center gap-2">
                      <item.icon className="w-4 h-4 text-cyan-400" />
                      {item.title}
                    </span>
                    <span className="text-cyan-400 font-medium">{item.progress}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                      custom={item.progress}
                      variants={progressVariants}
                      initial="hidden"
                      animate={isInView ? "visible" : "hidden"}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Competitive Programming */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="
              bg-gradient-to-br
              from-slate-900/80
              to-slate-800/50
              border
              border-cyan-500/20
              rounded-2xl
              p-8
              backdrop-blur-xl
              hover:border-cyan-400/30
              transition-all
              duration-500
              relative
              overflow-hidden
            "
          >
            {/* Glow Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-cyan-500/0 to-emerald-500/0"
              whileHover={{
                background: "linear-gradient(to bottom right, rgba(168,85,247,0.05), rgba(6,182,212,0.05), rgba(16,185,129,0.05))",
              }}
              transition={{ duration: 0.5 }}
            />

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-12 h-12 rounded-full bg-slate-800 border border-cyan-500/30 flex items-center justify-center p-2"
                >
                  <img
                    src="/tech/codeforces.png"
                    alt="Codeforces"
                    className="w-full h-full object-contain"
                  />
                </motion.div>
                <h3 className="text-xl font-bold text-white">Competitive Programming</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-gray-400 text-sm">Codeforces Problems Solved</p>
                  <motion.h2
                    className="text-4xl font-bold text-emerald-400"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                  >
                    56+
                  </motion.h2>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Current Rating</p>
                  <motion.h2
                    className="text-4xl font-bold text-cyan-400"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  >
                    350
                  </motion.h2>
                </div>

                <div>
                  <p className="text-gray-400 text-sm mb-3">Focus Areas</p>
                  <div className="flex flex-wrap gap-2">
                    {["Data Structures", "Algorithms", "Problem Solving"].map((skill) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.6 + Math.random() * 0.2 }}
                        whileHover={{
                          scale: 1.05,
                          borderColor: "rgba(6,182,212,0.5)",
                        }}
                        className="
                          px-3 py-1.5 rounded-full text-xs
                          bg-cyan-400/10 text-cyan-300
                          border border-cyan-400/20
                          transition-all duration-300
                          cursor-default
                        "
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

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
              <Code2 className="w-4 h-4 text-cyan-400" />
            </motion.div>
            <span className="text-gray-400 text-sm flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              Code. Learn. Build. Repeat.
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
              <Zap className="w-4 h-4 text-orange-400" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Add missing imports
import { Globe } from "lucide-react";

export default CodingProfile;