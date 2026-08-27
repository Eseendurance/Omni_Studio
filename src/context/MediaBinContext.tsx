import React, { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { MediaAsset, MediaFolder, MediaKind } from '../types';

interface MediaBinContextType {
  assets: MediaAsset[];
  folders: MediaFolder[];
  selectedIds: Set<string>;
  currentFolder: string;
  addAsset: (fileOrData: File | { name: string; kind: MediaKind; url: string; size?: number; folder?: string; tags?: string[] }) => void;
  removeAsset: (id: string) => void;
  removeSelected: () => void;
  toggleSelect: (id: string) => void;
  selectAll: () => void;
  clearSelection: () => void;
  createFolder: (name: string) => void;
  deleteFolder: (folderId: string) => void;
  setCurrentFolder: (id: string) => void;
  moveAssetsToFolder: (assetIds: string[], folderId: string) => void;
  tagAssets: (assetIds: string[], tag: string) => void;
  batchExportPackage: () => void;
}

const MediaBinContext = createContext<MediaBinContextType | null>(null);

const DEFAULT_FOLDERS: MediaFolder[] = [
  { id: 'all', name: 'All Assets', parentId: null, assetIds: [] },
  { id: 'raw-audio', name: 'Raw Audio', parentId: null, assetIds: [] },
  { id: 'captures', name: 'Captures', parentId: null, assetIds: [] },
  { id: 'rendered-shorts', name: 'Rendered Shorts', parentId: null, assetIds: [] },
  { id: 'brand-logos', name: 'Brand Logos', parentId: null, assetIds: [] },
  { id: 'custom-avatars', name: 'Custom Avatars', parentId: null, assetIds: [] },
];

const INITIAL_DEMO_ASSETS: MediaAsset[] = [
  {
    id: 'asset_demo_1',
    name: 'Website_Hero_Demo_Capture.webm',
    kind: 'video',
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    size: 8420000,
    duration: 32,
    folder: 'captures',
    tags: ['Website', 'SaaS', 'Hero', '4K'],
    addedAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'asset_demo_2',
    name: 'Voiceover_Pro_Narrator.wav',
    kind: 'audio',
    url: '',
    size: 2100000,
    duration: 18,
    folder: 'raw-audio',
    tags: ['Voice', 'Professional', 'Neural'],
    addedAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 'asset_demo_3',
    name: 'Enterprise_Tech_Anchor.png',
    kind: 'avatar',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
    size: 1450000,
    folder: 'custom-avatars',
    tags: ['Avatar', 'Anchor', 'Host'],
    addedAt: new Date(Date.now() - 14400000).toISOString(),
  },
  {
    id: 'asset_demo_4',
    name: 'OmniStudio_Official_Logo.svg',
    kind: 'brand',
    url: '/logo.svg',
    size: 45000,
    folder: 'brand-logos',
    tags: ['Brand', 'Vector', 'Watermark'],
    addedAt: new Date(Date.now() - 28800000).toISOString(),
  },
];

export function MediaBinProvider({ children }: { children: ReactNode }) {
  const [assets, setAssets] = useState<MediaAsset[]>(() => {
    try {
      const saved = localStorage.getItem('omni_media_assets');
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback
    }
    return INITIAL_DEMO_ASSETS;
  });

  const [folders, setFolders] = useState<MediaFolder[]>(() => {
    try {
      const saved = localStorage.getItem('omni_media_folders');
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback
    }
    return DEFAULT_FOLDERS;
  });

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentFolder, setCurrentFolder] = useState('all');

  useEffect(() => {
    try {
      localStorage.setItem('omni_media_assets', JSON.stringify(assets));
    } catch {
      // Ignore quota error
    }
  }, [assets]);

  useEffect(() => {
    try {
      localStorage.setItem('omni_media_folders', JSON.stringify(folders));
    } catch {
      // Ignore quota error
    }
  }, [folders]);

  const addAsset = useCallback(
    (fileOrData: File | { name: string; kind: MediaKind; url: string; size?: number; folder?: string; tags?: string[] }) => {
      let asset: MediaAsset;

      if (fileOrData instanceof File) {
        const file = fileOrData;
        const kind: MediaKind = file.type.startsWith('video')
          ? 'video'
          : file.type.startsWith('audio')
          ? 'audio'
          : 'image';

        const defaultFolder = kind === 'video' ? 'captures' : kind === 'audio' ? 'raw-audio' : 'brand-logos';
        const url = URL.createObjectURL(file);

        asset = {
          id: `asset_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
          name: file.name,
          kind,
          url,
          size: file.size,
          folder: defaultFolder,
          tags: [kind.toUpperCase()],
          addedAt: new Date().toISOString(),
        };
      } else {
        asset = {
          id: `asset_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
          name: fileOrData.name,
          kind: fileOrData.kind,
          url: fileOrData.url,
          size: fileOrData.size || 102400,
          folder: fileOrData.folder || (fileOrData.kind === 'audio' ? 'raw-audio' : fileOrData.kind === 'avatar' ? 'custom-avatars' : 'captures'),
          tags: fileOrData.tags || [fileOrData.kind.toUpperCase()],
          addedAt: new Date().toISOString(),
        };
      }

      setAssets((prev) => [asset, ...prev]);
      setFolders((prev) =>
        prev.map((f) =>
          f.id === 'all' || f.id === asset.folder
            ? { ...f, assetIds: [...f.assetIds, asset.id] }
            : f
        )
      );
    },
    []
  );

  const removeAsset = useCallback((id: string) => {
    setAssets((prev) => {
      const asset = prev.find((a) => a.id === id);
      if (asset && asset.url.startsWith('blob:')) {
        URL.revokeObjectURL(asset.url);
      }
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
    setSelectedIds(new Set());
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
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const folder: MediaFolder = {
      id: slug || `folder_${Date.now()}`,
      name,
      parentId: null,
      assetIds: [],
    };
    setFolders((prev) => [...prev, folder]);
  }, []);

  const deleteFolder = useCallback((folderId: string) => {
    if (folderId === 'all') return;
    setFolders((prev) => prev.filter((f) => f.id !== folderId));
    // Move contained assets to 'all' or 'captures'
    setAssets((prev) =>
      prev.map((a) => (a.folder === folderId ? { ...a, folder: 'captures' } : a))
    );
    if (currentFolder === folderId) setCurrentFolder('all');
  }, [currentFolder]);

  const moveAssetsToFolder = useCallback((assetIds: string[], folderId: string) => {
    setAssets((prev) =>
      prev.map((a) => (assetIds.includes(a.id) ? { ...a, folder: folderId } : a))
    );
    setFolders((prev) =>
      prev.map((f) => {
        if (f.id === folderId) {
          const newSet = new Set([...f.assetIds, ...assetIds]);
          return { ...f, assetIds: Array.from(newSet) };
        }
        return { ...f, assetIds: f.assetIds.filter((aid) => !assetIds.includes(aid)) };
      })
    );
  }, []);

  const tagAssets = useCallback((assetIds: string[], tag: string) => {
    if (!tag.trim()) return;
    const cleanTag = tag.trim().replace(/^#/, '');
    setAssets((prev) =>
      prev.map((a) =>
        assetIds.includes(a.id) && !a.tags.includes(cleanTag)
          ? { ...a, tags: [...a.tags, cleanTag] }
          : a
      )
    );
  }, []);

  const batchExportPackage = useCallback(() => {
    const selectedAssets = assets.filter((a) => selectedIds.has(a.id));
    const exportData = {
      exportedAt: new Date().toISOString(),
      generator: 'Omnimedia AI Studio Hub v2.0',
      totalAssets: selectedAssets.length,
      manifest: selectedAssets.map((a) => ({
        id: a.id,
        name: a.name,
        kind: a.kind,
        size: a.size,
        folder: a.folder,
        tags: a.tags,
        url: a.url,
      })),
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `omni-studio-media-manifest-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }, [assets, selectedIds]);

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
        deleteFolder,
        setCurrentFolder,
        moveAssetsToFolder,
        tagAssets,
        batchExportPackage,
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
