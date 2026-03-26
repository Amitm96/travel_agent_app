import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

interface TestimonialCardProps {
  testimonial: {
    id: string;
    name: string;
    content: string;
    rating: number;
    avatar_url?: string;
    location?: string;
  };
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02, rotate: 1 }}
      className="bg-white/5 border border-white/10 p-5 xs:p-6 sm:p-8 rounded-3xl backdrop-blur-sm hover:border-magenta-500/50 transition-all duration-500 relative group"
    >
      <div className="absolute top-4 xs:top-5 sm:top-6 right-5 xs:right-6 sm:right-8 opacity-10 group-hover:opacity-20 transition-opacity">
        <Quote className="w-8 xs:w-10 sm:w-12 h-8 xs:h-10 sm:h-12 text-magenta-400" />
      </div>

      <div className="flex items-center space-x-1 mb-3 xs:mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-3 xs:w-3.5 sm:w-4 h-3 xs:h-3.5 sm:h-4 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`}
          />
        ))}
      </div>

      <p className="text-gray-300 text-sm xs:text-base sm:text-lg italic mb-6 xs:mb-8 font-light leading-relaxed">
        "{testimonial.content}"
      </p>

      <div className="flex flex-col xs:flex-row xs:items-center gap-3 xs:gap-4">
        <div className="xs:flex-shrink-0 w-10 xs:w-12 h-10 xs:h-12 rounded-full overflow-hidden border-2 border-magenta-500/30">
          <img
            src={testimonial.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${testimonial.name}`}
            alt={testimonial.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h4 className="text-white font-bold text-sm xs:text-base">{testimonial.name}</h4>
          {testimonial.location && (
            <p className="text-magenta-400 text-xs font-mono uppercase tracking-widest">
              {testimonial.location}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
