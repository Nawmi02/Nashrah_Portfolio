import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  Terminal, 
  Code2, 
  Sparkles,
  ArrowRight,
  Cpu,
  Brain,
  Zap,
  Monitor
} from "lucide-react";

import githubIcon from "../assets/icons/github.png";
import linkedinIcon from "../assets/icons/linkedin.png";
import cvIcon from "../assets/icons/cv.png";

const Hero = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [hoveredBtn, setHoveredBtn] = useState(null);

  // Floating animation for background elements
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
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    }
  };

  // Typing animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.1,
        type: "spring",
        damping: 12,
        stiffness: 100,
      }
    }),
    hover: {
      scale: 1.08,
      y: -3,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 200,
      }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 80,
        duration: 0.8,
      }
    },
    hover: {
      scale: 1.02,
      rotate: 5,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 150,
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="
        min-h-screen
        flex
        items-center
        justify-center
        px-6
        pt-20
        overflow-hidden
        relative
        bg-gradient-to-b
        from-slate-950
        via-slate-900/95
        to-slate-950
      "
    >
      {/* Animated Code Rain Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
        {['</>', '{}', '()', '=>', 'const', 'let', 'if', 'else', 'return', 'function', 'class', 'import', 'export', 'try', 'catch'].map((char, i) => (
          <motion.div
            key={i}
            className="absolute text-cyan-400 font-mono text-xs"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 120],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 6 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
          >
            {char}
          </motion.div>
        ))}
      </div>

      {/* Lower Right - Monitor Animation Only */}
      <motion.div
        className="absolute bottom-20 right-20 text-cyan-400/15 hidden xl:block"
        animate={floatAnimation2}
      >
        <Monitor size={70} />
      </motion.div>

      {/* Pulsing Circles Background */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`circle-bg-${i}`}
          className="absolute rounded-full border border-cyan-500/5"
          style={{
            width: 150 + i * 100,
            height: 150 + i * 100,
            left: `${10 + i * 20}%`,
            top: `${20 + i * 10}%`,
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

      {/* Animated Background Glows */}
      <motion.div
        className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
        animate={floatAnimation}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"
        animate={floatAnimation2}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-128 h-128 bg-purple-500/5 rounded-full blur-3xl"
        animate={pulseAnimation}
      />

      <div className="max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Status Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-cyan-500/10 rounded-full border border-cyan-500/20"
          >
            <motion.div
              className="w-2 h-2 rounded-full bg-emerald-400"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <span className="text-cyan-400 text-sm font-mono">Available for opportunities</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold leading-tight"
          >
            Nashrah
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
              Zakir
            </span>
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="mt-5 flex items-center gap-3"
          >
            <Terminal className="w-6 h-6 text-emerald-400" />
            <h2 className="text-2xl md:text-3xl text-gray-300">
              Software Engineer
              <span className="text-emerald-400"> | AI/ML Enthusiast</span>
            </h2>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-6 text-gray-400 max-w-xl leading-relaxed"
          >
            Computer Science and Engineering graduate passionate about
            building web applications using React, Django, and modern technologies.
          </motion.p>

          {/* Buttons with Images */}
          <motion.div
            variants={containerVariants}
            className="flex flex-wrap gap-4 mt-8"
          >
            {/* GitHub - Using Image */}
            <motion.a
              href="https://github.com/Nawmi02"
              target="_blank"
              custom={0}
              variants={buttonVariants}
              whileHover="hover"
              onHoverStart={() => setHoveredBtn('github')}
              onHoverEnd={() => setHoveredBtn(null)}
              className="
                flex items-center gap-2
                px-6 py-3 rounded-full
                bg-cyan-400 text-black font-semibold
                hover:shadow-lg hover:shadow-cyan-400/30
                transition-all duration-300
                relative overflow-hidden
                group
              "
            >
              <motion.div
                animate={{
                  rotate: hoveredBtn === 'github' ? 360 : 0,
                }}
                transition={{ duration: 0.6 }}
              >
                <img src={githubIcon} alt="GitHub" className="w-5 h-5" />
              </motion.div>
              <span>GitHub</span>
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
            </motion.a>

            {/* LinkedIn - Using Image */}
            <motion.a
              href="https://www.linkedin.com/in/nashrah-zakir-nawmi-ab3137263?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              custom={1}
              variants={buttonVariants}
              whileHover="hover"
              onHoverStart={() => setHoveredBtn('linkedin')}
              onHoverEnd={() => setHoveredBtn(null)}
              className="
                flex items-center gap-2
                px-6 py-3 rounded-full
                border border-emerald-400
                text-emerald-400 font-semibold
                hover:bg-emerald-400 hover:text-black
                transition-all duration-300
                relative overflow-hidden
                group
              "
            >
              <motion.div
                animate={{
                  rotate: hoveredBtn === 'linkedin' ? 360 : 0,
                }}
                transition={{ duration: 0.6 }}
              >
                <img src={linkedinIcon} alt="LinkedIn" className="w-5 h-5" />
              </motion.div>
              <span>LinkedIn</span>
              <motion.div
                className="absolute inset-0 bg-emerald-400/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
            </motion.a>

            {/* CV - Using Image */}
            <motion.a
              href="/resume.pdf"
              download
              custom={2}
              variants={buttonVariants}
              whileHover="hover"
              onHoverStart={() => setHoveredBtn('cv')}
              onHoverEnd={() => setHoveredBtn(null)}
              className="
                flex items-center gap-2
                px-6 py-3 rounded-full
                bg-gradient-to-r from-cyan-500 to-emerald-500
                text-black font-semibold
                hover:shadow-lg hover:shadow-cyan-500/25
                transition-all duration-300
                relative overflow-hidden
                group
              "
            >
              <motion.div
                animate={{
                  rotate: hoveredBtn === 'cv' ? 360 : 0,
                }}
                transition={{ duration: 0.6 }}
              >
                <img src={cvIcon} alt="CV" className="w-5 h-5" />
              </motion.div>
              <span>Download Resume</span>
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="flex gap-8 mt-8 pt-6 border-t border-slate-700/30"
          >
            <div>
              <div className="text-2xl font-bold text-white">3+</div>
              <div className="text-xs text-gray-500">Projects</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">3+</div>
              <div className="text-xs text-gray-500">Years of Learning</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">5+</div>
              <div className="text-xs text-gray-500">Technologies</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          whileHover="hover"
          className="flex justify-center relative"
        >
          {/* Outer Glow Ring */}
          <motion.div
            className="absolute -inset-4 rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-400 blur-2xl opacity-20"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.3, 0.2],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Profile Image Container */}
          <div className="relative w-72 h-72 rounded-full p-1 bg-gradient-to-r from-cyan-400 to-emerald-400">
            <motion.img
              src="/nawmi.png"
              alt="Nashrah Zakir"
              className="w-full h-full rounded-full object-cover border-4 border-slate-950"
              whileHover={{
                scale: 1.02,
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="flex flex-col items-center gap-1 opacity-30">
          <span className="text-xs text-gray-500">Scroll</span>
          <ArrowRight className="w-4 h-4 text-gray-500 rotate-90" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;