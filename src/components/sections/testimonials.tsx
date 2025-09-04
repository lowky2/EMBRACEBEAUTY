'use client';

import { Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonialsData = [
  {
    id: 1,
    quote: "The service is amazing and the staff really listens to your requests and does an amazing job at making your visions come true! I love this agency.",
    author: "SASHA C.",
    image: "/MEDIA/BEAUTY/425739451_962816998788258_8492624074562188077_n.jpg"
  },
  {
    id: 2,
    quote: "I enrolled in Emilia's makeup masterclass at Embrace Beauty Academy, and it was the best investment for my makeup skills. Emilia was incredibly patient, answered all my questions, and taught me professional techniques I never knew existed.",
    author: "JESSICA M.",
    image: "/MEDIA/BEAUTY/425487865_1587615512071704_1611037758086250655_n.jpg"
  },
  {
    id: 3,
    quote: "Emilia creates such a welcoming and comfortable atmosphere. She was able to create exactly the look I envisioned for my engagement photos. Not only was she extremely professional, but the high-quality products she used made my makeup last perfectly throughout the entire shoot.",
    author: "MARIA L.",
    image: "/MEDIA/BRIDAL/528735398_18233450050292380_7892259304028980470_n.jpg"
  },
  {
    id: 4,
    quote: "I've been a client at Embrace Beauty for over a year now, and no one makes me feel as confident as Emilia does. Every look is flawless and camera-ready. She makes me feel comfortable throughout the entire session, she's always punctual, and she ensures I'm completely happy with the results.",
    author: "AMANDA K.",
    image: "/MEDIA/BEAUTY/434003149_6852568721515158_918008372988072829_n.jpg"
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Autoplay functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
    }, 5000); // Switch every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section className="bg-white py-32 font-body relative mt-24">
      <div className="container mx-auto px-4 relative">
        <div className="max-w-6xl mx-auto">
          {/* Main Heading */}
          <div className="text-center mb-8">
            <h3 className="font-display text-3xl font-light text-foreground tracking-wide mb-4">
              Client Testimonials
            </h3>
            
            {/* Stars */}
            <div className="flex justify-center items-center">
              {Array(5).fill(0).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [1, 1, 1]
                  }}
                  transition={{
                    duration: 2.5,
                    delay: i * 0.2,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatDelay: 0
                  }}
                  whileHover={{ 
                    scale: 1.4,
                    transition: { duration: 0.2 }
                  }}
                  className="mx-2"
                >
                  <Star className="h-4 w-4 text-accent fill-accent" />
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Testimonial Content */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentTestimonial.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center"
            >
              {/* Left Side - Image */}
              <div className="relative order-2 lg:order-1 flex justify-center">
                <div className="relative overflow-hidden shadow-lg aspect-square w-1/2 h-1/2">
                  <img
                    src={currentTestimonial.image}
                    alt={`Testimonial from ${currentTestimonial.author}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Right Side - Quote and Author */}
              <div className="order-1 lg:order-2 space-y-4">
                {/* Quote */}
                <p className="font-body text-base text-foreground leading-relaxed italic">
                  "{currentTestimonial.quote}"
                </p>
                
                {/* Author */}
                <p className="font-body text-sm font-medium uppercase tracking-[2px] text-gray-800 text-center lg:text-left">
                  {currentTestimonial.author}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;