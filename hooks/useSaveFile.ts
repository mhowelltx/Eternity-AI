// Hook for reading the NMS save file for pre-flight inventory verification.
// Provides inventory data when a file path is available; gracefully returns null otherwise.

import { useState, useCallback } from 'react';
import { extractInventoryForPreflight, type PreflightInventoryData } from '@/lib/saveParser';

export interface SaveFileState {
  isLoaded: boolean;
  isLoading: boolean;
  error: string | null;
  inventoryData: PreflightInventoryData | null;
  load: (filePath: string) => Promise<void>;
  clear: () => void;
}

export function useSaveFile(): SaveFileState {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [inventoryData, setInventoryData] = useState<PreflightInventoryData | null>(null);

  const load = useCallback(async (filePath: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await extractInventoryForPreflight(filePath);
      setInventoryData(data);
      setIsLoaded(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error reading save file';
      setError(message);
      setInventoryData(null);
      setIsLoaded(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setInventoryData(null);
    setIsLoaded(false);
    setError(null);
  }, []);

  return { isLoaded, isLoading, error, inventoryData, load, clear };
}
