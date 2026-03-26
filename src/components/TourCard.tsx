import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Phone, MessageCircle, Info } from 'lucide-react';

interface TourCardProps {
  tour: {
    id: string;
    title: string;
    description: string;
    image_url: string;
    location: string;
    date: string;
    price: string;
    status: string;
    whatsapp_number?: string;
    call_number?: string;
  };
  onDetailsClick: (tour: any) => void;
}

const TourCard: React.FC<TourCardProps> = ({ tour, onDetailsClick }) => {
  const isPast = tour.status === 'completed';
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-500"
    >
      {/* Mouse Glow Effect */}
      <div 
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6,182,212,0.1), transparent 40%)`
        }}
      ></div>
      {/* Image Container */}
      <div className="relative h-48 xs:h-56 sm:h-64 overflow-hidden">
        <img
          src={tour.image_url || `https://picsum.photos/seed/${tour.id}/800/600`}
          alt={tour.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        
        {/* Status Badge */}
        <div className={`absolute top-3 right-3 xs:top-4 xs:right-4 px-2 xs:px-3 py-1 rounded-full text-[8px] xs:text-[10px] font-bold uppercase tracking-widest border ${
          isPast ? 'bg-gray-500/20 border-gray-400 text-gray-400' : 'bg-cyan-500/20 border-cyan-400 text-cyan-400'
        }`}>
          {tour.status}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 xs:p-5 sm:p-6">
        <div className="flex items-center space-x-2 text-cyan-400 mb-2">
          <MapPin className="w-3 xs:w-4 h-3 xs:h-4" />
          <span className="text-[10px] xs:text-xs font-mono uppercase tracking-wider">{tour.location}</span>
        </div>

        <h3 className="text-lg xs:text-xl sm:text-2xl font-bold text-white mb-2 xs:mb-3 group-hover:text-cyan-400 transition-colors">
          {tour.title}
        </h3>

        <div className="flex flex-col xs:flex-row xs:items-center xs:space-x-4 text-gray-400 text-xs xs:text-sm mb-4 xs:mb-6 gap-2 xs:gap-0">
          <div className="flex items-center space-x-1">
            <Calendar className="w-3 xs:w-4 h-3 xs:h-4" />
            <span>{new Date(tour.date).toLocaleDateString()}</span>
          </div>
          <div className="font-bold text-white">
            {tour.price}
          </div>
        </div>

        <p className="text-gray-400 text-xs xs:text-sm line-clamp-2 mb-4 xs:mb-6 font-light">
          {tour.description}
        </p>

        {/* Actions */}
        <div className="flex flex-col xs:grid xs:grid-cols-2 gap-2 xs:gap-3">
          <button
            onClick={() => onDetailsClick(tour)}
            className="flex items-center justify-center space-x-2 py-2 xs:py-3 rounded-2xl bg-white/10 text-white text-xs xs:text-sm font-bold hover:bg-white/20 transition-all"
          >
            <Info className="w-3 xs:w-4 h-3 xs:h-4" />
            <span>Details</span>
          </button>

          {!isPast && (
            <a
              href={`https://wa.me/${tour.whatsapp_number || '910000000000'}?text=I'm interested in booking the ${tour.title} tour.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 py-2 xs:py-3 rounded-2xl bg-cyan-500 text-black text-xs xs:text-sm font-bold hover:bg-cyan-400 transition-all"
            >
              <MessageCircle className="w-3 xs:w-4 h-3 xs:h-4" />
              <span>Book Now</span>
            </a>
          )}

          {!isPast && tour.call_number && (
            <a
              href={`tel:${tour.call_number}`}
              className="col-span-1 xs:col-span-2 flex items-center justify-center space-x-2 py-2 text-[10px] xs:text-xs text-gray-400 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3" />
              <span>Call for Inquiries: {tour.call_number}</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default TourCard;
