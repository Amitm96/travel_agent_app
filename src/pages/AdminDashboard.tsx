import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Map, 
  MessageSquare, 
  Plus, 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Image as ImageIcon,
  Upload,
  Trash2,
  ExternalLink
} from 'lucide-react';
import { 
  fetchAllTours, 
  fetchAllTestimonials, 
  updateTourStatus, 
  updateTestimonialStatus,
  createTour,
  uploadToR2
} from '../services/api';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tours' | 'testimonials'>('tours');
  const [tours, setTours] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddTour, setShowAddTour] = useState(false);
  
  // New Tour Form State
  const [newTour, setNewTour] = useState({
    title: '',
    description: '',
    location: '',
    date: '',
    price: '',
    status: 'upcoming',
    whatsapp_number: '',
    call_number: '',
    image_url: ''
  });
  const [uploading, setUploading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [toursData, testimonialsData] = await Promise.all([
        fetchAllTours(),
        fetchAllTestimonials()
      ]);
      setTours(toursData);
      setTestimonials(testimonialsData);
    } catch (err) {
      console.error("Failed to load admin data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleTourStatusUpdate = async (id: string, status: string) => {
    try {
      await updateTourStatus(id, status);
      loadData();
    } catch (err) {
      console.error("Failed to update tour status:", err);
    }
  };

  const handleTestimonialStatusUpdate = async (id: string, status: string) => {
    try {
      await updateTestimonialStatus(id, status);
      loadData();
    } catch (err) {
      console.error("Failed to update testimonial status:", err);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToR2(file);
      setNewTour({ ...newTour, image_url: url });
    } catch (err) {
      console.error("Upload failed:", err);
    } finally {
      setUploading(false);
    }
  };

  const handleAddTour = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createTour({
        ...newTour,
        created_at: new Date().toISOString()
      });
      setShowAddTour(false);
      setNewTour({
        title: '',
        description: '',
        location: '',
        date: '',
        price: '',
        status: 'upcoming',
        whatsapp_number: '',
        call_number: '',
        image_url: ''
      });
      loadData();
    } catch (err) {
      console.error("Failed to add tour:", err);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 space-y-6 md:space-y-0">
          <div>
            <h1 className="text-4xl font-black tracking-tighter flex items-center space-x-3">
              <LayoutDashboard className="w-10 h-10 text-cyan-400" />
              <span>CONTROL <span className="text-cyan-400">CENTER</span></span>
            </h1>
            <p className="text-gray-500 text-xs font-mono uppercase tracking-widest mt-2">Operational Dashboard v2.4.0</p>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={loadData}
              className="p-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all text-gray-400 hover:text-cyan-400"
            >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={() => setShowAddTour(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-cyan-500 text-black font-bold rounded-2xl hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20"
            >
              <Plus className="w-5 h-5" />
              <span>NEW MISSION</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 mb-8 bg-white/5 p-1 rounded-2xl w-fit border border-white/10">
          <button
            onClick={() => setActiveTab('tours')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'tours' ? 'bg-cyan-500 text-black' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Map className="w-4 h-4" />
            <span>EXPEDITIONS</span>
          </button>
          <button
            onClick={() => setActiveTab('testimonials')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'testimonials' ? 'bg-magenta-500 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>TRANSMISSIONS</span>
          </button>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === 'tours' ? (
            <div className="grid grid-cols-1 gap-4">
              {tours.map((tour) => (
                <motion.div
                  key={tour.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 hover:border-cyan-500/30 transition-all"
                >
                  <div className="flex items-center space-x-6 w-full md:w-auto">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border border-white/10">
                      <img src={tour.image_url || 'https://picsum.photos/seed/tour/200/200'} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{tour.title}</h3>
                      <div className="flex items-center space-x-3 text-xs text-gray-500 mt-1 font-mono uppercase tracking-widest">
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{new Date(tour.date).toLocaleDateString()}</span>
                        </span>
                        <span>&bull;</span>
                        <span>{tour.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
                    <select
                      value={tour.status}
                      onChange={(e) => handleTourStatusUpdate(tour.id, e.target.value)}
                      className="bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-xs font-bold text-cyan-400 outline-none focus:border-cyan-500 transition-all appearance-none"
                    >
                      <option value="upcoming">UPCOMING</option>
                      <option value="ongoing">ONGOING</option>
                      <option value="completed">COMPLETED</option>
                      <option value="cancelled">CANCELLED</option>
                    </select>
                    <button className="p-2 text-gray-500 hover:text-red-400 transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {testimonials.map((t) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 hover:border-magenta-500/30 transition-all"
                >
                  <div className="flex items-center space-x-6 w-full md:w-auto">
                    <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border border-magenta-500/30">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${t.name}`} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{t.name}</h3>
                      <p className="text-gray-400 text-sm line-clamp-1 max-w-md italic">"{t.content}"</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
                    <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                      t.status === 'published' ? 'bg-green-500/10 border-green-500 text-green-400' : 'bg-yellow-500/10 border-yellow-500 text-yellow-400'
                    }`}>
                      {t.status}
                    </div>
                    <button
                      onClick={() => handleTestimonialStatusUpdate(t.id, t.status === 'published' ? 'pending' : 'published')}
                      className={`p-2 rounded-xl transition-all ${
                        t.status === 'published' ? 'text-yellow-400 hover:bg-yellow-400/10' : 'text-green-400 hover:bg-green-400/10'
                      }`}
                    >
                      {t.status === 'published' ? <XCircle className="w-6 h-6" /> : <CheckCircle className="w-6 h-6" />}
                    </button>
                    <button className="p-2 text-gray-500 hover:text-red-400 transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Add Tour Modal */}
        {showAddTour && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gray-900 border border-white/10 rounded-[2.5rem] max-w-2xl w-full p-10 relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setShowAddTour(false)}
                className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors"
              >
                <XCircle className="w-8 h-8" />
              </button>

              <h2 className="text-3xl font-black tracking-tighter mb-8 uppercase">Initialize <span className="text-cyan-400">Mission</span></h2>

              <form onSubmit={handleAddTour} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 ml-1">Mission Name</label>
                    <input
                      type="text"
                      required
                      value={newTour.title}
                      onChange={(e) => setNewTour({ ...newTour, title: e.target.value })}
                      className="w-full bg-black/50 border border-white/10 rounded-2xl px-4 py-4 text-white focus:border-cyan-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 ml-1">Sector (Location)</label>
                    <input
                      type="text"
                      required
                      value={newTour.location}
                      onChange={(e) => setNewTour({ ...newTour, location: e.target.value })}
                      className="w-full bg-black/50 border border-white/10 rounded-2xl px-4 py-4 text-white focus:border-cyan-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 ml-1">Launch Date</label>
                    <input
                      type="date"
                      required
                      value={newTour.date}
                      onChange={(e) => setNewTour({ ...newTour, date: e.target.value })}
                      className="w-full bg-black/50 border border-white/10 rounded-2xl px-4 py-4 text-white focus:border-cyan-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 ml-1">Investment (Price)</label>
                    <input
                      type="text"
                      required
                      placeholder="$2,500 / person"
                      value={newTour.price}
                      onChange={(e) => setNewTour({ ...newTour, price: e.target.value })}
                      className="w-full bg-black/50 border border-white/10 rounded-2xl px-4 py-4 text-white focus:border-cyan-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 ml-1">Mission Briefing</label>
                  <textarea
                    required
                    rows={4}
                    value={newTour.description}
                    onChange={(e) => setNewTour({ ...newTour, description: e.target.value })}
                    className="w-full bg-black/50 border border-white/10 rounded-2xl px-4 py-4 text-white focus:border-cyan-500 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 ml-1">WhatsApp Link</label>
                    <input
                      type="text"
                      placeholder="910000000000"
                      value={newTour.whatsapp_number}
                      onChange={(e) => setNewTour({ ...newTour, whatsapp_number: e.target.value })}
                      className="w-full bg-black/50 border border-white/10 rounded-2xl px-4 py-4 text-white focus:border-cyan-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 ml-1">Voice Channel</label>
                    <input
                      type="text"
                      placeholder="+1 (555) 000-0000"
                      value={newTour.call_number}
                      onChange={(e) => setNewTour({ ...newTour, call_number: e.target.value })}
                      className="w-full bg-black/50 border border-white/10 rounded-2xl px-4 py-4 text-white focus:border-cyan-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 ml-1">Visual Asset (Image)</label>
                  <div className="flex items-center space-x-4">
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        placeholder="Asset URL"
                        value={newTour.image_url}
                        onChange={(e) => setNewTour({ ...newTour, image_url: e.target.value })}
                        className="w-full bg-black/50 border border-white/10 rounded-2xl px-4 py-4 text-white focus:border-cyan-500 outline-none transition-all"
                      />
                    </div>
                    <label className="cursor-pointer bg-white/5 border border-white/10 p-4 rounded-2xl hover:bg-white/10 transition-all text-cyan-400">
                      <Upload className={`w-6 h-6 ${uploading ? 'animate-bounce' : ''}`} />
                      <input type="file" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-5 bg-cyan-500 text-black font-black rounded-2xl hover:bg-cyan-400 transition-all shadow-xl shadow-cyan-500/20 uppercase tracking-widest"
                >
                  Confirm Mission Initialization
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
