import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Send, MapPin, Mail, Phone, Instagram, Twitter, Facebook, ArrowRight, MessageCircle } from 'lucide-react';
import Hero from '../components/Hero';
import TourCard from '../components/TourCard';
import TestimonialCard from '../components/TestimonialCard';
import { getPublicContent, submitTestimonial } from '../services/api';

const Home: React.FC = () => {
  const [tours, setTours] = useState<any[]>([]);
  const [pastTours, setPastTours] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTour, setSelectedTour] = useState<any>(null);
  
  // Testimonial Form State
  const [newTestimonial, setNewTestimonial] = useState({
    name: '',
    content: '',
    rating: 5,
    location: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const loadContent = async () => {
      try {
        const data = await getPublicContent();
        setTours(data.tours);
        setPastTours(data.pastTours);
        setTestimonials(data.testimonials);
      } catch (err) {
        console.error("Failed to load content:", err);
      } finally {
        setLoading(false);
      }
    };
    loadContent();
  }, []);

  const handleTestimonialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitTestimonial({
        ...newTestimonial,
        status: 'pending', // Admins must approve
        created_at: new Date().toISOString()
      });
      setSubmitted(true);
      setNewTestimonial({ name: '', content: '', rating: 5, location: '' });
    } catch (err) {
      console.error("Failed to submit testimonial:", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white overflow-x-hidden">
      <Hero />

      {/* Upcoming Tours Section */}
      <section id="upcoming" className="py-12 sm:py-20 md:py-24 px-3 sm:px-4 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 xs:mb-14 sm:mb-16 space-y-3 xs:space-y-4 md:space-y-0"
        >
          <div>
            <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter mb-3 xs:mb-4">
              UPCOMING <span className="text-cyan-400">EXPEDITIONS</span>
            </h2>
            <p className="text-gray-400 max-w-xl font-light text-sm xs:text-base">
              Secure your spot on our next high-tech voyages. Limited availability for each mission.
            </p>
          </div>
          <div className="flex items-center space-x-2 text-cyan-400 font-mono text-[10px] xs:text-xs uppercase tracking-widest">
            <span>Live Status</span>
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {tours.map((tour, index) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <TourCard tour={tour} onDetailsClick={setSelectedTour} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Past Trips Archive */}
      <section id="past" className="py-12 sm:py-20 md:py-24 bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 xs:mb-14 sm:mb-16"
          >
            <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter mb-3 xs:mb-4">
              MISSION <span className="text-magenta-500">ARCHIVE</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto font-light text-sm xs:text-base">
              Relive our most successful explorations through the lens of our travelers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {pastTours.map((tour, index) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              >
                <TourCard tour={tour} onDetailsClick={setSelectedTour} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 sm:py-20 md:py-24 px-3 sm:px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {/* Left: Testimonials List */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl xs:text-4xl sm:text-5xl font-black tracking-tighter mb-6 xs:mb-8">
              VOICES FROM THE <span className="text-magenta-400">FIELD</span>
            </h2>
            <div className="space-y-4 xs:space-y-6">
              {testimonials.map((t, index) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <TestimonialCard testimonial={t} />
                </motion.div>
              ))}
              {testimonials.length === 0 && (
                <p className="text-gray-500 italic">No transmissions received yet.</p>
              )}
            </div>
          </motion.div>

          {/* Right: Submit Testimonial Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white/5 border border-white/10 p-6 xs:p-8 sm:p-10 rounded-3xl backdrop-blur-sm lg:sticky lg:top-24 lg:h-fit"
          >
            <h3 className="text-xl xs:text-2xl font-bold mb-4 xs:mb-6">SUBMIT YOUR <span className="text-cyan-400">REPORT</span></h3>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 bg-cyan-500/20 text-cyan-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold mb-2">Transmission Received</h4>
                <p className="text-gray-400 text-sm">Your report has been sent for verification. It will be published shortly.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-cyan-400 text-sm font-bold hover:underline"
                >
                  Submit another report
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleTestimonialSubmit} className="space-y-3 xs:space-y-4">
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 xs:gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1 ml-1">Identity</label>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={newTestimonial.name}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, name: e.target.value })}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-3 xs:px-4 py-2 xs:py-3 text-xs xs:text-sm focus:border-cyan-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1 ml-1">Sector</label>
                    <input
                      type="text"
                      placeholder="Location (e.g. London)"
                      value={newTestimonial.location}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, location: e.target.value })}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-3 xs:px-4 py-2 xs:py-3 text-xs xs:text-sm focus:border-cyan-500 outline-none transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1 ml-1">Rating</label>
                  <select
                    value={newTestimonial.rating}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, rating: parseInt(e.target.value) })}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-3 xs:px-4 py-2 xs:py-3 text-xs xs:text-sm focus:border-cyan-500 outline-none transition-all appearance-none"
                  >
                    {[5, 4, 3, 2, 1].map(n => (
                      <option key={n} value={n}>{n} Stars</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1 ml-1">Message</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Share your experience..."
                    value={newTestimonial.content}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, content: e.target.value })}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-3 xs:px-4 py-2 xs:py-3 text-xs xs:text-sm focus:border-cyan-500 outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 xs:py-4 bg-cyan-500 text-black text-sm xs:text-base font-bold rounded-xl hover:bg-cyan-400 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {submitting ? (
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>INITIATE TRANSMISSION</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* About & Contact Section */}
      <section id="about" className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <h2 className="text-4xl font-black tracking-tighter mb-8">
              THE <span className="text-cyan-400">FUTURA</span> PROTOCOL
            </h2>
            <div className="space-y-6 text-gray-400 font-light leading-relaxed">
              <p>
                Founded in 2024, Futura Travels was born from a singular vision: to bridge the gap between imagination and reality. We believe travel should be more than just visiting a place; it should be a total immersion into the extraordinary.
              </p>
              <p>
                Our team of expert navigators and tech specialists work tirelessly to uncover hidden gems and create seamless, high-tech experiences that prioritize comfort, safety, and awe.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <h4 className="text-white font-bold mb-2">500+</h4>
                  <p className="text-xs uppercase tracking-widest text-cyan-400">Successful Missions</p>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-2">12</h4>
                  <p className="text-xs uppercase tracking-widest text-cyan-400">Global Sectors</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-8">ESTABLISH <span className="text-magenta-400">CONTACT</span></h3>
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-magenta-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-white font-bold">HQ Location</h5>
                  <p className="text-gray-400 text-sm">Sector 7, Neo-City Hub, Earth-1</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-magenta-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-white font-bold">Neural Link</h5>
                  <p className="text-gray-400 text-sm">comms@futuratravels.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-magenta-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-white font-bold">Direct Frequency</h5>
                  <p className="text-gray-400 text-sm">+1 (555) NEO-TRVL</p>
                </div>
              </div>

              <div className="pt-8 flex items-center space-x-6">
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Instagram className="w-6 h-6" /></a>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Twitter className="w-6 h-6" /></a>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Facebook className="w-6 h-6" /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 text-center text-gray-600 text-[10px] uppercase tracking-[0.3em] font-mono">
        <p>&copy; 2026 Futura Travels &bull; All Rights Reserved &bull; Protocol v2.4.0</p>
      </footer>

      {/* Tour Details Modal */}
      {selectedTour && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-900 border border-white/10 rounded-[2rem] max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
          >
            <button
              onClick={() => setSelectedTour(null)}
              className="absolute top-6 right-6 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all z-10"
            >
              &times;
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-64 md:h-auto">
                <img
                  src={selectedTour.image_url || `https://picsum.photos/seed/${selectedTour.id}/800/1200`}
                  alt={selectedTour.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 md:p-12">
                <div className="flex items-center space-x-2 text-cyan-400 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs font-mono uppercase tracking-widest">{selectedTour.location}</span>
                </div>
                <h2 className="text-4xl font-black tracking-tighter text-white mb-6 uppercase">{selectedTour.title}</h2>
                <div className="flex items-center space-x-6 mb-8">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase text-gray-500 tracking-widest mb-1">Departure</span>
                    <span className="text-white font-bold">{new Date(selectedTour.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase text-gray-500 tracking-widest mb-1">Investment</span>
                    <span className="text-cyan-400 font-bold">{selectedTour.price}</span>
                  </div>
                </div>
                <div className="prose prose-invert prose-sm mb-10">
                  <p className="text-gray-400 leading-relaxed">{selectedTour.description}</p>
                </div>
                
                <div className="flex flex-col space-y-4">
                  <a
                    href={`https://wa.me/${selectedTour.whatsapp_number || '910000000000'}?text=I'm interested in booking the ${selectedTour.title} tour.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 bg-cyan-500 text-black font-bold rounded-2xl flex items-center justify-center space-x-2 hover:bg-cyan-400 transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>INITIATE BOOKING</span>
                  </a>
                  {selectedTour.call_number && (
                    <a
                      href={`tel:${selectedTour.call_number}`}
                      className="w-full py-4 border border-white/10 text-white font-bold rounded-2xl flex items-center justify-center space-x-2 hover:bg-white/5 transition-all"
                    >
                      <Phone className="w-5 h-5" />
                      <span>VOICE CHANNEL: {selectedTour.call_number}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Home;
