import React, { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchResults from './components/SearchResults';
import MediaPlayer from './components/MediaPlayer';
import DownloadManager from './components/DownloadManager';
import ParticleBackground from './components/ParticleBackground';
import { useStore } from './store/useStore';

function App() {
  const { 
    isSearchOpen, 
    isDownloadManagerOpen, 
    currentTrack,
    setSearchOpen,
    setDownloadManagerOpen 
  } = useStore();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' && currentTrack) {
        e.preventDefault();
        useStore.getState().togglePlay();
      }
      if (e.code === 'Escape') {
        setSearchOpen(false);
        setDownloadManagerOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentTrack, setSearchOpen, setDownloadManagerOpen]);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary overflow-x-hidden">
      <ParticleBackground />
      
      {/* Main Content */}
      <div className="relative z-10">
        <Header />
        
        <main className="pb-24">
          <AnimatePresence>
            {!isSearchOpen ? (
              <motion.div
                key="hero"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Hero />
              </motion.div>
            ) : (
              <motion.div
                key="search"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <SearchResults />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Sticky Media Player */}
      <MediaPlayer />

      {/* Download Manager Modal */}
      <AnimatePresence>
        {isDownloadManagerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div 
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setDownloadManagerOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl max-h-[80vh] overflow-hidden"
            >
              <DownloadManager />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="text-center py-4 text-xs text-gray-500 relative z-10">
        create by <span className="text-purple-400">amirxo</span>
      </footer>

      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'rgba(20, 20, 20, 0.9)',
            color: '#ffffff',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            backdropFilter: 'blur(10px)',
          },
          success: {
            iconTheme: {
              primary: '#8b5cf6',
              secondary: '#ffffff',
            },
          },
        }}
      />
    </div>
  );
}

export default App;