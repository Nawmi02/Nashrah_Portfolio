import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  GraduationCap, 
  Award, 
  Sparkles,
  Calendar,
  MapPin,
  Star,
  Trophy,
  BookOpen,
  Users,
  Clock,
  CheckCircle,
  Zap
} from "lucide-react";

// Import institution logos (you'll need to add these images)
import uapLogo from "../assets/logo/uap.png";
import dhakaCityLogo from "../assets/logo/dcc.png";
import ywcaLogo from "../assets/logo/ywca.png";

const education = [
  {
    degree: "B.Sc. in Computer Science and Engineering",
    institution: "University of Asia Pacific",
    logo: uapLogo,
    duration: "Jan 2023 - Dec 2026",
    details: "Final CGPA: 3.93 / 4.00",
    extra: "Graduated: 2026 (8 semesters completed)",
    awards: "6 VC Awards & 2 Dean's Awards",
    location: "Dhaka, Bangladesh",
    achievements: ["VC Award (6 times)", "Dean's Award (2 times)", "Academic Excellence"],
    status: "Completed"
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Dhaka City College",
    logo: dhakaCityLogo,
    duration: "Jun 2019 - Dec 2021",
    details: "GPA: 5.00",
    extra: "",
    awards: "",
    location: "Dhaka, Bangladesh",
    achievements: ["Perfect GPA 5.00", "Science Group"],
    status: "Completed"
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "YWCA Higher Secondary Girls' School & College",
    logo: ywcaLogo,
    duration: "Jan 2017 - Jun 2019",
    details: "GPA: 5.00",
    extra: "",
    awards: "",
    location: "Dhaka, Bangladesh",
    achievements: ["Perfect GPA 5.00", "Science Group"],
    status: "Completed"
  }
];

const Education = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [hoveredCard, setHoveredCard] = useState(null);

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

  const logoVariants = {
    hover: {
      scale: 1.1,
      rotate: 5,
      transition: {
        type: "spring",
        stiffness: 300,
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

  return (
    <section
      ref={sectionRef}
      id="education"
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
          <BookOpen size={70} />
        </motion.div>
        
        <motion.div
          className="absolute bottom-20 left-10 text-emerald-400/10 hidden xl:block"
          animate={floatAnimation2}
        >
          <GraduationCap size={60} />
        </motion.div>

        <motion.div
          className="absolute top-1/3 left-5 text-purple-400/10 hidden xl:block"
          animate={pulseAnimation}
        >
          <Trophy size={50} />
        </motion.div>

        <motion.div
          className="absolute bottom-1/3 right-5 text-orange-400/10 hidden xl:block"
          animate={floatAnimation}
        >
          <Users size={45} />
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
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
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
            <GraduationCap className="w-8 h-8 text-cyan-400" />
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold">
            <motion.span
              className="text-cyan-400 relative inline-block"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Education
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
              Background
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto flex items-center justify-center gap-2"
          >
            <BookOpen className="w-5 h-5 text-cyan-400" />
            <span>Academic journey and achievements throughout my education</span>
            <Trophy className="w-5 h-5 text-emerald-400" />
          </motion.p>
        </motion.div>

        {/* Education Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-8"
        >
          {education.map((item, index) => (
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
                p-8
                backdrop-blur-xl
                transition-all
                duration-500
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
                {/* Institution Logo & Info */}
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  {/* Logo */}
                  <motion.div
                    variants={logoVariants}
                    whileHover="hover"
                    className="flex-shrink-0"
                  >
                    <div className="
                      w-20 h-20 rounded-xl
                      bg-slate-800/80
                      border border-slate-700
                      flex items-center justify-center
                      p-2
                      group-hover:border-cyan-400/30
                      transition-all duration-300
                    ">
                      <img
                        src={item.logo}
                        alt={item.institution}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    {/* Title and Duration */}
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        <motion.h3
                          className="text-2xl font-bold text-white"
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {item.degree}
                        </motion.h3>
                        <p className="text-cyan-400 mt-2 font-medium">
                          {item.institution}
                        </p>
                        <div className="flex items-center gap-2 mt-1.5 text-gray-500 text-sm">
                          <MapPin className="w-4 h-4" />
                          <span>{item.location}</span>
                        </div>
                      </div>

                      {/* Duration */}
                      <div className="flex-shrink-0 mt-2 md:mt-0">
                        <span className="flex items-center gap-2.5 text-sm text-gray-300 whitespace-nowrap bg-slate-800/60 px-5 py-2.5 rounded-xl border border-slate-700/60 shadow-sm">
                          <Calendar className="w-4 h-4 text-cyan-400" />
                          {item.duration}
                        </span>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="mt-5 space-y-2">
                      <p className="text-gray-300 flex items-center gap-2.5">
                        <Star className="w-4 h-4 text-yellow-400" />
                        {item.details}
                      </p>
                      {item.extra && (
                        <p className="text-gray-400 flex items-center gap-2.5">
                          <Clock className="w-4 h-4 text-cyan-400" />
                          {item.extra}
                        </p>
                      )}
                    </div>

                    {/* Achievements */}
                    {item.achievements && item.achievements.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="mt-4 flex flex-wrap gap-2"
                      >
                        {item.achievements.map((achievement, i) => (
                          <span
                            key={i}
                            className="
                              px-3.5 py-1.5 text-xs rounded-full
                              bg-emerald-400/10
                              text-emerald-300
                              border border-emerald-400/20
                              flex items-center gap-1.5
                              font-medium
                            "
                          >
                            <CheckCircle className="w-3 h-3" />
                            {achievement}
                          </span>
                        ))}
                      </motion.div>
                    )}

                    {/* Awards */}
                    {item.awards && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="
                          mt-4 p-4
                          bg-gradient-to-r from-yellow-500/10 to-orange-500/10
                          border border-yellow-500/20
                          rounded-xl
                          flex items-center gap-3
                        "
                      >
                        <div className="p-2 bg-yellow-500/20 rounded-lg">
                          <Award className="w-5 h-5 text-yellow-400" />
                        </div>
                        <div>
                          <p className="text-yellow-400 text-sm font-medium">
                            Academic Achievements
                          </p>
                          <p className="text-gray-300 text-sm">
                            {item.awards}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Status Badge - Bottom Right Corner */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="mt-6 flex justify-end"
                >
                  <span className={`
                    px-5 py-2 text-xs font-medium rounded-full
                    ${item.status === 'Ongoing' 
                      ? 'bg-emerald-400/15 text-emerald-300 border border-emerald-400/30' 
                      : 'bg-gray-400/10 text-gray-400 border border-gray-400/20'}
                    flex items-center gap-2
                    shadow-lg shadow-black/10
                  `}>
                    {item.status === 'Ongoing' ? (
                      <>
                        <Zap className="w-3.5 h-3.5" />
                        Ongoing
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-3.5 h-3.5" />
                        Completed
                      </>
                    )}
                  </span>
                </motion.div>
              </div>

              {/* Decorative Corner Accent */}
              <motion.div
                className="absolute -bottom-16 -right-16 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl"
                animate={{
                  scale: hoveredCard === index ? 1.5 : 1,
                }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          ))}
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
              <GraduationCap className="w-4 h-4 text-cyan-400" />
            </motion.div>
            <span className="text-gray-400 text-sm flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-400" />
              Continuous Learning & Academic Excellence
              <Trophy className="w-4 h-4 text-yellow-400" />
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
              <Sparkles className="w-4 h-4 text-purple-400" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;