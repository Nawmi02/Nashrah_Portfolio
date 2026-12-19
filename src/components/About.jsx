import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  GraduationCap, 
  Brain, 
  Code2, 
  Award, 
  User, 
  Sparkles,
  Heart,
  Cpu,
  Layers,
  Terminal,
  Mail,
  MapPin,
  Calendar,
  Trophy,
  Rocket,
  Coffee,
  Monitor,
  Database,
  Cloud,
  Shield,
  Zap,
  Target
} from "lucide-react";

const About = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [hoveredStat, setHoveredStat] = useState(null);

  const stats = [
    {
      icon: <GraduationCap size={28} />,
      value: "3.93",
      label: "CGPA",
      description: "Final, out of 4.00",
      gradient: "from-blue-500 to-cyan-400",
      bgGradient: "from-blue-500/10 to-cyan-400/10",
      emoji: "🎓"
    },
    {
      icon: <Code2 size={28} />,
      value: "3+",
      label: "Projects",
      description: "Completed & Ongoing",
      gradient: "from-purple-500 to-pink-400",
      bgGradient: "from-purple-500/10 to-pink-400/10",
      emoji: "💻"
    },
    {
      icon: <Brain size={28} />,
      value: "Software Developement & AI/ML",
      label: "Focus Area",
      description: "Artificial Intelligence",
      gradient: "from-emerald-500 to-teal-400",
      bgGradient: "from-emerald-500/10 to-teal-400/10",
      emoji: "🧠"
    },
    {
      icon: <Award size={28} />,
      value: "8",
      label: "Awards",
      description: "Academic Achievements",
      gradient: "from-orange-500 to-yellow-400",
      bgGradient: "from-orange-500/10 to-yellow-400/10",
      emoji: "🏆"
    }
  ];

  const codingStats = [
    { icon: <Terminal size={16} />, label: "Languages", value: "5+" },
    { icon: <Database size={16} />, label: "Databases", value: "2" },
    { icon: <Cloud size={16} />, label: "Cloud Tools", value: "2" },
    { icon: <Monitor size={16} />, label: "Frameworks", value: "4+" },
  ];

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

  const itemVariants = {
    hidden: { 
      opacity: 0,
      y: 50,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 80,
        duration: 0.6,
      }
    }
  };

  const statCardVariants = {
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
        delay: i * 0.1,
        duration: 0.5,
      }
    }),
    hover: {
      scale: 1.05,
      y: -8,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 150,
      }
    }
  };

  const iconVariants = {
    hover: {
      rotate: 360,
      scale: 1.2,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
      }
    }
  };

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="about" 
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
      {/* Animated Code Rain Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {['{', '}', '()', '=>', 'const', 'let', 'if', 'else', 'return', 'function', 'class', 'import', 'export', 'try', 'catch'].map((char, i) => (
          <motion.div
            key={i}
            className="absolute text-cyan-500/5 font-mono text-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 120],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 5 + Math.random() * 8,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
          >
            {char}
          </motion.div>
        ))}
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-20 -left-40 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-20 -right-40 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, 20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header with Enhanced Animation */}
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
              damping: 15
            }}
            className="inline-block mb-4 p-3 bg-cyan-500/10 rounded-full border border-cyan-500/20"
          >
            <Terminal className="w-8 h-8 text-cyan-400" />
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold">
            <motion.span 
              className="text-white relative inline-block"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              About
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.6, duration: 0.8 }}
              />
            </motion.span>
            {" "}
            <motion.span 
              className="text-cyan-400 inline-block"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Me
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto flex items-center justify-center gap-2"
          >
            <Code2 className="w-5 h-5 text-cyan-400" />
            <span>Passionate Software Engineer & AI Enthusiast</span>
            <Brain className="w-5 h-5 text-emerald-400" />
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="
            grid
            lg:grid-cols-2
            gap-10
            items-start
          "
        >
          {/* Description Card */}
          <motion.div
            variants={itemVariants}
            className="
              bg-gradient-to-br
              from-slate-900/80
              to-slate-800/50
              border
              border-cyan-500/10
              rounded-2xl
              p-8
              backdrop-blur-xl
              hover:border-cyan-500/30
              transition-all
              duration-500
              relative
              overflow-hidden
              group
            "
          >
            {/* Animated Gradient Overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-emerald-500/0 to-purple-500/0 rounded-2xl"
              whileHover={{
                background: "linear-gradient(to bottom right, rgba(6,182,212,0.05), rgba(16,185,129,0.05), rgba(168,85,247,0.05))",
              }}
              transition={{ duration: 0.5 }}
            />

            {/* Code Decorative Elements */}
            <div className="absolute top-4 right-4 opacity-5 font-mono text-xs text-cyan-400">
              <motion.div
                animate={{
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {'<developer />'}
              </motion.div>
            </div>

            <div className="relative z-10">
              <motion.div
                className="flex items-center gap-3 mb-6"
                initial={{ x: -20, opacity: 0 }}
                animate={isInView ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: 0.3 }}
              >
                <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                  <User className="w-5 h-5 text-cyan-400" />
                </div>
                <span className="text-sm text-cyan-400 font-mono">About Me</span>
              </motion.div>

              <p className="text-gray-300 leading-relaxed text-lg">
                I am a Computer Science and Engineering graduate from
                <span className="text-cyan-400 font-semibold"> University of Asia Pacific</span> 
                {" "}with a strong interest in Software Development, Artificial Intelligence, Machine
                Learning, and Deep Learning.
              </p>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="mt-6 p-4 bg-cyan-500/5 rounded-xl border border-cyan-500/10 hover:border-cyan-500/30 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Rocket className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold text-sm">Passion</span>
                </div>
                <p className="text-gray-300 leading-relaxed text-sm">
                  Building full-stack web applications with HTML, Tailwind CSS, and Django, while expanding my frontend skills through React and exploring intelligent solutions in Machine Learning and Deep Learning.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 }}
                className="mt-4 p-4 bg-purple-500/5 rounded-xl border border-purple-500/10 hover:border-purple-500/30 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-cyan-400" />
                  <span className="text-cyan-400 font-semibold text-sm">Current Focus</span>
                </div>
                <p className="text-gray-300 leading-relaxed text-sm">
                  Seeking Master's opportunities in Computer Science and Engineering, and open to university lecturer roles, software or ML engineering positions, and internships.
                </p>
              </motion.div>

              {/* Coding Stats Mini Section */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 }}
                className="mt-6 grid grid-cols-4 gap-2"
              >
                {codingStats.map((stat, i) => (
                  <motion.div
                    key={i}
                    className="p-2 bg-slate-800/50 rounded-lg border border-slate-700/50 text-center"
                    whileHover={{
                      scale: 1.05,
                      borderColor: "rgba(6,182,212,0.3)",
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-cyan-400 flex justify-center mb-1">
                      {stat.icon}
                    </div>
                    <div className="text-white font-bold text-sm">{stat.value}</div>
                    <div className="text-gray-500 text-xs">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                className="mt-6 flex items-center gap-3 text-sm text-gray-500"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.7 }}
              >
                <Heart className="w-4 h-4 text-red-400" />
                <span>Passionate about technology and innovation</span>
                <motion.span
                  animate={floatingAnimation}
                  className="ml-auto"
                >
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </motion.span>
              </motion.div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={statCardVariants}
                whileHover="hover"
                onHoverStart={() => setHoveredStat(index)}
                onHoverEnd={() => setHoveredStat(null)}
                className="
                  relative
                  group/stat
                  p-6
                  rounded-2xl
                  bg-gradient-to-br
                  from-slate-900/80
                  to-slate-800/50
                  border
                  border-slate-700/50
                  hover:border-cyan-400
                  transition-all
                  duration-300
                  cursor-pointer
                  overflow-hidden
                "
              >
                {/* Animated Background Gradient */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-0 group-hover/stat:opacity-100 transition-opacity duration-500`}
                />

                {/* Glowing Border Effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-transparent"
                  whileHover={{
                    borderColor: `rgba(6,182,212,0.2)`,
                  }}
                  transition={{ duration: 0.3 }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div 
                    className={`text-cyan-400 mb-4 p-3 rounded-xl bg-gradient-to-br ${stat.gradient} bg-opacity-10 inline-block`}
                    whileHover="hover"
                    variants={iconVariants}
                  >
                    {stat.icon}
                  </motion.div>

                  {/* Value */}
                  <motion.h3 
                    className="text-3xl font-bold text-white mb-1"
                    whileHover={{ scale: 1.05, x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {stat.value}
                  </motion.h3>

                  {/* Label */}
                  <p className="text-cyan-400 font-medium text-sm">
                    {stat.label}
                  </p>

                  {/* Description */}
                  <p className="text-gray-500 text-xs mt-1">
                    {stat.description}
                  </p>
                </div>

                {/* Decorative Emoji */}
                <motion.div
                  className="absolute bottom-2 right-2 text-2xl opacity-10"
                  animate={{
                    scale: hoveredStat === index ? [1, 1.2, 1] : 1,
                    rotate: hoveredStat === index ? [0, 10, -10, 0] : 0,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {stat.emoji}
                </motion.div>
              </motion.div>
            ))}

            {/* Bottom Decorative Card */}
            <motion.div
              variants={statCardVariants}
              custom={4}
              className="col-span-2 p-4 rounded-xl bg-gradient-to-r from-cyan-500/5 via-purple-500/5 to-emerald-500/5 border border-cyan-500/10 text-center group"
              whileHover={{
                borderColor: "rgba(6,182,212,0.3)",
                boxShadow: "0 0 30px rgba(6,182,212,0.05)",
              }}
            >
              <motion.div 
                className="flex items-center justify-center gap-3 text-gray-400 text-sm"
                animate={{
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="group-hover:text-cyan-400 transition-colors">
                  Currently exploring the intersection of AI and Web Development
                </span>
                <Cpu className="w-4 h-4 text-emerald-400" />
              </motion.div>

              {/* Progress Bar Animation */}
              <motion.div
                className="mt-2 h-0.5 bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400 rounded-full"
                initial={{ width: 0 }}
                animate={isInView ? { width: "100%" } : {}}
                transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Decorative Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ 
            delay: 0.8,
            type: "spring",
            stiffness: 100,
            damping: 10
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
                ease: "linear"
              }}
            >
              <Coffee className="w-4 h-4 text-cyan-400" />
            </motion.div>
            <span className="text-gray-400 text-sm flex items-center gap-2">
              <Code2 className="w-4 h-4 text-emerald-400" />
              Code. Create. Innovate.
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
                delay: 1.5
              }}
            >
              <Rocket className="w-4 h-4 text-emerald-400" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;