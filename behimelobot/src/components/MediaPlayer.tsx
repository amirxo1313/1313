import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX, 
  Shuffle, 
  Repeat, 
  Repeat1,
  Download,
  Heart,
  Maximize2,
  Minimize2,
  X,
  Queue,
  Clock
} from 'lucide-react';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';

const MediaPlayer: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffled,
    isRepeating,
    queue,
    currentIndex,
    isFullPlayerOpen,
    setCurrentTime,
    setDuration,
    setVolume,
    toggleMute,
    setShuffled,
    setRepeating,
    nextTrack,
    previousTrack,
    togglePlay,
    setFullPlayerOpen,
    addToFavorites,
    isFavorite,
    startDownload,
    downloads
  } = useStore();

  const audioRef = useRef<HTMLAudioElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [localCurrentTime, setLocalCurrentTime] = useState(0);

  // Update audio element when track changes
  useEffect(() => {
    if (audioRef.current && currentTrack) {
      audioRef.current.src = currentTrack.url;
      audioRef.current.load();
    }
  }, [currentTrack]);

  // Handle play/pause
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  // Handle volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Audio event handlers
  const handleTimeUpdate = () => {
    if (audioRef.current && !isDragging) {
      setCurrentTime(audioRef.current.currentTime);
      setLocalCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    if (isRepeating === 'one') {
      audioRef.current?.play();
    } else {
      nextTrack();
    }
  };

  const handleSeek = (newTime: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
      setLocalCurrentTime(newTime);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * duration;
    handleSeek(newTime);
  };

  const handleProgressDrag = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const newTime = (clickX / rect.width) * duration;
      setLocalCurrentTime(newTime);
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDownload = async () => {
    if (!currentTrack) return;
    
    try {
      startDownload(currentTrack.id);
      // Simulate download progress
      for (let i = 0; i <= 100; i += 10) {
        await new Promise(resolve => setTimeout(resolve, 200));
        useStore.getState().updateDownloadProgress(currentTrack.id, i);
      }
      useStore.getState().completeDownload(currentTrack.id);
      toast.success('Download completed!');
    } catch (error) {
      useStore.getState().failDownload(currentTrack.id);
      toast.error('Download failed');
    }
  };

  if (!currentTrack) return null;

  const isDownloading = downloads[currentTrack.id]?.status === 'downloading';
  const downloadProgress = downloads[currentTrack.id]?.progress || 0;

  return (
    <>
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        preload="metadata"
      />

      {/* Mini Player */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed bottom-0 left-0 right-0 z-30 glass border-t border-border-color"
      >
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center space-x-4">
            {/* Album Art */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-12 h-12 bg-purple-gradient rounded-lg flex items-center justify-center
                         group-hover:rotate-12 transition-transform duration-300 flex-shrink-0"
            >
              <Play className="w-6 h-6 text-white" />
            </motion.div>

            {/* Track Info */}
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-text-primary truncate">
                {currentTrack.title}
              </h4>
              <p className="text-sm text-text-secondary truncate">
                {currentTrack.artist}
              </p>
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={previousTrack}
                className="p-2 rounded-lg text-text-secondary hover:text-text-primary 
                         hover:bg-gray-500/20 transition-colors duration-200"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              
              <button
                onClick={togglePlay}
                className="p-2 rounded-lg bg-purple-gradient hover:scale-110 transition-transform duration-200"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 text-white" />
                ) : (
                  <Play className="w-4 h-4 text-white ml-0.5" />
                )}
              </button>
              
              <button
                onClick={nextTrack}
                className="p-2 rounded-lg text-text-secondary hover:text-text-primary 
                         hover:bg-gray-500/20 transition-colors duration-200"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="flex-1 max-w-xs">
              <div className="flex items-center space-x-2 text-xs text-text-secondary">
                <span>{formatTime(currentTime)}</span>
                <div 
                  className="flex-1 h-1 bg-gray-700 rounded-full cursor-pointer group"
                  onClick={handleProgressClick}
                  onMouseMove={handleProgressDrag}
                  onMouseDown={() => setIsDragging(true)}
                  onMouseUp={() => setIsDragging(false)}
                  onMouseLeave={() => setIsDragging(false)}
                >
                  <div 
                    className="h-full bg-purple-gradient rounded-full transition-all duration-200 group-hover:h-2"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Volume & Actions */}
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleMute}
                className="p-2 rounded-lg text-text-secondary hover:text-text-primary 
                         hover:bg-gray-500/20 transition-colors duration-200"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              
              <button
                onClick={() => addToFavorites(currentTrack)}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  isFavorite(currentTrack.id)
                    ? 'text-red-500 bg-red-500/20'
                    : 'text-text-secondary hover:text-red-500 hover:bg-red-500/20'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorite(currentTrack.id) ? 'fill-current' : ''}`} />
              </button>
              
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="p-2 rounded-lg text-text-secondary hover:text-purple-primary 
                         hover:bg-purple-primary/20 transition-colors duration-200 disabled:opacity-50"
              >
                {isDownloading ? (
                  <div className="w-4 h-4 border-2 border-purple-primary border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
              </button>
              
              <button
                onClick={() => setFullPlayerOpen(true)}
                className="p-2 rounded-lg text-text-secondary hover:text-text-primary 
                         hover:bg-gray-500/20 transition-colors duration-200"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Full Player Modal */}
      <AnimatePresence>
        {isFullPlayerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div 
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setFullPlayerOpen(false)}
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden glass rounded-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border-color">
                <h2 className="text-2xl font-bold gradient-text">Now Playing</h2>
                <button
                  onClick={() => setFullPlayerOpen(false)}
                  className="p-2 rounded-lg text-text-secondary hover:text-text-primary 
                           hover:bg-gray-500/20 transition-colors duration-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Player Content */}
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Album Art & Visualizer */}
                  <div className="space-y-6">
                    <div className="relative">
                      <motion.div
                        animate={{ rotate: isPlaying ? 360 : 0 }}
                        transition={{ duration: 10, repeat: isPlaying ? Infinity : 0, ease: "linear" }}
                        className="w-64 h-64 mx-auto bg-purple-gradient rounded-full flex items-center justify-center
                                   shadow-2xl"
                      >
                        <Play className="w-16 h-16 text-white" />
                      </motion.div>
                      
                      {/* Visualizer */}
                      <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-1">
                        {[...Array(8)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="w-1 bg-purple-gradient rounded-full"
                            animate={{
                              height: isPlaying ? [20, 40, 20] : 20,
                            }}
                            transition={{
                              duration: 0.5,
                              repeat: isPlaying ? Infinity : 0,
                              delay: i * 0.1,
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Track Info */}
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-text-primary mb-2">
                        {currentTrack.title}
                      </h3>
                      <p className="text-lg text-text-secondary mb-4">
                        {currentTrack.artist}
                      </p>
                      
                      {/* Progress */}
                      <div className="space-y-2">
                        <div 
                          className="w-full h-2 bg-gray-700 rounded-full cursor-pointer group"
                          onClick={handleProgressClick}
                          onMouseMove={handleProgressDrag}
                          onMouseDown={() => setIsDragging(true)}
                          onMouseUp={() => setIsDragging(false)}
                          onMouseLeave={() => setIsDragging(false)}
                        >
                          <div 
                            className="h-full bg-purple-gradient rounded-full transition-all duration-200 group-hover:h-3"
                            style={{ width: `${(currentTime / duration) * 100}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-sm text-text-secondary">
                          <span>{formatTime(currentTime)}</span>
                          <span>{formatTime(duration)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Controls & Queue */}
                  <div className="space-y-6">
                    {/* Controls */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-center space-x-4">
                        <button
                          onClick={() => setShuffled(!isShuffled)}
                          className={`p-3 rounded-xl transition-colors duration-200 ${
                            isShuffled 
                              ? 'bg-purple-primary/20 text-purple-primary' 
                              : 'text-text-secondary hover:text-text-primary hover:bg-gray-500/20'
                          }`}
                        >
                          <Shuffle className="w-5 h-5" />
                        </button>
                        
                        <button
                          onClick={previousTrack}
                          className="p-3 rounded-xl text-text-secondary hover:text-text-primary 
                                   hover:bg-gray-500/20 transition-colors duration-200"
                        >
                          <SkipBack className="w-6 h-6" />
                        </button>
                        
                        <button
                          onClick={togglePlay}
                          className="p-4 rounded-xl bg-purple-gradient hover:scale-110 transition-transform duration-200"
                        >
                          {isPlaying ? (
                            <Pause className="w-8 h-8 text-white" />
                          ) : (
                            <Play className="w-8 h-8 text-white ml-1" />
                          )}
                        </button>
                        
                        <button
                          onClick={nextTrack}
                          className="p-3 rounded-xl text-text-secondary hover:text-text-primary 
                                   hover:bg-gray-500/20 transition-colors duration-200"
                        >
                          <SkipForward className="w-6 h-6" />
                        </button>
                        
                        <button
                          onClick={() => setRepeating(
                            isRepeating === 'none' ? 'all' : 
                            isRepeating === 'all' ? 'one' : 'none'
                          )}
                          className={`p-3 rounded-xl transition-colors duration-200 ${
                            isRepeating !== 'none' 
                              ? 'bg-purple-primary/20 text-purple-primary' 
                              : 'text-text-secondary hover:text-text-primary hover:bg-gray-500/20'
                          }`}
                        >
                          {isRepeating === 'one' ? (
                            <Repeat1 className="w-5 h-5" />
                          ) : (
                            <Repeat className="w-5 h-5" />
                          )}
                        </button>
                      </div>

                      {/* Volume */}
                      <div className="flex items-center space-x-4">
                        <Volume2 className="w-5 h-5 text-text-secondary" />
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.01"
                          value={isMuted ? 0 : volume}
                          onChange={(e) => setVolume(parseFloat(e.target.value))}
                          className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                        />
                        <span className="text-sm text-text-secondary w-8">
                          {Math.round(volume * 100)}
                        </span>
                      </div>
                    </div>

                    {/* Queue */}
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Queue className="w-5 h-5 text-purple-primary" />
                        <h4 className="font-semibold text-text-primary">Queue</h4>
                        <span className="text-sm text-text-secondary">({queue.length})</span>
                      </div>
                      
                      <div className="max-h-48 overflow-y-auto space-y-2">
                        {queue.map((track, index) => (
                          <div
                            key={track.id}
                            className={`flex items-center space-x-3 p-2 rounded-lg transition-colors duration-200 ${
                              index === currentIndex 
                                ? 'bg-purple-primary/20 border border-purple-primary/30' 
                                : 'hover:bg-gray-500/10'
                            }`}
                          >
                            <div className="w-8 h-8 bg-purple-gradient rounded-lg flex items-center justify-center">
                              <Play className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-text-primary truncate">
                                {track.title}
                              </p>
                              <p className="text-xs text-text-secondary truncate">
                                {track.artist}
                              </p>
                            </div>
                            {track.duration && (
                              <span className="text-xs text-text-secondary">
                                {formatTime(track.duration)}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MediaPlayer;