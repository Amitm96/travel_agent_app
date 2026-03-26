import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, ShieldCheck, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const { user, isAdmin, signOut } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isAdminPage = location.pathname.startsWith('/admin');

  const handleNavLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-1 sm:space-x-2 group flex-shrink-0">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Compass className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-400" />
            </motion.div>
            <span className="text-sm sm:text-lg lg:text-xl font-bold tracking-tighter text-white group-hover:text-cyan-400 transition-colors">
              <span className="hidden xs:inline">FUTURA</span><span className="text-cyan-400">TRAVELS</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-4 lg:space-x-6">
            <Link to="/" className="text-xs sm:text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors whitespace-nowrap">
              Exploration
            </Link>
            <Link to="/#upcoming" className="text-xs sm:text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors whitespace-nowrap">
              Upcoming
            </Link>
            <Link to="/#past" className="text-xs sm:text-sm font-medium text-gray-300 hover:text-cyan-400 transition-colors whitespace-nowrap">
              Archive
            </Link>

            {isAdmin && (
              <Link to="/admin" className="flex items-center space-x-1 text-xs sm:text-sm font-medium text-magenta-400 hover:text-magenta-300 transition-colors whitespace-nowrap">
                <ShieldCheck className="w-4 h-4" />
                <span>Control Center</span>
              </Link>
            )}

            {user ? (
              <button
                onClick={() => signOut()}
                className="flex items-center space-x-1 text-xs sm:text-sm font-medium text-red-400 hover:text-red-300 transition-colors whitespace-nowrap"
              >
                <LogOut className="w-4 h-4" />
                <span>Disconnect</span>
              </button>
            ) : (
              <Link
                to="/admin-login"
                className="px-3 sm:px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 text-xs sm:text-sm font-medium hover:bg-cyan-500/20 transition-all whitespace-nowrap"
              >
                Admin Access
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-cyan-400" />
            ) : (
              <Menu className="w-6 h-6 text-cyan-400" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden"
            >
              <div className="px-2 py-4 space-y-2 border-t border-white/10 bg-black/60">
                <Link
                  to="/"
                  onClick={handleNavLinkClick}
                  className="block px-4 py-3 rounded-lg text-sm font-medium text-gray-300 hover:text-cyan-400 hover:bg-white/5 transition-colors"
                >
                  Exploration
                </Link>
                <Link
                  to="/#upcoming"
                  onClick={handleNavLinkClick}
                  className="block px-4 py-3 rounded-lg text-sm font-medium text-gray-300 hover:text-cyan-400 hover:bg-white/5 transition-colors"
                >
                  Upcoming
                </Link>
                <Link
                  to="/#past"
                  onClick={handleNavLinkClick}
                  className="block px-4 py-3 rounded-lg text-sm font-medium text-gray-300 hover:text-cyan-400 hover:bg-white/5 transition-colors"
                >
                  Archive
                </Link>

                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={handleNavLinkClick}
                    className="flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium text-magenta-400 hover:text-magenta-300 hover:bg-white/5 transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Control Center</span>
                  </Link>
                )}

                <div className="border-t border-white/10 pt-2 mt-2">
                  {user ? (
                    <button
                      onClick={() => {
                        signOut();
                        handleNavLinkClick();
                      }}
                      className="w-full flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-white/5 transition-colors text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Disconnect</span>
                    </button>
                  ) : (
                    <Link
                      to="/admin-login"
                      onClick={handleNavLinkClick}
                      className="block px-4 py-3 rounded-lg bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 text-sm font-medium hover:bg-cyan-500/20 transition-all text-center"
                    >
                      Admin Access
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
