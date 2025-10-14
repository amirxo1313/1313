import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Menu, X, Music, Video, Mic, Download } from 'lucide-react';
import { useStore } from '../store/useStore';
import { radioJavanAPI } from '../lib/api';
import toast from 'react-hot-toast';

const Header: React.FC = () => {
  const {
    query,
    setQuery,
    setResults,
    setLoading,
    setSearchOpen,
    isSearchOpen,
    setDownloadManagerOpen,
    setSidebarOpen,
    sidebarOpen
  } = useStore();

  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Debounced search
  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (query.trim().length > 2) {
        try {
          setLoading(true);
          const response = await radioJavanAPI.search(query);
          setResults(response.results);
          setSearchOpen(true);
        } catch (error) {
          toast.error('Search failed. Please try again.');
        } finally {
          setLoading(false);
        }
      } else if (query.trim().length === 0) {
        setSearchOpen(false);
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [query, setLoading, setResults, setSearchOpen]);

  const handleSearch = async (searchQuery: string) => {
    setQuery(searchQuery);
    setShowSuggestions(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(query);
    }
  };

  const navigationItems = [
    { icon: Music, label: 'Music', type: 'music' as const },
    { icon: Video, label: 'Videos', type: 'video' as const },
    { icon: Mic, label: 'Podcasts', type: 'podcast' as const },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-40 glass border-b border-border-color"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => setSearchOpen(false)}
          >
            <div className="w-8 h-8 bg-purple-gradient rounded-lg flex items-center justify-center">
              <Music className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text font-cyber">
              BEHIMELOBOT
            </span>
          </motion.div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8 relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                placeholder="جستجوی آهنگ، ویدیو، پادکست..."
                className="w-full pl-10 pr-4 py-3 bg-bg-card border border-border-color rounded-xl 
                         text-text-primary placeholder-gray-400 focus:outline-none focus:ring-2 
                         focus:ring-purple-primary focus:border-transparent transition-all duration-300
                         backdrop-blur-sm"
              />
              
              {/* Search Suggestions */}
              <AnimatePresence>
                {showSuggestions && searchSuggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-bg-card border border-border-color 
                             rounded-xl shadow-xl backdrop-blur-sm z-50"
                  >
                    {searchSuggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSearch(suggestion)}
                        className="w-full px-4 py-3 text-left text-text-primary hover:bg-purple-primary/10 
                                 transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation & Actions */}
          <div className="flex items-center space-x-4">
            {/* Navigation Items */}
            <div className="hidden md:flex items-center space-x-2">
              {navigationItems.map((item) => (
                <motion.button
                  key={item.label}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setQuery(item.label);
                    handleSearch(item.label);
                  }}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg 
                           hover:bg-purple-primary/10 transition-colors duration-200"
                >
                  <item.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </motion.button>
              ))}
            </div>

            {/* Download Manager Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setDownloadManagerOpen(true)}
              className="p-2 rounded-lg hover:bg-purple-primary/10 transition-colors duration-200"
            >
              <Download className="w-5 h-5" />
            </motion.button>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-purple-primary/10 transition-colors duration-200"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border-color mt-4 pt-4"
            >
              <div className="flex flex-col space-y-2">
                {navigationItems.map((item) => (
                  <motion.button
                    key={item.label}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setQuery(item.label);
                      handleSearch(item.label);
                      setSidebarOpen(false);
                    }}
                    className="flex items-center space-x-3 px-4 py-3 rounded-lg 
                             hover:bg-purple-primary/10 transition-colors duration-200"
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;