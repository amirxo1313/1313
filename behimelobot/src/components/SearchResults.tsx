import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Download, 
  Heart, 
  MoreVertical, 
  Grid, 
  List, 
  Music, 
  Video, 
  Mic,
  Clock,
  Loader2
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { radioJavanAPI } from '../lib/api';
import type { MediaDetails } from '../lib/api';
import toast from 'react-hot-toast';

const SearchResults: React.FC = () => {
  const {
    query,
    results,
    isLoading,
    currentPage,
    hasMore,
    selectedType,
    viewMode,
    setResults,
    setLoading,
    setCurrentPage,
    setHasMore,
    setSelectedType,
    setViewMode,
    addToFavorites,
    isFavorite,
    startDownload,
    downloads
  } = useStore();

  const [playingId, setPlayingId] = useState<string | null>(null);

  const loadMore = async () => {
    if (isLoading || !hasMore) return;
    
    try {
      setLoading(true);
      const response = await radioJavanAPI.search(query, selectedType, currentPage + 1);
      setResults([...results, ...response.results]);
      setCurrentPage(response.page);
      setHasMore(response.hasMore);
    } catch (error) {
      toast.error('Failed to load more results');
    } finally {
      setLoading(false);
    }
  };

  const handlePlay = async (item: any) => {
    try {
      setPlayingId(item.id);
      let details: MediaDetails;
      
      switch (item.type) {
        case 'music':
          details = await radioJavanAPI.getMusicDetails(item.id);
          break;
        case 'video':
          details = await radioJavanAPI.getVideoDetails(item.id);
          break;
        case 'podcast':
          details = await radioJavanAPI.getPodcastDetails(item.id);
          break;
        default:
          details = await radioJavanAPI.getMusicDetails(item.id);
      }
      
      useStore.getState().setCurrentTrack(details);
      useStore.getState().addToQueue(details);
      useStore.getState().play();
      useStore.getState().addToRecentlyPlayed(details);
      
      toast.success(`Now playing: ${details.title}`);
    } catch (error) {
      toast.error('Failed to play media');
      setPlayingId(null);
    }
  };

  const handleDownload = async (item: any) => {
    try {
      startDownload(item.id);
      // Simulate download progress
      for (let i = 0; i <= 100; i += 10) {
        await new Promise(resolve => setTimeout(resolve, 200));
        useStore.getState().updateDownloadProgress(item.id, i);
      }
      useStore.getState().completeDownload(item.id);
      toast.success('Download completed!');
    } catch (error) {
      useStore.getState().failDownload(item.id);
      toast.error('Download failed');
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'music': return Music;
      case 'video': return Video;
      case 'podcast': return Mic;
      default: return Music;
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const filterResults = () => {
    if (selectedType === 'all') return results;
    return results.filter(item => item.type === selectedType);
  };

  const filteredResults = filterResults();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold gradient-text mb-4">
          نتایج جستجو برای "{query}"
        </h1>
        
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            {[
              { key: 'all', label: 'همه', count: results.length },
              { key: 'music', label: 'موسیقی', count: results.filter(r => r.type === 'music').length },
              { key: 'video', label: 'ویدیو', count: results.filter(r => r.type === 'video').length },
              { key: 'podcast', label: 'پادکست', count: results.filter(r => r.type === 'podcast').length },
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setSelectedType(filter.key as any)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedType === filter.key
                    ? 'bg-purple-gradient text-white shadow-lg'
                    : 'bg-bg-card text-text-secondary hover:text-text-primary hover:bg-purple-primary/10'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                viewMode === 'grid' ? 'bg-purple-primary/20 text-purple-primary' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                viewMode === 'list' ? 'bg-purple-primary/20 text-purple-primary' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Results */}
      {isLoading && results.length === 0 ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-purple-primary" />
          <span className="ml-2 text-text-secondary">در حال جستجو...</span>
        </div>
      ) : filteredResults.length === 0 ? (
        <div className="text-center py-20">
          <Music className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-secondary mb-2">
            نتیجه‌ای یافت نشد
          </h3>
          <p className="text-text-secondary">
            سعی کنید کلمات کلیدی مختلفی جستجو کنید
          </p>
        </div>
      ) : (
        <>
          {/* Grid/List View */}
          <div className={`${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-4'
          }`}>
            <AnimatePresence>
              {filteredResults.map((item, index) => {
                const IconComponent = getTypeIcon(item.type);
                const isDownloading = downloads[item.id]?.status === 'downloading';
                const downloadProgress = downloads[item.id]?.progress || 0;
                
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className={`glass-card rounded-xl overflow-hidden group hover:border-purple-primary/50 
                               transition-all duration-300 ${
                      viewMode === 'list' ? 'flex items-center space-x-4 p-4' : 'p-4'
                    }`}
                  >
                    {viewMode === 'grid' ? (
                      <>
                        {/* Grid View */}
                        <div className="relative mb-4">
                          <div className="aspect-square bg-purple-gradient rounded-lg flex items-center justify-center
                                         group-hover:rotate-12 transition-transform duration-300">
                            <IconComponent className="w-12 h-12 text-white" />
                          </div>
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 
                                         transition-opacity duration-300 rounded-lg flex items-center justify-center">
                            <button
                              onClick={() => handlePlay(item)}
                              disabled={playingId === item.id}
                              className="w-12 h-12 bg-purple-gradient rounded-full flex items-center justify-center
                                       hover:scale-110 transition-transform duration-200 disabled:opacity-50"
                            >
                              {playingId === item.id ? (
                                <Loader2 className="w-6 h-6 animate-spin text-white" />
                              ) : (
                                <Play className="w-6 h-6 text-white ml-1" />
                              )}
                            </button>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <h3 className="font-semibold text-text-primary truncate group-hover:text-purple-primary
                                       transition-colors duration-300">
                            {item.title}
                          </h3>
                          <p className="text-text-secondary text-sm truncate">
                            {item.artist}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <span className="px-2 py-1 bg-purple-primary/20 text-purple-primary text-xs rounded-full">
                                {item.type}
                              </span>
                              {item.duration && (
                                <span className="text-xs text-gray-400 flex items-center">
                                  <Clock className="w-3 h-3 mr-1" />
                                  {formatDuration(item.duration)}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handlePlay(item)}
                              disabled={playingId === item.id}
                              className="p-2 rounded-lg bg-purple-gradient hover:scale-110 transition-transform duration-200
                                       disabled:opacity-50"
                            >
                              {playingId === item.id ? (
                                <Loader2 className="w-4 h-4 animate-spin text-white" />
                              ) : (
                                <Play className="w-4 h-4 text-white" />
                              )}
                            </button>
                            <button
                              onClick={() => {
                                // Convert SearchResult to MediaDetails for favorites
                                const mediaDetails: MediaDetails = {
                                  id: item.id,
                                  title: item.title,
                                  artist: item.artist,
                                  duration: item.duration || 0,
                                  thumbnail: item.thumbnail || '',
                                  url: item.url || '',
                                  downloadUrl: item.downloadUrl || '',
                                  type: item.type
                                };
                                addToFavorites(mediaDetails);
                              }}
                              className={`p-2 rounded-lg transition-colors duration-200 ${
                                isFavorite(item.id)
                                  ? 'text-red-500 bg-red-500/20'
                                  : 'text-text-secondary hover:text-red-500 hover:bg-red-500/20'
                              }`}
                            >
                              <Heart className={`w-4 h-4 ${isFavorite(item.id) ? 'fill-current' : ''}`} />
                            </button>
                            <button
                              onClick={() => handleDownload(item)}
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
                          </div>
                          <button className="p-2 rounded-lg text-text-secondary hover:text-text-primary 
                                         hover:bg-gray-500/20 transition-colors duration-200">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Download Progress */}
                        {isDownloading && (
                          <div className="mt-2">
                            <div className="w-full bg-gray-700 rounded-full h-1">
                              <div 
                                className="bg-purple-gradient h-1 rounded-full transition-all duration-300"
                                style={{ width: `${downloadProgress}%` }}
                              />
                            </div>
                            <p className="text-xs text-text-secondary mt-1">
                              دانلود {downloadProgress}%
                            </p>
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        {/* List View */}
                        <div className="w-16 h-16 bg-purple-gradient rounded-lg flex items-center justify-center
                                       group-hover:rotate-12 transition-transform duration-300 flex-shrink-0">
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-text-primary truncate group-hover:text-purple-primary
                                       transition-colors duration-300">
                            {item.title}
                          </h3>
                          <p className="text-text-secondary text-sm truncate">
                            {item.artist}
                          </p>
                          <div className="flex items-center space-x-4 mt-1">
                            <span className="px-2 py-1 bg-purple-primary/20 text-purple-primary text-xs rounded-full">
                              {item.type}
                            </span>
                            {item.duration && (
                              <span className="text-xs text-gray-400 flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {formatDuration(item.duration)}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handlePlay(item)}
                            disabled={playingId === item.id}
                            className="p-2 rounded-lg bg-purple-gradient hover:scale-110 transition-transform duration-200
                                     disabled:opacity-50"
                          >
                            {playingId === item.id ? (
                              <Loader2 className="w-4 h-4 animate-spin text-white" />
                            ) : (
                              <Play className="w-4 h-4 text-white" />
                            )}
                          </button>
                          <button
                            onClick={() => {
                              // Convert SearchResult to MediaDetails for favorites
                              const mediaDetails: MediaDetails = {
                                id: item.id,
                                title: item.title,
                                artist: item.artist,
                                duration: item.duration || 0,
                                thumbnail: item.thumbnail || '',
                                url: item.url || '',
                                downloadUrl: item.downloadUrl || '',
                                type: item.type
                              };
                              addToFavorites(mediaDetails);
                            }}
                            className={`p-2 rounded-lg transition-colors duration-200 ${
                              isFavorite(item.id)
                                ? 'text-red-500 bg-red-500/20'
                                : 'text-text-secondary hover:text-red-500 hover:bg-red-500/20'
                            }`}
                          >
                            <Heart className={`w-4 h-4 ${isFavorite(item.id) ? 'fill-current' : ''}`} />
                          </button>
                          <button
                            onClick={() => handleDownload(item)}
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
                          <button className="p-2 rounded-lg text-text-secondary hover:text-text-primary 
                                         hover:bg-gray-500/20 transition-colors duration-200">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>
                      </>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Load More Button */}
          {hasMore && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-center mt-8"
            >
              <button
                onClick={loadMore}
                disabled={isLoading}
                className="px-8 py-3 bg-purple-gradient rounded-xl font-medium text-white
                         hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50
                         disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>در حال بارگذاری...</span>
                  </div>
                ) : (
                  'بارگذاری بیشتر'
                )}
              </button>
            </motion.div>
          )}
        </>
      )}
    </div>
  );
};

export default SearchResults;