import React from 'react';
import { motion } from 'framer-motion';
import { 
  Download, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Trash2, 
  FolderOpen,
  FileMusic,
  FileVideo,
  Mic
} from 'lucide-react';
import { useStore } from '../store/useStore';

const DownloadManager: React.FC = () => {
  const { downloads, setDownloadManagerOpen } = useStore();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'downloading':
        return <Clock className="w-5 h-5 text-yellow-500 animate-spin" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'failed':
        return 'Failed';
      case 'downloading':
        return 'Downloading...';
      default:
        return 'Pending';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'music':
        return <FileMusic className="w-4 h-4" />;
      case 'video':
        return <FileVideo className="w-4 h-4" />;
      case 'podcast':
        return <Mic className="w-4 h-4" />;
      default:
        return <FileMusic className="w-4 h-4" />;
    }
  };

  const downloadEntries = Object.entries(downloads);
  const completedDownloads = downloadEntries.filter(([_, download]) => download.status === 'completed');
  const activeDownloads = downloadEntries.filter(([_, download]) => download.status === 'downloading');
  const failedDownloads = downloadEntries.filter(([_, download]) => download.status === 'failed');

  return (
    <div className="w-full h-full bg-bg-card rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-border-color">
        <div className="flex items-center space-x-3">
          <Download className="w-6 h-6 text-purple-primary" />
          <h2 className="text-2xl font-bold text-text-primary">Download Manager</h2>
        </div>
        <button
          onClick={() => setDownloadManagerOpen(false)}
          className="p-2 rounded-lg text-text-secondary hover:text-text-primary 
                   hover:bg-gray-500/20 transition-colors duration-200"
        >
          <XCircle className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-green-500">{completedDownloads.length}</div>
            <div className="text-sm text-text-secondary">Completed</div>
          </div>
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-yellow-500">{activeDownloads.length}</div>
            <div className="text-sm text-text-secondary">Downloading</div>
          </div>
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-red-500">{failedDownloads.length}</div>
            <div className="text-sm text-text-secondary">Failed</div>
          </div>
        </div>

        {/* Downloads List */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text-primary">Downloads</h3>
          
          {downloadEntries.length === 0 ? (
            <div className="text-center py-12">
              <FolderOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-text-secondary mb-2">
                No Downloads Yet
              </h4>
              <p className="text-text-secondary">
                Start downloading music, videos, or podcasts to see them here.
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {downloadEntries.map(([trackId, download]) => (
                <motion.div
                  key={trackId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card rounded-xl p-4"
                >
                  <div className="flex items-center space-x-4">
                    {/* Type Icon */}
                    <div className="w-10 h-10 bg-purple-gradient rounded-lg flex items-center justify-center">
                      <FileMusic className="w-5 h-5 text-white" />
                    </div>

                    {/* Track Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-text-primary truncate">
                        Track {trackId}
                      </h4>
                      <p className="text-sm text-text-secondary">
                        {download.status === 'downloading' ? 'Downloading...' : 'Downloaded'}
                      </p>
                    </div>

                    {/* Status */}
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(download.status)}
                      <span className="text-sm text-text-secondary">
                        {getStatusText(download.status)}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    {download.status === 'downloading' && (
                      <div className="w-24">
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-purple-gradient h-2 rounded-full transition-all duration-300"
                            style={{ width: `${download.progress}%` }}
                          />
                        </div>
                        <div className="text-xs text-text-secondary text-center mt-1">
                          {download.progress}%
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center space-x-2">
                      {download.status === 'completed' && (
                        <button className="p-2 rounded-lg text-green-500 hover:bg-green-500/20 
                                         transition-colors duration-200">
                          <FolderOpen className="w-4 h-4" />
                        </button>
                      )}
                      <button className="p-2 rounded-lg text-red-500 hover:bg-red-500/20 
                                       transition-colors duration-200">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-border-color">
          <div className="flex items-center space-x-4">
            <button className="px-4 py-2 bg-purple-gradient rounded-lg text-white font-medium
                             hover:shadow-lg hover:scale-105 transition-all duration-200">
              Open Downloads Folder
            </button>
            <button className="px-4 py-2 bg-bg-card border border-border-color rounded-lg text-text-primary
                             hover:bg-purple-primary/10 transition-colors duration-200">
              Clear Completed
            </button>
          </div>
          
          <div className="text-sm text-text-secondary">
            {downloadEntries.length} total downloads
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadManager;