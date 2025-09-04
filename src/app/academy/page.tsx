"use client";

import Navigation from '@/components/sections/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AcademyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Main Content */}
      <section className="py-32 px-6 mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Left Side - Image */}
            <div className="relative">
              <div className="relative overflow-hidden shadow-2xl">
                <img
                  src="/MEDIA/ACADEMY/3.jpg"
                  alt="Embrace Beauty Training Academy"
                  className="w-full h-[600px] object-cover"
                />
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="space-y-12">
              {/* Main Title & Description */}
              <div className="space-y-8">
                <div className="inline-block">
                  <h1 className="font-display text-4xl md:text-5xl font-light text-foreground leading-tight tracking-wide">
                    Training Academy
                  </h1>
                  <div className="w-full h-1 bg-accent mt-4"></div>
                </div>
                
                <p className="font-body text-xl leading-relaxed text-muted-foreground max-w-lg">
                  Master the art of professional makeup artistry with expert guidance. 
                  Our comprehensive program covers every aspect from fundamental techniques to advanced applications.
                </p>
              </div>

              {/* Learning Areas */}
              <div className="space-y-8">
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="font-display text-2xl font-medium text-foreground tracking-wide"
                >
                  What You'll Learn
                </motion.h2>
                
                <div className="grid grid-cols-1 gap-6">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, x: -20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center space-x-6 py-4 border-l-4 border-accent pl-6 bg-gray-50 transition-all duration-300"
                  >
                    <motion.div 
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
                      className="w-4 h-4 bg-accent flex items-center justify-center"
                    >
                      <motion.svg 
                        animate={{ 
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0]
                        }}
                        transition={{ 
                          duration: 2.5,
                          repeat: Infinity,
                          repeatDelay: 7.5,
                          ease: "easeInOut"
                        }}
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </motion.svg>
                    </motion.div>
                    <span className="font-body text-lg font-medium text-foreground">Luxury Bridal Makeup</span>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, x: -20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center space-x-6 py-4 border-l-4 border-accent pl-6 bg-gray-50 transition-all duration-300"
                  >
                    <motion.div 
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.4, delay: 0.6, ease: "easeOut" }}
                      className="w-4 h-4 bg-accent flex items-center justify-center"
                    >
                      <motion.svg 
                        animate={{ 
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0]
                        }}
                        transition={{ 
                          duration: 2.5,
                          repeat: Infinity,
                          repeatDelay: 7.5,
                          ease: "easeInOut"
                        }}
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </motion.svg>
                    </motion.div>
                    <span className="font-body text-lg font-medium text-foreground">Editorial & Fashion</span>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, x: -20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center space-x-6 py-4 border-l-4 border-accent pl-6 bg-gray-50 transition-all duration-300"
                  >
                    <motion.div 
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.4, delay: 0.8, ease: "easeOut" }}
                      className="w-4 h-4 bg-accent flex items-center justify-center"
                    >
                      <motion.svg 
                        animate={{ 
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0]
                        }}
                        transition={{ 
                          duration: 2.5,
                          repeat: Infinity,
                          repeatDelay: 7.5,
                          ease: "easeInOut"
                        }}
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </motion.svg>
                    </motion.div>
                    <span className="font-body text-lg font-medium text-foreground">Personal Beauty</span>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, x: -20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center space-x-6 py-4 border-l-4 border-accent pl-6 bg-gray-50 transition-all duration-300"
                  >
                    <motion.div 
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.4, delay: 1.0, ease: "easeOut" }}
                      className="w-4 h-4 bg-accent flex items-center justify-center"
                    >
                      <motion.svg 
                        animate={{ 
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0]
                        }}
                        transition={{ 
                          duration: 2.5,
                          repeat: Infinity,
                          repeatDelay: 7.5,
                          ease: "easeInOut"
                        }}
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </motion.svg>
                    </motion.div>
                    <span className="font-body text-lg font-medium text-foreground">Business Training</span>
                  </motion.div>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-8">
                <Link
                  href="/book"
                  className="inline-block font-body text-sm font-medium uppercase tracking-[3px] bg-accent text-accent-foreground py-5 px-12 transition-all duration-300 hover:bg-accent/90 shadow-lg"
                >
                  Enroll Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
