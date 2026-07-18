import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  Mail, 
  Send, 
  Sparkles,
  MapPin,
  Phone,
  Clock,
  MessageSquare,
  Users,
  Star,
  ArrowRight,
  CheckCircle,
  Zap
} from "lucide-react";
import emailjs from '@emailjs/browser';

import githubIcon from "../assets/icons/github.png";
import linkedinIcon from "../assets/icons/linkedin.png";
import facebookIcon from "../assets/icons/facebook.png";

const Contact = () => {
  const sectionRef = useRef(null);
  const formRef = useRef();
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // REPLACE WITH YOUR CREDENTIALS
  const SERVICE_ID = 'service_6p8c5lj';     // e.g., 'service_abc123'
  const TEMPLATE_ID = 'template_fo9eaum';   // e.g., 'template_abc123'
  const PUBLIC_KEY = 'b47bo1jQIGJKzBj7x';     // e.g., 'user_abc123'

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    // sendForm automatically takes form data from formRef
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then((result) => {
        console.log('Success:', result.text);
        setIsSubmitted(true);
        setIsLoading(false);
        setFormData({ from_name: '', from_email: '', subject: '', message: '' });
        setTimeout(() => setIsSubmitted(false), 5000);
      })
      .catch((error) => {
        console.log('Error Details:', error);
        console.log('Error Text:', error.text);
        console.log('Error Status:', error.status);
        
        setIsLoading(false);
        
        if (error.status === 412) {
          setErrorMessage('Gmail permission error. Please reconnect your Gmail service.');
        } else if (error.status === 400) {
          setErrorMessage('Template parameter mismatch. Check your form field names.');
        } else {
          setErrorMessage(`Failed to send: ${error.text || 'Please try again.'}`);
        }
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
      y: 40,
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

  const formVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 80,
        duration: 0.6,
      }
    }
  };

  const inputVariants = {
    focus: {
      scale: 1.02,
      borderColor: "rgba(6,182,212,0.5)",
      boxShadow: "0 0 20px rgba(6,182,212,0.1)",
      transition: { duration: 0.3 }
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

  const contactMethods = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      value: "nawmizakir@gmail.com",
      link: "mailto:nawmizakir@gmail.com",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: "Phone",
      value: "+880 1317247011",
      link: "tel:+8801234567890",
      gradient: "from-green-500 to-emerald-400"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: "Location",
      value: "Dhanmondi, Dhaka, Bangladesh",
      link: "https://maps.app.goo.gl/6kWikG5JP8rfohr77",
      gradient: "from-orange-500 to-yellow-400"
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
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
          <MessageSquare size={70} />
        </motion.div>
        
        <motion.div
          className="absolute bottom-20 left-10 text-emerald-400/10 hidden xl:block"
          animate={floatAnimation2}
        >
          <Users size={60} />
        </motion.div>

        <motion.div
          className="absolute top-1/3 left-5 text-purple-400/10 hidden xl:block"
          animate={pulseAnimation}
        >
          <Star size={50} />
        </motion.div>

        <motion.div
          className="absolute bottom-1/3 right-5 text-orange-400/10 hidden xl:block"
          animate={floatAnimation}
        >
          <Clock size={45} />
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
            <MessageSquare className="w-8 h-8 text-cyan-400" />
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold">
            <motion.span
              className="text-cyan-400 relative inline-block"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Contact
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
              Me
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <span>Let's connect and build something amazing together</span>
            <Sparkles className="w-5 h-5 text-emerald-400" />
          </motion.p>
        </motion.div>

        {/* Contact Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-10"
        >
          {/* Contact Information */}
          <motion.div
            variants={itemVariants}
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
              <motion.h3
                className="text-2xl font-bold text-white mb-6 flex items-center gap-3"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Sparkles className="w-6 h-6 text-cyan-400" />
                Get In Touch
              </motion.h3>

              <p className="text-gray-400 leading-relaxed mb-8">
                I am open to discussing software development,
                AI/ML projects, research collaborations and
                new opportunities.
              </p>

              {/* Contact Methods */}
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <motion.a
                    key={index}
                    href={method.link}
                    target={method.label === "Email" ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="
                      flex items-center gap-4
                      p-4 rounded-xl
                      bg-slate-950/50
                      border border-slate-700/50
                      hover:border-cyan-400/30
                      transition-all duration-300
                      group/method
                      relative
                      overflow-hidden
                      cursor-pointer
                    "
                    whileHover={{
                      x: 8,
                      scale: 1.02,
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {/* Hover Glow */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${method.gradient} opacity-0 group-hover/method:opacity-5 transition-opacity duration-500`}
                    />

                    <div className={`
                      p-3 rounded-xl
                      bg-gradient-to-br ${method.gradient}
                      flex items-center justify-center
                      text-white shadow-lg
                      relative z-10
                    `}>
                      {method.icon}
                    </div>

                    <div className="relative z-10">
                      <p className="text-xs text-gray-500">{method.label}</p>
                      <p className="text-gray-300 group-hover/method:text-cyan-400 transition-colors">
                        {method.value}
                      </p>
                    </div>

                    <ArrowRight className="w-4 h-4 text-cyan-400/0 group-hover/method:text-cyan-400 ml-auto transition-all group-hover/method:translate-x-1" />
                  </motion.a>
                ))}
              </div>

{/* Social Links with Images - Only Icons */}
<div className="mt-6 pt-6 border-t border-slate-700/30">
  <p className="text-xs text-gray-500 mb-4">Connect with me</p>
  <div className="flex gap-4">
    {/* GitHub */}
    <motion.a
      href="https://github.com/Nawmi02"
      target="_blank"
      rel="noopener noreferrer"
      className="p-3 rounded-xl bg-slate-950/50 border border-slate-700/50 hover:border-cyan-400/30 transition-all duration-300 hover:scale-110"
      whileHover={{ y: -3 }}
    >
      <img src={githubIcon} alt="GitHub" className="w-6 h-6 object-contain" />
    </motion.a>
    
    {/* LinkedIn */}
    <motion.a
      href="https://www.linkedin.com/in/nashrah-zakir-nawmi-ab3137263?utm_source=share_via&utm_content=profile&utm_medium=member_android"
      target="_blank"
      rel="noopener noreferrer"
      className="p-3 rounded-xl bg-slate-950/50 border border-slate-700/50 hover:border-cyan-400/30 transition-all duration-300 hover:scale-110"
      whileHover={{ y: -3 }}
    >
      <img src={linkedinIcon} alt="LinkedIn" className="w-6 h-6 object-contain" />
    </motion.a>
    
    {/* Facebook */}
    <motion.a
      href="https://www.facebook.com/share/1FRY1HV3sQ/"  // Replace with your Facebook URL
      target="_blank"
      rel="noopener noreferrer"
      className="p-3 rounded-xl bg-slate-950/50 border border-slate-700/50 hover:border-cyan-400/30 transition-all duration-300 hover:scale-110"
      whileHover={{ y: -3 }}
    >
      <img src={facebookIcon} alt="Facebook" className="w-6 h-6 object-contain" />
    </motion.a>
  </div>
</div>

              {/* Availability Status */}
              <motion.div
                className="mt-6 p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/20 flex items-center gap-3"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5 }}
              >
                <motion.div
                  className="w-3 h-3 rounded-full bg-emerald-400"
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
                <span className="text-emerald-400 text-sm font-medium">Available for opportunities</span>
                <Zap className="w-4 h-4 text-emerald-400 ml-auto" />
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={formVariants}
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
              <motion.h3
                className="text-2xl font-bold text-white mb-6 flex items-center gap-3"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Send className="w-6 h-6 text-cyan-400" />
                Send a Message
              </motion.h3>

              {isSubmitted ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="
                    flex flex-col items-center justify-center
                    py-12 px-6
                    bg-emerald-500/10 rounded-xl
                    border border-emerald-500/20
                  "
                >
                  <CheckCircle className="w-16 h-16 text-emerald-400 mb-4" />
                  <h4 className="text-xl font-bold text-white">Message Sent!</h4>
                  <p className="text-gray-400 text-sm mt-2">I'll get back to you soon</p>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                  {/* Error Message */}
                  {errorMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm"
                    >
                      {errorMessage}
                    </motion.div>
                  )}

                  <motion.div whileFocus="focus" variants={inputVariants}>
                    <input
                      type="text"
                      name="from_name"
                      placeholder="Your Name"
                      value={formData.from_name}
                      onChange={handleChange}
                      required
                      className="
                        w-full px-5 py-3.5 rounded-xl
                        bg-slate-950/80
                        border border-slate-700
                        text-white
                        outline-none
                        focus:border-cyan-400
                        transition-all duration-300
                        placeholder:text-gray-500
                      "
                    />
                  </motion.div>

                  <motion.div whileFocus="focus" variants={inputVariants}>
                    <input
                      type="email"
                      name="from_email"
                      placeholder="Your Email"
                      value={formData.from_email}
                      onChange={handleChange}
                      required
                      className="
                        w-full px-5 py-3.5 rounded-xl
                        bg-slate-950/80
                        border border-slate-700
                        text-white
                        outline-none
                        focus:border-cyan-400
                        transition-all duration-300
                        placeholder:text-gray-500
                      "
                    />
                  </motion.div>

                  <motion.div whileFocus="focus" variants={inputVariants}>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="
                        w-full px-5 py-3.5 rounded-xl
                        bg-slate-950/80
                        border border-slate-700
                        text-white
                        outline-none
                        focus:border-cyan-400
                        transition-all duration-300
                        placeholder:text-gray-500
                      "
                    />
                  </motion.div>

                  <motion.div whileFocus="focus" variants={inputVariants}>
                    <textarea
                      rows="5"
                      name="message"
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="
                        w-full px-5 py-3.5 rounded-xl
                        bg-slate-950/80
                        border border-slate-700
                        text-white
                        outline-none
                        focus:border-cyan-400
                        transition-all duration-300
                        resize-none
                        placeholder:text-gray-500
                      "
                    />
                  </motion.div>

                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    className="
                      flex items-center justify-center gap-2
                      w-full py-3.5 rounded-xl
                      bg-gradient-to-r from-cyan-400 to-emerald-400
                      text-slate-950 font-bold
                      transition-all duration-300
                      hover:shadow-lg hover:shadow-cyan-400/25
                      relative overflow-hidden
                      group/btn
                      disabled:opacity-50 disabled:cursor-not-allowed
                    "
                    whileHover={{ scale: isLoading ? 1 : 1.02 }}
                    whileTap={{ scale: isLoading ? 1 : 0.98 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: isLoading ? '-100%' : '100%' }}
                      transition={{ duration: 0.5 }}
                    />
                    {isLoading ? (
                      <>
                        <motion.div
                          className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover/btn:opacity-100 transition-opacity group-hover/btn:translate-x-1" />
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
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
              <MessageSquare className="w-4 h-4 text-cyan-400" />
            </motion.div>
            <span className="text-gray-400 text-sm flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-400" />
              Open for Collaboration & Opportunities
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
              <Send className="w-4 h-4 text-orange-400" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;