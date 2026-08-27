import React, { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { BrandKit, WatermarkPosition } from '../types';

interface BrandKitContextType {
  brandKit: BrandKit;
  updateBrandKit: (updates: Partial<BrandKit>) => void;
  updateWatermark: (position: WatermarkPosition, opacity: number, scale: number) => void;
  setLogoUrl: (url: string) => void;
  toggleC2PA: (enabled: boolean) => void;
  resetToDefaults: () => void;
}

export const DEFAULT_BRAND_KIT: BrandKit = {
  id: 'kit-enterprise-default',
  name: 'Enterprise Precision',
  primaryColor: '#06b6d4',
  secondaryColor: '#6366f1',
  accentColor: '#10b981',
  fontHeading: 'Outfit',
  fontBody: 'Inter',
  watermarkPosition: 'bottom-right',
  watermarkOpacity: 0.8,
  watermarkScale: 35,
  logoUrl: '',
  c2pa: {
    enabled: true,
    authorDid: 'did:c2pa:omni:briefgroup:enterprise-01',
    claimGenerator: 'Omnimedia AI Studio Studio Engine v2.0',
    assertions: {
      aiModel: 'Gemini 2.0 Flash + Neural TTS',
      action: 'c2pa.created',
      timestamp: new Date().toISOString(),
      sha256Hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      verifiedSignature: true,
    },
  },
};

const BrandKitContext = createContext<BrandKitContextType | null>(null);

export function BrandKitProvider({ children }: { children: ReactNode }) {
  const [brandKit, setBrandKit] = useState<BrandKit>(() => {
    try {
      const saved = localStorage.getItem('omni_brand_kit');
      if (saved) {
        return { ...DEFAULT_BRAND_KIT, ...JSON.parse(saved) };
      }
    } catch {
      // Fallback
    }
    return DEFAULT_BRAND_KIT;
  });

  useEffect(() => {
    try {
      localStorage.setItem('omni_brand_kit', JSON.stringify(brandKit));
    } catch {
      // Ignore quota errors
    }
  }, [brandKit]);

  const updateBrandKit = useCallback((updates: Partial<BrandKit>) => {
    setBrandKit((prev) => ({
      ...prev,
      ...updates,
      c2pa: updates.c2pa ? { ...prev.c2pa, ...updates.c2pa } : prev.c2pa,
    }));
  }, []);

  const updateWatermark = useCallback((position: WatermarkPosition, opacity: number, scale: number) => {
    setBrandKit((prev) => ({
      ...prev,
      watermarkPosition: position,
      watermarkOpacity: opacity,
      watermarkScale: scale,
    }));
  }, []);

  const setLogoUrl = useCallback((logoUrl: string) => {
    setBrandKit((prev) => ({ ...prev, logoUrl }));
  }, []);

  const toggleC2PA = useCallback((enabled: boolean) => {
    setBrandKit((prev) => ({
      ...prev,
      c2pa: {
        ...prev.c2pa,
        enabled,
        assertions: {
          ...prev.c2pa.assertions,
          timestamp: new Date().toISOString(),
        },
      },
    }));
  }, []);

  const resetToDefaults = useCallback(() => {
    setBrandKit(DEFAULT_BRAND_KIT);
    localStorage.removeItem('omni_brand_kit');
  }, []);

  return (
    <BrandKitContext.Provider
      value={{
        brandKit,
        updateBrandKit,
        updateWatermark,
        setLogoUrl,
        toggleC2PA,
        resetToDefaults,
      }}
    >
      {children}
    </BrandKitContext.Provider>
  );
}

export function useBrandKit() {
  const ctx = useContext(BrandKitContext);
  if (!ctx) throw new Error('useBrandKit must be used within BrandKitProvider');
  return ctx;
}
