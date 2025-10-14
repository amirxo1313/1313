import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { SearchResult, MediaDetails } from '../lib/api';

export interface PlayerState {
  currentTrack: MediaDetails | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isShuffled: boolean;
  isRepeating: 'none' | 'one' | 'all';
  queue: MediaDetails[];
  currentIndex: number;
  isFullPlayerOpen: boolean;
}

export interface SearchState {
  query: string;
  results: SearchResult[];
  isLoading: boolean;
  currentPage: number;
  hasMore: boolean;
  selectedType: 'all' | 'music' | 'video' | 'podcast';
}

export interface LibraryState {
  favorites: MediaDetails[];
  playlists: { [key: string]: MediaDetails[] };
  recentlyPlayed: MediaDetails[];
  downloads: { [key: string]: { progress: number; status: 'downloading' | 'completed' | 'failed' } };
}

export interface UIState {
  isSearchOpen: boolean;
  isDownloadManagerOpen: boolean;
  theme: 'dark' | 'darker';
  viewMode: 'grid' | 'list';
  sidebarOpen: boolean;
}

interface AppState extends PlayerState, SearchState, LibraryState, UIState {
  // Player Actions
  setCurrentTrack: (track: MediaDetails | null) => void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  setShuffled: (shuffled: boolean) => void;
  setRepeating: (repeating: 'none' | 'one' | 'all') => void;
  addToQueue: (track: MediaDetails) => void;
  removeFromQueue: (index: number) => void;
  clearQueue: () => void;
  nextTrack: () => void;
  previousTrack: () => void;
  setFullPlayerOpen: (open: boolean) => void;

  // Search Actions
  setQuery: (query: string) => void;
  setResults: (results: SearchResult[]) => void;
  setLoading: (loading: boolean) => void;
  setCurrentPage: (page: number) => void;
  setHasMore: (hasMore: boolean) => void;
  setSelectedType: (type: 'all' | 'music' | 'video' | 'podcast') => void;
  clearSearch: () => void;

  // Library Actions
  addToFavorites: (track: MediaDetails) => void;
  removeFromFavorites: (trackId: string) => void;
  isFavorite: (trackId: string) => boolean;
  addToPlaylist: (playlistName: string, track: MediaDetails) => void;
  removeFromPlaylist: (playlistName: string, trackId: string) => void;
  createPlaylist: (name: string) => void;
  deletePlaylist: (name: string) => void;
  addToRecentlyPlayed: (track: MediaDetails) => void;
  startDownload: (trackId: string) => void;
  updateDownloadProgress: (trackId: string, progress: number) => void;
  completeDownload: (trackId: string) => void;
  failDownload: (trackId: string) => void;

  // UI Actions
  setSearchOpen: (open: boolean) => void;
  setDownloadManagerOpen: (open: boolean) => void;
  setTheme: (theme: 'dark' | 'darker') => void;
  setViewMode: (mode: 'grid' | 'list') => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial Player State
      currentTrack: null,
      isPlaying: false,
      currentTime: 0,
      duration: 0,
      volume: 0.8,
      isMuted: false,
      isShuffled: false,
      isRepeating: 'none',
      queue: [],
      currentIndex: 0,
      isFullPlayerOpen: false,

      // Initial Search State
      query: '',
      results: [],
      isLoading: false,
      currentPage: 1,
      hasMore: false,
      selectedType: 'all',

      // Initial Library State
      favorites: [],
      playlists: {},
      recentlyPlayed: [],
      downloads: {},

      // Initial UI State
      isSearchOpen: false,
      isDownloadManagerOpen: false,
      theme: 'dark',
      viewMode: 'grid',
      sidebarOpen: false,

      // Player Actions
      setCurrentTrack: (track) => set({ currentTrack: track }),
      play: () => set({ isPlaying: true }),
      pause: () => set({ isPlaying: false }),
      togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
      setCurrentTime: (time) => set({ currentTime: time }),
      setDuration: (duration) => set({ duration }),
      setVolume: (volume) => set({ volume: Math.max(0, Math.min(1, volume)) }),
      toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
      setShuffled: (shuffled) => set({ isShuffled: shuffled }),
      setRepeating: (repeating) => set({ isRepeating: repeating }),
      addToQueue: (track) => set((state) => ({ queue: [...state.queue, track] })),
      removeFromQueue: (index) => set((state) => ({
        queue: state.queue.filter((_, i) => i !== index),
        currentIndex: state.currentIndex > index ? state.currentIndex - 1 : state.currentIndex
      })),
      clearQueue: () => set({ queue: [], currentIndex: 0 }),
      nextTrack: () => set((state) => {
        const { queue, currentIndex, isRepeating, isShuffled } = state;
        if (queue.length === 0) return state;
        
        let nextIndex = currentIndex + 1;
        if (nextIndex >= queue.length) {
          if (isRepeating === 'all') {
            nextIndex = 0;
          } else {
            return { ...state, isPlaying: false };
          }
        }
        
        return {
          currentIndex: nextIndex,
          currentTrack: queue[nextIndex],
          currentTime: 0
        };
      }),
      previousTrack: () => set((state) => {
        const { queue, currentIndex } = state;
        if (queue.length === 0) return state;
        
        let prevIndex = currentIndex - 1;
        if (prevIndex < 0) {
          prevIndex = queue.length - 1;
        }
        
        return {
          currentIndex: prevIndex,
          currentTrack: queue[prevIndex],
          currentTime: 0
        };
      }),
      setFullPlayerOpen: (open) => set({ isFullPlayerOpen: open }),

      // Search Actions
      setQuery: (query) => set({ query }),
      setResults: (results) => set({ results }),
      setLoading: (loading) => set({ isLoading: loading }),
      setCurrentPage: (page) => set({ currentPage: page }),
      setHasMore: (hasMore) => set({ hasMore }),
      setSelectedType: (type) => set({ selectedType: type }),
      clearSearch: () => set({ query: '', results: [], currentPage: 1, hasMore: false }),

      // Library Actions
      addToFavorites: (track) => set((state) => ({
        favorites: state.favorites.some(f => f.id === track.id) 
          ? state.favorites 
          : [...state.favorites, track]
      })),
      removeFromFavorites: (trackId) => set((state) => ({
        favorites: state.favorites.filter(f => f.id !== trackId)
      })),
      isFavorite: (trackId) => get().favorites.some(f => f.id === trackId),
      addToPlaylist: (playlistName, track) => set((state) => ({
        playlists: {
          ...state.playlists,
          [playlistName]: state.playlists[playlistName]?.some(p => p.id === track.id)
            ? state.playlists[playlistName]
            : [...(state.playlists[playlistName] || []), track]
        }
      })),
      removeFromPlaylist: (playlistName, trackId) => set((state) => ({
        playlists: {
          ...state.playlists,
          [playlistName]: state.playlists[playlistName]?.filter(p => p.id !== trackId) || []
        }
      })),
      createPlaylist: (name) => set((state) => ({
        playlists: { ...state.playlists, [name]: [] }
      })),
      deletePlaylist: (name) => set((state) => {
        const { [name]: deleted, ...rest } = state.playlists;
        return { playlists: rest };
      }),
      addToRecentlyPlayed: (track) => set((state) => ({
        recentlyPlayed: [track, ...state.recentlyPlayed.filter(t => t.id !== track.id)].slice(0, 50)
      })),
      startDownload: (trackId) => set((state) => ({
        downloads: { ...state.downloads, [trackId]: { progress: 0, status: 'downloading' } }
      })),
      updateDownloadProgress: (trackId, progress) => set((state) => ({
        downloads: { 
          ...state.downloads, 
          [trackId]: { ...state.downloads[trackId], progress } 
        }
      })),
      completeDownload: (trackId) => set((state) => ({
        downloads: { 
          ...state.downloads, 
          [trackId]: { ...state.downloads[trackId], status: 'completed' } 
        }
      })),
      failDownload: (trackId) => set((state) => ({
        downloads: { 
          ...state.downloads, 
          [trackId]: { ...state.downloads[trackId], status: 'failed' } 
        }
      })),

      // UI Actions
      setSearchOpen: (open) => set({ isSearchOpen: open }),
      setDownloadManagerOpen: (open) => set({ isDownloadManagerOpen: open }),
      setTheme: (theme) => set({ theme }),
      setViewMode: (mode) => set({ viewMode: mode }),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
    }),
    {
      name: 'behimelobot-storage',
      partialize: (state) => ({
        favorites: state.favorites,
        playlists: state.playlists,
        recentlyPlayed: state.recentlyPlayed,
        downloads: state.downloads,
        theme: state.theme,
        viewMode: state.viewMode,
        volume: state.volume,
        isMuted: state.isMuted,
        isShuffled: state.isShuffled,
        isRepeating: state.isRepeating,
      }),
    }
  )
);