import React, { useState, useCallback, useMemo } from 'react';
import {
  FolderOpen,
  Upload,
  Trash2,
  Tag,
  FolderPlus,
  CheckSquare,
  Square,
  Image as ImageIcon,
  Video,
  Music,
  File,
  X,
  Search,
  Eye,
  Download,
  Filter,
  Play,
  ArrowUpDown,
  Maximize2,
} from 'lucide-react';
import { useMediaBin } from '../context/MediaBinContext';
import { useToast } from '../context/ToastContext';
import type { MediaAsset } from '../types';

export default function MediaBinZone() {
  const {
    assets,
    folders,
    selectedIds,
    currentFolder,
    addAsset,
    removeSelected,
    toggleSelect,
    selectAll,
    clearSelection,
    createFolder,
    setCurrentFolder,
    tagAssets,
  } = useMediaBin();
  const { addToast } = useToast();
  const [isDragOver, setIsDragOver] = useState(false);
  const [showNewFolder, setShowNewFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<'all' | 'video' | 'image' | 'audio'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'size' | 'recent'>('recent');
  const [previewAsset, setPreviewAsset] = useState<MediaAsset | null>(null);

  const filteredAssets = useMemo(() => {
    let list = currentFolder === 'all'
      ? assets
      : assets.filter((a) => a.folder === currentFolder);

    if (kindFilter !== 'all') {
      list = list.filter((a) => a.kind === kindFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((a) =>
        a.name.toLowerCase().includes(q) || a.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'size') {
      return [...list].sort((a, b) => b.size - a.size);
    }
    return list;
  }, [assets, currentFolder, kindFilter, searchQuery, sortBy]);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const files = Array.from(e.dataTransfer.files);
      files.forEach((file) => {
        if (file.type.startsWith('video/') || file.type.startsWith('image/') || file.type.startsWith('audio/')) {
          addAsset(file);
        }
      });
      if (files.length > 0) addToast('success', `${files.length} file(s) added to Media Bin`);
    },
    [addAsset, addToast]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      files.forEach((file) => addAsset(file));
      if (files.length > 0) addToast('success', `${files.length} file(s) added`);
      e.target.value = '';
    },
    [addAsset, addToast]
  );

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;
    createFolder(newFolderName.trim());
    setNewFolderName('');
    setShowNewFolder(false);
    addToast('success', `Folder "${newFolderName}" created`);
  };

  const handleTag = () => {
    if (!tagInput.trim() || selectedIds.size === 0) return;
    tagAssets(Array.from(selectedIds), tagInput.trim());
    setTagInput('');
    addToast('success', `Tagged ${selectedIds.size} asset(s) with "${tagInput}"`);
  };

  const kindIcon = (kind: string) => {
    switch (kind) {
      case 'video': return <Video className="w-4 h-4 text-cyan-400" />;
      case 'audio': return <Music className="w-4 h-4 text-purple-400" />;
      case 'image': return <ImageIcon className="w-4 h-4 text-emerald-400" />;
      default: return <File className="w-4 h-4 text-slate-400" />;
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <FolderOpen className="w-6 h-6 text-cyan-400" />
            Media Bin & Asset Vault
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Central repository for generated videos, neural voice recordings, B-roll clips, and branding assets
          </p>
        </div>

        {selectedIds.size > 0 && (
          <div className="flex items-center gap-2 flex-wrap bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
            <span className="badge-cyan">{selectedIds.size} selected</span>
            <input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="Tag name..."
              className="input-field !py-1 text-xs w-24 sm:w-28"
            />
            <button onClick={handleTag} className="btn-secondary !py-1 text-xs" disabled={!tagInput}>
              <Tag className="w-3 h-3" /> Tag
            </button>
            <button onClick={removeSelected} className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20">
              <Trash2 className="w-4 h-4" />
            </button>
            <button onClick={clearSelection} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar: Folders */}
        <div className="glass-card p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Workspace Folders</h3>
            <button
              onClick={() => setShowNewFolder(!showNewFolder)}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              <FolderPlus className="w-3.5 h-3.5" />
            </button>
          </div>

          {showNewFolder && (
            <div className="flex gap-1.5">
              <input
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="Folder name..."
                className="input-field !py-1 text-xs flex-1"
                onKeyDown={(e) => e.key === 'Enter' && handleCreateFolder()}
                autoFocus
              />
              <button onClick={handleCreateFolder} className="btn-primary !py-1 !px-2.5 text-xs">
                Add
              </button>
            </div>
          )}

          <div className="space-y-1">
            {folders.map((folder) => (
              <button
                key={folder.id}
                onClick={() => setCurrentFolder(folder.id)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  currentFolder === folder.id
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-sm'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                }`}
              >
                <FolderOpen className="w-3.5 h-3.5" />
                <span className="truncate">{folder.name}</span>
                <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-500 font-mono">
                  {folder.id === 'all' ? assets.length : assets.filter((a) => a.folder === folder.id).length}
                </span>
              </button>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-500 space-y-1">
            <div className="flex justify-between">
              <span>Total Assets:</span>
              <span className="font-mono text-slate-300">{assets.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Vault Storage:</span>
              <span className="font-mono text-slate-300">
                {formatSize(assets.reduce((acc, a) => acc + a.size, 0))}
              </span>
            </div>
          </div>
        </div>

        {/* Main: Search + Filters + Drop Zone + Grid */}
        <div className="lg:col-span-3 space-y-4">
          {/* Search and Filters Bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search assets by filename or tags..."
                className="input-field !pl-9 text-xs w-full"
              />
            </div>

            {/* Type Filters */}
            <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-xl p-1">
              {(['all', 'video', 'image', 'audio'] as const).map((k) => (
                <button
                  key={k}
                  onClick={() => setKindFilter(k)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg capitalize transition-all ${
                    kindFilter === k
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="input-field !py-1 text-xs w-28 bg-slate-900 border-slate-800"
            >
              <option value="recent">Recent</option>
              <option value="name">Name A-Z</option>
              <option value="size">File Size</option>
            </select>
          </div>

          {/* Drop Zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
              isDragOver
                ? 'border-cyan-500 bg-cyan-500/10 shadow-lg shadow-cyan-500/10'
                : 'border-slate-800 hover:border-slate-700 bg-slate-900/40'
            }`}
          >
            <Upload className={`w-8 h-8 mx-auto mb-2 ${isDragOver ? 'text-cyan-400 animate-bounce' : 'text-slate-600'}`} />
            <p className="text-xs text-slate-300 font-medium mb-1">
              {isDragOver ? 'Release to upload into Media Vault' : 'Drag & drop media anywhere to import'}
            </p>
            <p className="text-[10px] text-slate-500 mb-3">Supports MP4, WebM, WAV, MP3, PNG, JPG up to 500MB</p>
            <label className="btn-secondary cursor-pointer text-xs inline-flex !py-1.5 !px-3">
              <Upload className="w-3.5 h-3.5" />
              Browse Media Files
              <input
                type="file"
                multiple
                accept="video/*,image/*,audio/*"
                onChange={handleFileInput}
                className="hidden"
              />
            </label>
          </div>

          {/* Multi-Select Bar */}
          <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
            <button
              onClick={selectedIds.size === filteredAssets.length && filteredAssets.length > 0 ? clearSelection : selectAll}
              className="flex items-center gap-1.5 hover:text-slate-200 transition-colors"
            >
              {selectedIds.size === filteredAssets.length && filteredAssets.length > 0 ? (
                <CheckSquare className="w-4 h-4 text-cyan-400" />
              ) : (
                <Square className="w-4 h-4" />
              )}
              <span>{selectedIds.size === filteredAssets.length && filteredAssets.length > 0 ? 'Deselect All' : 'Select All'}</span>
            </button>
            <span className="font-mono">{filteredAssets.length} asset{filteredAssets.length !== 1 ? 's' : ''} visible</span>
          </div>

          {/* Asset Grid */}
          {filteredAssets.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {filteredAssets.map((asset) => (
                <div
                  key={asset.id}
                  className={`glass-card p-3 transition-all group relative overflow-hidden ${
                    selectedIds.has(asset.id)
                      ? 'border-cyan-500/60 bg-cyan-500/10 shadow-md shadow-cyan-500/10 ring-1 ring-cyan-500/40'
                      : 'hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <button
                      onClick={() => toggleSelect(asset.id)}
                      className="p-0.5 text-slate-400 hover:text-cyan-400"
                    >
                      {selectedIds.has(asset.id) ? (
                        <CheckSquare className="w-4 h-4 text-cyan-400" />
                      ) : (
                        <Square className="w-4 h-4" />
                      )}
                    </button>
                    <span className="text-[10px] text-slate-500 font-mono">{formatSize(asset.size)}</span>
                  </div>

                  {/* Visual Preview */}
                  <div
                    onClick={() => setPreviewAsset(asset)}
                    className="aspect-video bg-slate-950 rounded-lg mb-2 overflow-hidden flex items-center justify-center cursor-pointer relative group-hover:ring-1 group-hover:ring-cyan-500/50 transition-all"
                  >
                    {asset.kind === 'image' ? (
                      <img src={asset.url} alt={asset.name} className="w-full h-full object-cover" />
                    ) : asset.kind === 'video' ? (
                      <div className="flex flex-col items-center gap-1 text-cyan-400">
                        <Play className="w-6 h-6 fill-current opacity-80 group-hover:scale-110 transition-transform" />
                        <span className="text-[9px] text-slate-400">Video Clip</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1 text-purple-400">
                        <Music className="w-6 h-6 group-hover:scale-110 transition-transform" />
                        <span className="text-[9px] text-slate-400">Audio Track</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <Eye className="w-5 h-5 text-white drop-shadow" />
                    </div>
                  </div>

                  <p className="text-xs font-semibold text-slate-200 truncate" title={asset.name}>
                    {asset.name}
                  </p>

                  {/* Tags */}
                  {asset.tags.length > 0 && (
                    <div className="flex gap-1 mt-1.5 flex-wrap">
                      {asset.tags.map((tag) => (
                        <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card p-12 text-center">
              <FolderOpen className="w-12 h-12 text-slate-700 mx-auto mb-3" />
              <p className="text-sm font-semibold text-slate-300">No media assets match your query</p>
              <p className="text-xs text-slate-500 mt-1">Upload media or switch category filters.</p>
            </div>
          )}
        </div>
      </div>

      {/* Asset Preview Modal */}
      {previewAsset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                {kindIcon(previewAsset.kind)}
                <h3 className="text-sm font-bold text-slate-100 truncate max-w-md">
                  {previewAsset.name}
                </h3>
              </div>
              <button
                onClick={() => setPreviewAsset(null)}
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="w-full bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center min-h-[260px] max-h-[400px]">
              {previewAsset.kind === 'image' ? (
                <img src={previewAsset.url} alt={previewAsset.name} className="max-h-[380px] w-auto object-contain" />
              ) : previewAsset.kind === 'video' ? (
                <video src={previewAsset.url} controls autoPlay className="max-h-[380px] w-full rounded-lg" />
              ) : (
                <div className="p-8 text-center space-y-3">
                  <Music className="w-12 h-12 text-purple-400 mx-auto animate-pulse" />
                  <audio src={previewAsset.url} controls className="w-full max-w-md" />
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
              <span>Size: {formatSize(previewAsset.size)} • Folder: {previewAsset.folder}</span>
              <a
                href={previewAsset.url}
                download={previewAsset.name}
                className="btn-primary !py-1.5 !px-3 text-xs"
              >
                <Download className="w-3.5 h-3.5" />
                Download Original
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

