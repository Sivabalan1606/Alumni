import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Users, BookOpen, MessageCircle, ArrowRight } from 'lucide-react';

const SplashScreen: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleGetStarted = () => {
    navigate('/college-selection');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const logoVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-300/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center"
        variants={containerVariants}
        initial="hidden"
        animate={isLoaded ? "visible" : "hidden"}
      >
        {/* Logo and Brand Name */}
        <motion.div
          className="mb-8"
          variants={logoVariants}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-white/20 rounded-full blur-xl scale-110"></div>
            <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-8 mb-6">
              <GraduationCap className="w-16 h-16 text-white mx-auto" />
            </div>
          </div>
          
          <motion.h1
            className="text-6xl md:text-7xl font-bold text-white mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            EDUBOND
          </motion.h1>
          
          <motion.div
            className="h-1 w-32 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full mx-auto"
            initial={{ width: 0 }}
            animate={{ width: 128 }}
            transition={{ delay: 1, duration: 0.8 }}
          ></motion.div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-xl md:text-2xl text-blue-100 mb-12 max-w-2xl leading-relaxed"
          variants={itemVariants}
        >
          Connecting Students, Alumni, and Institutions for a Stronger Educational Community
        </motion.p>

        {/* Feature Icons */}
        <motion.div
          className="flex flex-wrap justify-center gap-8 mb-12"
          variants={itemVariants}
        >
          {[
            { icon: Users, label: "Alumni Network" },
            { icon: BookOpen, label: "Learning Hub" },
            { icon: MessageCircle, label: "Mentorship" },
          ].map((feature, index) => (
            <motion.div
              key={feature.label}
              className="flex flex-col items-center group"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 mb-2 group-hover:bg-white/20 transition-all duration-300">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <span className="text-blue-100 text-sm font-medium">{feature.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.button
          onClick={handleGetStarted}
          className="group relative bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-2xl"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="flex items-center gap-2">
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </span>
        </motion.button>

        {/* Bottom Text */}
        <motion.p
          className="text-blue-200 text-sm mt-8 opacity-80"
          variants={itemVariants}
        >
          Empowering educational connections since 2025
        </motion.p>
      </motion.div>
    </div>
  );
};

export default SplashScreen;