export {};

declare global {
  interface Window {
    showToast?: (message: string, type?: 'success' | 'info' | 'error') => void;
    loadSampleVideo?: (sampleKey: string, rawUrl?: string) => void;
    processUrlInput?: (rawUrl: string) => void;
    openPlaylistDrawer?: () => void;
    executeExport?: (fmtOverride?: string) => void;
  }
}
