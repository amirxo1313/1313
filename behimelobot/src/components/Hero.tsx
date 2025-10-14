import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, TrendingUp, Music, Video, Mic } from 'lucide-react';
import { useStore } from '../store/useStore';
import { radioJavanAPI } from '../lib/api';
import toast from 'react-hot-toast';

const Hero: React.FC = () => {
  const { setSearchOpen, setResults, setLoading } = useStore();
  const [trendingContent, setTrendingContent] = useState<any[]>([]);
  const [isLoadingTrending, setIsLoadingTrending] = useState(true);

  useEffect(() => {
    const loadTrendingContent = async () => {
      try {
        setIsLoadingTrending(true);
        const [music, videos, podcasts] = await Promise.all([
          radioJavanAPI.getTrending('music'),
          radioJavanAPI.getTrending('video'),
          radioJavanAPI.getTrending('podcast')
        ]);
        
        const combined = [
          ...music.slice(0, 3).map(item => ({ ...item, category: 'Music' })),
          ...videos.slice(0, 2).map(item => ({ ...item, category: 'Video' })),
          ...podcasts.slice(0, 2).map(item => ({ ...item, category: 'Podcast' }))
        ].sort(() => Math.random() - 0.5);
        
        setTrendingContent(combined);
      } catch (error) {
        console.error('Failed to load trending content:', error);
      } finally {
        setIsLoadingTrending(false);
      }
    };

    loadTrendingContent();
  }, []);

  const handleSearch = async (query: string) => {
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
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Music': return Music;
      case 'Video': return Video;
      case 'Podcast': return Mic;
      default: return Music;
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 animated-bg" />
      
      {/* Floating Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-purple-primary/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl font-bold mb-6 font-cyber"
          >
            <span className="gradient-text">BEHIMELOBOT</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl md:text-2xl text-text-secondary mb-8 max-w-3xl mx-auto"
          >
            جستجو، پخش و دانلود موسیقی، ویدیو و پادکست از رادیو جوان
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="max-w-2xl mx-auto mb-12"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="جستجوی آهنگ، ویدیو، پادکست..."
                className="w-full px-6 py-4 text-lg bg-bg-card border border-border-color rounded-2xl
                         text-text-primary placeholder-gray-400 focus:outline-none focus:ring-2 
                         focus:ring-purple-primary focus:border-transparent transition-all duration-300
                         backdrop-blur-sm shadow-2xl"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch(e.currentTarget.value);
                  }
                }}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const input = document.querySelector('input[placeholder*="جستجو"]') as HTMLInputElement;
                  if (input?.value) {
                    handleSearch(input.value);
                  }
                }}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 rounded-lg
                         bg-purple-gradient hover:shadow-lg transition-all duration-300"
              >
                <Play className="w-5 h-5 text-white" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Trending Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="max-w-5xl mx-auto"
        >
          <div className="flex items-center justify-center mb-8">
            <TrendingUp className="w-6 h-6 text-purple-primary mr-2" />
            <h2 className="text-2xl font-bold gradient-text">محتوای محبوب</h2>
          </div>

          {isLoadingTrending ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton h-32 rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingContent.map((item, index) => {
                const IconComponent = getCategoryIcon(item.category);
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="glass-card rounded-xl p-6 cursor-pointer group hover:border-purple-primary/50 
                             transition-all duration-300"
                    onClick={() => handleSearch(item.title)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-purple-gradient rounded-lg flex items-center justify-center
                                     group-hover:rotate-12 transition-transform duration-300">
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-text-primary truncate group-hover:text-purple-primary
                                     transition-colors duration-300">
                          {item.title}
                        </h3>
                        <p className="text-text-secondary text-sm truncate">
                          {item.artist}
                        </p>
                        <div className="flex items-center space-x-2 mt-2">
                          <span className="px-2 py-1 bg-purple-primary/20 text-purple-primary text-xs rounded-full">
                            {item.category}
                          </span>
                          {item.duration && (
                            <span className="text-xs text-gray-400">
                              {Math.floor(item.duration / 60)}:{(item.duration % 60).toString().padStart(2, '0')}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          {[
            {
              icon: Music,
              title: 'موسیقی',
              description: 'جستجو و پخش آهنگ‌های محبوب'
            },
            {
              icon: Video,
              title: 'ویدیو',
              description: 'تماشای ویدیوهای موسیقی'
            },
            {
              icon: Mic,
              title: 'پادکست',
              description: 'شنیدن پادکست‌های جذاب'
            }
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.6 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center group"
            >
              <div className="w-16 h-16 bg-purple-gradient rounded-2xl flex items-center justify-center mx-auto mb-4
                             group-hover:rotate-12 transition-transform duration-300">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 gradient-text">{feature.title}</h3>
              <p className="text-text-secondary">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;