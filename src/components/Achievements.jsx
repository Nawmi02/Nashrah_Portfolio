import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  Trophy, 
  Award, 
  Medal, 
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
  Crown,
  Flame,
  Gem,
  BadgeCheck
} from "lucide-react";

const achievements = [

  {
    title: "Top 20 Team - Impact Dhaka 2026",

    description:
      "Selected as a Top 20 Team among 65+ teams in Impact Dhaka 2026, Bangladesh's first AI innovation program organized by Cognisor AI (Japan). Team: TriMind AI.",

    icon: Trophy,

    tag: "AI Innovation",

    gradient: "from-yellow-500 to-orange-500",

    bgGradient: "from-yellow-500/10 to-orange-500/10",

    glowColor: "yellow-400"
  },


  {
    title: "ICPC Preliminary Contest (2023 & 2024)",

    description:
      "Participated in the ICPC Preliminary Contest and gained experience in competitive programming, algorithmic thinking and problem solving.",

    icon: Medal,

    tag: "Programming",

    gradient: "from-purple-500 to-pink-500",

    bgGradient: "from-purple-500/10 to-pink-500/10",

    glowColor: "purple-400"
  },


  {
    title: "Programming & Problem Solving",

    description:
      "Participated in programming competitions and coding challenges to strengthen analytical thinking, algorithm design and computational problem-solving skills.",

    icon: Medal,

    tag: "Competitive Programming",

    gradient: "from-emerald-500 to-teal-400",

    bgGradient: "from-emerald-500/10 to-teal-400/10",

    glowColor: "emerald-400"
  }

];

const Achievements = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [hoveredCard, setHoveredCard] = useState(null);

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
      scale: 0.9,
      rotateX: -8,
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

  const rotateAnimation = {
    rotate: [0, 360],
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: "linear",
    }
  };

  const floatingIcons = [
    { icon: Star, color: "text-yellow-400", position: "top-10 right-10", size: 60 },
    { icon: Crown, color: "text-purple-400", position: "bottom-20 left-10", size: 50 },
    { icon: Flame, color: "text-orange-400", position: "top-1/3 left-5", size: 45 },
    { icon: Gem, color: "text-emerald-400", position: "bottom-1/3 right-5", size: 40 },
    { icon: BadgeCheck, color: "text-cyan-400", position: "top-1/4 right-1/4", size: 55 },
  ];

  return (
    <section
      ref={sectionRef}
      id="achievements"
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
        {/* Floating Icons */}
        {floatingIcons.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={i}
              className={`absolute ${item.position} ${item.color} opacity-10 hidden xl:block`}
              animate={i % 2 === 0 ? floatAnimation : floatAnimation2}
            >
              <Icon size={item.size} />
            </motion.div>
          );
        })}

        {/* Pulsing Circles Background */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`circle-${i}`}
            className="absolute rounded-full border border-yellow-500/5"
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
          className="absolute top-20 -right-40 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl"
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
              i % 4 === 0 ? 'w-1 h-1 bg-yellow-400/20' :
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
            className="inline-block mb-4 p-3 bg-yellow-500/10 rounded-full border border-yellow-500/20"
          >
            <Trophy className="w-8 h-8 text-yellow-400" />
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold">
            <motion.span
              className="text-yellow-400 relative inline-block"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Achievements
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: 0.6, duration: 0.8 }}
              />
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto flex items-center justify-center gap-2"
          >
            <Star className="w-5 h-5 text-yellow-400" />
            <span>Recognitions, competitions and milestones throughout my academic journey</span>
            <Sparkles className="w-5 h-5 text-emerald-400" />
          </motion.p>
        </motion.div>

        {/* Achievement Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {achievements.map((item, index) => {
            const Icon = item.icon;
            
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover="hover"
                onHoverStart={() => setHoveredCard(index)}
                onHoverEnd={() => setHoveredCard(null)}
                className="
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
                "
              >
                {/* Glow Effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  {/* Icon & Tag */}
                  <div className="flex justify-between items-start">
                    <motion.div
                      className={`
                        w-14 h-14 rounded-xl
                        bg-gradient-to-br ${item.gradient}
                        flex items-center justify-center
                        text-white shadow-lg
                        relative
                      `}
                      whileHover="hover"
                      variants={iconVariants}
                    >
                      <Icon size={28} />
                      <motion.div
                        className={`absolute -inset-1 rounded-xl bg-${item.glowColor}/20 blur-md`}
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

                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="
                        text-xs px-4 py-1.5 rounded-full
                        bg-emerald-400/10
                        text-emerald-300
                        border border-emerald-400/20
                        font-medium
                        flex items-center gap-1.5
                      "
                    >
                      <Zap className="w-3 h-3" />
                      {item.tag}
                    </motion.span>
                  </div>

                  {/* Title */}
                  <motion.h3
                    className="text-xl font-bold text-white mt-5 leading-snug"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {item.title}
                  </motion.h3>

                  {/* Description */}
                  <motion.p
                    className="text-gray-400 text-sm leading-relaxed mt-4"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    {item.description}
                  </motion.p>
                </div>

                {/* Decorative Corner Accent */}
                <motion.div
                  className={`absolute -bottom-16 -right-16 w-32 h-32 ${item.bgGradient} rounded-full blur-2xl`}
                  animate={{
                    scale: hoveredCard === index ? 1.5 : 1,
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
            className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-yellow-500/5 via-purple-500/5 to-emerald-500/5 rounded-full border border-yellow-500/20"
            whileHover={{
              scale: 1.05,
              borderColor: "rgba(234,179,8,0.4)",
              boxShadow: "0 0 30px rgba(234,179,8,0.1)",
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
              <Trophy className="w-4 h-4 text-yellow-400" />
            </motion.div>
            <span className="text-gray-400 text-sm flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-400" />
              Celebrating Achievements & Milestones
              <Sparkles className="w-4 h-4 text-emerald-400" />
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
              <Crown className="w-4 h-4 text-purple-400" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;