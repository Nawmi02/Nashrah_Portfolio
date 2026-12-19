import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  Award, 
  ExternalLink, 
  Sparkles,
  Star,
  Trophy,
  Medal,
  Shield,
  Code2,
  Brain,
  Zap,
  Eye,
  ZoomIn,
  FileText,
  CheckCircle,
  Crown,
  Flame,
  Gem,
  Briefcase
} from "lucide-react";

const certificates = [
  {
    title: "Certificate of Experience - Backend Web Development Intern",
    issuer: "Eutropia IT",
    image: "/certificates/eutropia.png",
    category: "Internship",
    icon: Briefcase,
    gradient: "from-sky-500 to-indigo-500"
  },
  {
    title: "Vice Chancellor's List Award",
    issuer: "University of Asia Pacific",
    image: "/certificates/vc.jpg",
    category: "Academic Excellence",
    icon: Crown,
    gradient: "from-yellow-500 to-orange-500"
  },
  {
    title: "Dean's List Award",
    issuer: "School of Engineering, University of Asia Pacific",
    image: "/certificates/dean.jpg",
    category: "Academic Excellence",
    icon: Medal,
    gradient: "from-blue-500 to-cyan-400"
  },
  {
    title: "Programming Contest - Tech Fest 2.0",
    issuer: "IEEE UAP Student Branch",
    image: "/certificates/prog.jpg",
    category: "Programming",
    icon: Code2,
    gradient: "from-purple-500 to-pink-500"
  },
  {
    title: "Inter University Ideathon 3.0",
    issuer: "Career Development Club, CSE UAP",
    image: "/certificates/idea.jpg",
    category: "Innovation",
    icon: Brain,
    gradient: "from-emerald-500 to-teal-400"
  },
  {
    title: "Inter University Math Olympiad 5.0",
    issuer: "Math Club, CSE UAP",
    image: "/certificates/math.jpg",
    category: "Problem Solving",
    icon: Trophy,
    gradient: "from-red-500 to-rose-500"
  },
  {
    title: "Cyber Security Bootcamp 2023",
    issuer: "Cyber Security Club, University of Asia Pacific",
    image: "/certificates/cyber.jpg",
    category: "Cyber Security",
    icon: Shield,
    gradient: "from-green-500 to-emerald-500"
  }
];

const Certificates = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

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

  const imageVariants = {
    hover: {
      scale: 1.08,
      transition: {
        duration: 0.5,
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

  const openLightbox = (image, title) => {
    setSelectedImage({ image, title });
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = "unset";
  };

  const lightboxVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 50,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      transition: {
        duration: 0.3,
      }
    }
  };

  const floatingIcons = [
    { icon: Star, color: "text-yellow-400", position: "top-10 right-10", size: 60 },
    { icon: Crown, color: "text-purple-400", position: "bottom-20 left-10", size: 50 },
    { icon: Flame, color: "text-orange-400", position: "top-1/3 left-5", size: 45 },
    { icon: Gem, color: "text-emerald-400", position: "bottom-1/3 right-5", size: 40 },
    { icon: FileText, color: "text-cyan-400", position: "top-1/4 right-1/4", size: 55 },
  ];

  return (
    <section
      ref={sectionRef}
      id="certificates"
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
            <Award className="w-8 h-8 text-cyan-400" />
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold">
            <motion.span
              className="text-cyan-400 relative inline-block"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Certificates
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full"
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
            <span>Academic recognitions, competitions and professional certifications</span>
            <Sparkles className="w-5 h-5 text-emerald-400" />
          </motion.p>
        </motion.div>

        {/* Certificate Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {certificates.map((certificate, index) => {
            const Icon = certificate.icon;
            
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
                  overflow-hidden
                  backdrop-blur-xl
                  transition-all
                  duration-500
                "
              >
                {/* Glow Effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${certificate.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />

                {/* Certificate Image - Larger & Clearer */}
                <div className="relative h-64 overflow-hidden bg-slate-800 cursor-pointer group/image">
                  <motion.img
                    src={certificate.image}
                    alt={certificate.title}
                    className="w-full h-full object-cover"
                    variants={imageVariants}
                    whileHover="hover"
                    onClick={() => openLightbox(certificate.image, certificate.title)}
                  />

                  {/* Image Overlay with Zoom Icon */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                    whileHover={{ opacity: 1 }}
                  >
                    <motion.div
                      className="p-3 bg-cyan-500/20 rounded-full backdrop-blur-xl border border-cyan-400/30"
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ZoomIn className="w-6 h-6 text-cyan-400" />
                    </motion.div>
                    <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-white/60">
                      Click to zoom
                    </span>
                  </motion.div>

                  {/* Category Badge on Image */}
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="
                      absolute top-4 left-4
                      px-3 py-1.5 text-xs rounded-lg
                      bg-slate-950/80
                      text-cyan-400
                      border border-cyan-400/30
                      backdrop-blur-sm
                      flex items-center gap-1.5
                      font-medium
                    "
                  >
                    <Icon className="w-3 h-3" />
                    {certificate.category}
                  </motion.span>
                </div>

                {/* Content */}
                <div className="relative z-10 p-6">
                  {/* Title */}
                  <motion.h3
                    className="text-xl font-bold text-white leading-snug"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {certificate.title}
                  </motion.h3>

                  {/* Issuer */}
                  <motion.p
                    className="text-gray-400 text-sm mt-2"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <span className="text-cyan-400">•</span> {certificate.issuer}
                  </motion.p>

                  {/* View Certificate Button */}
                  <motion.button
                    className="
                      mt-5
                      flex items-center gap-2
                      text-sm font-medium
                      text-cyan-400 hover:text-white
                      transition-all duration-300
                      group/btn
                    "
                    whileHover={{ x: 5 }}
                    onClick={() => openLightbox(certificate.image, certificate.title)}
                  >
                    <span>View Certificate</span>
                    <ExternalLink size={16} className="opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                  </motion.button>
                </div>

                {/* Decorative Corner Accent */}
                <motion.div
                  className={`absolute -bottom-16 -right-16 w-32 h-32 ${certificate.gradient} opacity-5 rounded-full blur-2xl`}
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
              <Award className="w-4 h-4 text-cyan-400" />
            </motion.div>
            <span className="text-gray-400 text-sm flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              Verified Certificates & Recognitions
              <Sparkles className="w-4 h-4 text-purple-400" />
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
              <FileText className="w-4 h-4 text-orange-400" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-xl p-4"
            onClick={closeLightbox}
          >
            <motion.div
              variants={lightboxVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <motion.button
                className="absolute -top-14 right-0 p-2 text-gray-400 hover:text-white transition-colors z-20"
                onClick={closeLightbox}
                whileHover={{ rotate: 90 }}
                transition={{ duration: 0.3 }}
              >
                <X className="w-8 h-8" />
              </motion.button>

              {/* Image Container */}
              <div className="relative bg-slate-900/90 rounded-2xl overflow-hidden border border-cyan-500/20">
                <motion.div
                  className="w-full flex items-center justify-center p-4"
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={selectedImage.image}
                    alt={selectedImage.title}
                    className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
                  />
                </motion.div>
                
                {/* Image Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-950/95 to-transparent">
                  <h3 className="text-2xl font-bold text-white">{selectedImage.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">Click anywhere outside the image to close</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

// Import AnimatePresence and X
import { AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default Certificates;