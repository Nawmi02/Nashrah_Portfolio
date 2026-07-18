import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";

import githubIcon from "../assets/icons/github.png";
import linkedinIcon from "../assets/icons/linkedin.png";
import facebookIcon from "../assets/icons/facebook.png";

const Footer = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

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
      y: 30,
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

  const socialVariants = {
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
      y: -5,
      scale: 1.1,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 200,
      }
    }
  };

  const floatAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    }
  };

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Research", href: "#research" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" }
  ];

  const socialLinks = [
    {
      icon: githubIcon,
      alt: "GitHub",
      href: "https://github.com/Nawmi02",
      gradient: "from-gray-600 to-gray-400",
      bgHover: "hover:bg-gray-600"
    },
    {
      icon: linkedinIcon,
      alt: "LinkedIn",
      href: "https://www.linkedin.com/in/nashrah-zakir-nawmi-ab3137263?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      gradient: "from-blue-600 to-cyan-400",
      bgHover: "hover:bg-blue-600"
    },
    {
      icon: facebookIcon,
      alt: "Facebook",
      href: "https://www.facebook.com/share/1FRY1HV3sQ/",
      gradient: "from-blue-700 to-blue-500",
      bgHover: "hover:bg-blue-700"
    }
  ];

  return (
    <footer
      ref={sectionRef}
      className="
        bg-gradient-to-b
        from-slate-950
        to-slate-900/95
        border-t
        border-cyan-500/20
        px-6
        py-12
        relative
        overflow-hidden
      "
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-10 right-10 text-cyan-400/5 hidden xl:block"
          animate={floatAnimation}
        >
          <Mail size={60} />
        </motion.div>
        
        <motion.div
          className="absolute bottom-10 left-10 text-emerald-400/5 hidden xl:block"
          animate={{
            y: [0, 10, 0],
            transition: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }
          }}
        >
          <MapPin size={50} />
        </motion.div>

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
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8 items-start"
        >
          {/* Logo Section */}
          <motion.div variants={itemVariants} className="space-y-4">
            <motion.h2
              className="text-3xl font-bold"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className="text-cyan-400">Nashrah</span>{" "}
              <span className="text-emerald-400">Zakir</span>
            </motion.h2>

            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Software Engineer | AI/ML Enthusiast
              building intelligent applications with modern
              web technologies.
            </p>

            {/* Contact Info */}
            <div className="space-y-2 pt-2">
              <a
                href="mailto:nawmizakir@gmail.com"
                className="flex items-center gap-3 text-gray-500 hover:text-cyan-400 transition-colors text-sm group"
              >
                <Mail className="w-4 h-4 text-cyan-400/50 group-hover:text-cyan-400" />
                <span>nawmizakir@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 text-gray-500 text-sm">
                <MapPin className="w-4 h-4 text-emerald-400/50" />
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white font-semibold mb-4 text-lg">
              Quick Links
            </h3>
            <div className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="
                    text-gray-400 hover:text-cyan-400
                    transition-all duration-300 text-sm
                    flex items-center gap-2
                    group/link
                  "
                  whileHover={{ x: 5 }}
                >
                  <span className="w-1 h-1 bg-cyan-400/0 group-hover/link:bg-cyan-400 rounded-full transition-all" />
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Social Connect */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white font-semibold mb-4 text-lg">
              Connect With Me
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Let's connect and collaborate
            </p>
            <div className="flex gap-4 flex-wrap">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.alt}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  custom={index}
                  variants={socialVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  className={`
                    w-12 h-12 rounded-full
                    bg-slate-900/80
                    border border-slate-700/50
                    flex items-center justify-center
                    hover:border-cyan-400/50
                    transition-all duration-300
                    group/social
                    relative
                    overflow-hidden
                  `}
                >
                  {/* Hover Glow */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${social.gradient} opacity-0 group-hover/social:opacity-20 transition-opacity duration-500`}
                  />
                  
                  <motion.img
                    src={social.icon}
                    alt={social.alt}
                    className="w-6 h-6 object-contain relative z-10"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.a>
              ))}
            </div>

            {/* Availability Status */}
            <motion.div
              className="mt-5 p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/20 flex items-center gap-3"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              <motion.div
                className="w-2.5 h-2.5 rounded-full bg-emerald-400"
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
              <span className="text-emerald-400 text-xs font-medium">Open for opportunities</span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="
            border-t border-slate-800/50
            mt-10 pt-6
            flex flex-col md:flex-row
            justify-between items-center
            gap-4
          "
        >
          <div className="flex items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Nashrah Zakir. All rights reserved.
            </p>
            <span className="text-gray-700 text-xs">|</span>
            <p className="text-gray-600 text-xs">
              Made with ❤️ using React & Tailwind
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Scroll to Top Button */}
            <motion.button
              onClick={scrollTop}
              className="
                w-11 h-11 rounded-full
                bg-gradient-to-r from-cyan-400 to-emerald-400
                text-slate-950
                flex items-center justify-center
                shadow-lg shadow-cyan-400/20
                hover:shadow-cyan-400/40
                transition-all duration-300
                group/btn
                relative
                overflow-hidden
              "
              whileHover={{
                scale: 1.1,
                y: -3,
              }}
              whileTap={{
                scale: 0.95,
              }}
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                y: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              }}
            >
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
              <ArrowUp size={20} className="relative z-10" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;