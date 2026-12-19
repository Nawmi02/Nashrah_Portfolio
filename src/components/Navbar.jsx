import { useState, useEffect } from "react";
import { Menu, X, Download, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

 const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certificates", href: "#certificates" },
  { label: "Coding Profile", href: "#coding-profile" },
  { label: "Contact", href: "#contact" },
];

  // Handle scroll effects and active section detection
  useEffect(() => {
    const handleScroll = () => {
      // Update navbar background
      setScrolled(window.scrollY > 20);

      // Update active section
      const sections = navItems.map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleNavClick = (href) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Animation variants
  const mobileMenuVariants = {
    hidden: { 
      opacity: 0,
      height: 0,
      transition: { duration: 0.3, ease: "easeInOut" }
    },
    visible: { 
      opacity: 1,
      height: "auto",
      transition: { duration: 0.3, ease: "easeInOut" }
    }
  };

  const mobileItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.05, duration: 0.3 }
    })
  };

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 w-full z-50 
          transition-all duration-300 ease-in-out
          ${scrolled 
            ? "bg-slate-950/95 backdrop-blur-xl border-b border-cyan-500/20 shadow-lg shadow-cyan-500/5" 
            : "bg-slate-950/70 backdrop-blur-lg border-b border-cyan-500/10"
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo with hover effect */}
            <motion.a
              href="#home"
              className="relative group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <h1 className="text-2xl font-bold tracking-tight">
                <span className="text-cyan-400 group-hover:text-cyan-300 transition-colors">
                  Nashrah
                </span>
                <span className="text-emerald-400 group-hover:text-emerald-300 transition-colors">
                    {" "}Zakir
                </span>
              </h1>
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-emerald-400 group-hover:w-full transition-all duration-300" />
            </motion.a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`
                    relative px-4 py-2 text-sm font-medium rounded-lg
                    transition-all duration-300
                    ${activeSection === item.href.substring(1)
                      ? "text-cyan-400"
                      : "text-gray-300 hover:text-cyan-400"
                    }
                  `}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                  {activeSection === item.href.substring(1) && (
                    <motion.div
                      className="absolute bottom-0 left-1/2 w-1/2 h-0.5 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full"
                      layoutId="activeSection"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </motion.a>
              ))}
            </div>

            {/* Right side: Resume button + Mobile toggle */}
            <div className="flex items-center gap-3">
              {/* Resume Button */}
              <motion.a
                href="/resume.pdf"
                download
                className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full 
                  bg-gradient-to-r from-cyan-500 to-emerald-500
                  text-slate-950 text-sm font-semibold
                  hover:shadow-lg hover:shadow-cyan-500/25
                  transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-4 h-4" />
                Resume
              </motion.a>

              {/* Mobile Menu Toggle */}
              <motion.button
                className="md:hidden p-2 rounded-lg text-cyan-400 hover:bg-cyan-400/10 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="md:hidden"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={mobileMenuVariants}
            >
              <div className="px-4 py-6 bg-slate-950/95 backdrop-blur-xl border-t border-cyan-500/10">
                <div className="space-y-1">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      custom={index}
                      variants={mobileItemVariants}
                      initial="hidden"
                      animate="visible"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className={`
                        flex items-center justify-between px-4 py-3 rounded-lg
                        text-base font-medium transition-all duration-300
                        ${activeSection === item.href.substring(1)
                          ? "text-cyan-400 bg-cyan-400/10"
                          : "text-gray-300 hover:text-cyan-400 hover:bg-cyan-400/5"
                        }
                      `}
                    >
                      {item.label}
                      {activeSection === item.href.substring(1) && (
                        <ChevronDown className="w-4 h-4 text-cyan-400" />
                      )}
                    </motion.a>
                  ))}
                  
                  {/* Mobile Resume Button */}
                  <motion.a
                    href="/resume.pdf"
                    download
                    className="flex items-center justify-center gap-2 mt-4 px-5 py-3 rounded-full 
                      bg-gradient-to-r from-cyan-500 to-emerald-500
                      text-slate-950 text-sm font-semibold
                      hover:shadow-lg hover:shadow-cyan-500/25
                      transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </motion.a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;