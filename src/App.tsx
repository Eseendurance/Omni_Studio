import React from 'react';
import OmniStudioMain from './components/studio/OmniStudioMain';
import { ToastProvider } from './context/ToastContext';
import { MediaBinProvider } from './context/MediaBinContext';

export default function App() {
  return (
    <ToastProvider>
      <MediaBinProvider>
        <OmniStudioMain />
      </MediaBinProvider>
    </ToastProvider>
  );
}
