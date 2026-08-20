import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { MediaAsset, MediaFolder, MediaKind } from '../types';

interface MediaBinContextType {
  assets: MediaAsset[];
  folders: MediaFolder[];
  selectedIds: Set<string>;
  currentFolder: string;
  addAsset: (file: File) => void;
  removeAsset: (id: string) => void;
  removeSelected: () => void;
  toggleSelect: (id: string) => void;
  selectAll: () => void;
  clearSelection: () => void;
  createFolder: (name: string) => void;
  setCurrentFolder: (id: string) => void;
  moveAssetsToFolder: (assetIds: string[], folderId: string) => void;
  tagAssets: (assetIds: string[], tag: string) => void;
}

const MediaBinContext = createContext<MediaBinContextType | null>(null);

const DEFAULT_FOLDERS: MediaFolder[] = [
  { id: 'all', name: 'All Assets', parentId: null, assetIds: [] },
  { id: 'raw', name: 'Raw Assets', parentId: null, assetIds: [] },
  { id: 'voice', name: 'Voice Tracks', parentId: null, assetIds: [] },
  { id: 'exported', name: 'Exported Shorts', parentId: null, assetIds: [] },
];

export function MediaBinProvider({ children }: { children: ReactNode }) {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [folders, setFolders] = useState<MediaFolder[]>(DEFAULT_FOLDERS);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentFolder, setCurrentFolder] = useState('all');

  const addAsset = useCallback((file: File) => {
    const kind: MediaKind = file.type.startsWith('video')
      ? 'video'
      : file.type.startsWith('audio')
      ? 'audio'
      : 'image';

    const url = URL.createObjectURL(file);
    const asset: MediaAsset = {
      id: `asset_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: file.name,
      kind,
      url,
      size: file.size,
      folder: 'raw',
      tags: [],
      addedAt: new Date().toISOString(),
    };

    setAssets((prev) => [...prev, asset]);
    setFolders((prev) =>
      prev.map((f) =>
        f.id === 'all' || f.id === 'raw'
          ? { ...f, assetIds: [...f.assetIds, asset.id] }
          : f
      )
    );
  }, []);

  const removeAsset = useCallback((id: string) => {
    setAssets((prev) => {
      const asset = prev.find((a) => a.id === id);
      if (asset) URL.revokeObjectURL(asset.url);
      return prev.filter((a) => a.id !== id);
    });
    setFolders((prev) =>
      prev.map((f) => ({ ...f, assetIds: f.assetIds.filter((aid) => aid !== id) }))
    );
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const removeSelected = useCallback(() => {
    selectedIds.forEach((id) => removeAsset(id));
  }, [selectedIds, removeAsset]);

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const selectAll = useCallback(() => {
    const visible = currentFolder === 'all'
      ? assets.map((a) => a.id)
      : assets.filter((a) => a.folder === currentFolder).map((a) => a.id);
    setSelectedIds(new Set(visible));
  }, [assets, currentFolder]);

  const clearSelection = useCallback(() => setSelectedIds(new Set()), []);

  const createFolder = useCallback((name: string) => {
    const folder: MediaFolder = {
      id: `folder_${Date.now()}`,
      name,
      parentId: null,
      assetIds: [],
    };
    setFolders((prev) => [...prev, folder]);
  }, []);

  const moveAssetsToFolder = useCallback((assetIds: string[], folderId: string) => {
    const folder = folders.find((f) => f.id === folderId);
    if (!folder) return;

    setAssets((prev) =>
      prev.map((a) => (assetIds.includes(a.id) ? { ...a, folder: folderId } : a))
    );
  }, [folders]);

  const tagAssets = useCallback((assetIds: string[], tag: string) => {
    setAssets((prev) =>
      prev.map((a) =>
        assetIds.includes(a.id) && !a.tags.includes(tag)
          ? { ...a, tags: [...a.tags, tag] }
          : a
      )
    );
  }, []);

  return (
    <MediaBinContext.Provider
      value={{
        assets,
        folders,
        selectedIds,
        currentFolder,
        addAsset,
        removeAsset,
        removeSelected,
        toggleSelect,
        selectAll,
        clearSelection,
        createFolder,
        setCurrentFolder,
        moveAssetsToFolder,
        tagAssets,
      }}
    >
      {children}
    </MediaBinContext.Provider>
  );
}

export function useMediaBin() {
  const ctx = useContext(MediaBinContext);
  if (!ctx) throw new Error('useMediaBin must be used within MediaBinProvider');
  return ctx;
}
