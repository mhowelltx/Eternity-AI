// Hook for accessing live NMS event data.

import { useState, useEffect } from 'react';
import { fetchLiveEvents, clearLiveEventsCache } from '../lib/api/liveEvents';
import type { LiveEventsContext } from '../lib/eternity/persona';

export function useLiveEvents() {
  const [events, setEvents] = useState<LiveEventsContext | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(false);
    try {
      const data = await fetchLiveEvents();
      setEvents(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const refresh = async () => {
    await clearLiveEventsCache();
    await load();
  };

  return { events, loading, error, refresh };
}
