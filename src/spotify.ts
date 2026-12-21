import { useEffect, useState } from 'react';

export const SPOTIFY_URL = 'https://dark-dream-6b4aspotify-api-luiz.aguiarpassaroni.workers.dev/';

export type Lyric = { startMs: number; text: string };
export type Track = {
  title: string;
  artist: string;
  albumImageUrl: string;
  songUrl: string;
  progressMs: number;
  durationMs: number;
  timestamp: number;
  lyrics: Lyric[];
};

export function parseLyrics(lrc: string): Lyric[] {
  return lrc.split(/\r?\n/).flatMap((line) => {
    const pattern = /\[(\d{1,2}):(\d{2}(?:\.\d{1,3})?)\]/g;
    const text = line.replace(pattern, '').trim();
    return text ? [...line.matchAll(pattern)].map((match) => ({
      startMs: (Number(match[1]) * 60 + Number(match[2])) * 1000, text,
    })) : [];
  }).sort((a, b) => a.startMs - b.startMs);
}

export function formatTime(ms: number) {
  const seconds = Math.floor(Math.max(0, ms) / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export function httpsUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  try { return new URL(value).protocol === 'https:' ? value : null; } catch { return null; }
}

export function parseTrack(value: unknown): Track | null {
  if (!value || typeof value !== 'object') return null;
  const data = value as Record<string, unknown>;
  if (!data.isPlaying || typeof data.title !== 'string' || typeof data.artist !== 'string') return null;
  const songUrl = httpsUrl(data.songUrl);
  const albumImageUrl = httpsUrl(data.albumImageUrl);
  if (!songUrl || !albumImageUrl || typeof data.durationMs !== 'number' || !Number.isFinite(data.durationMs) || data.durationMs <= 0) return null;
  return {
    title: data.title, artist: data.artist, songUrl, albumImageUrl,
    durationMs: data.durationMs,
    progressMs: typeof data.progressMs === 'number' && Number.isFinite(data.progressMs) ? Math.max(0, Math.min(data.progressMs, data.durationMs)) : 0,
    timestamp: typeof data.timestamp === 'number' && Number.isFinite(data.timestamp) ? data.timestamp : Date.now(),
    lyrics: parseLyrics(typeof data.syncedLyrics === 'string' ? data.syncedLyrics : ''),
  };
}

export function useSpotify() {
  const [track, setTrack] = useState<Track | null>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    let disposed = false;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    let controller: AbortController | undefined;
    let generation = 0;
    const stop = () => {
      generation++;
      clearTimeout(timeout);
      controller?.abort();
    };
    const refresh = async () => {
      if (disposed || document.hidden) return;
      const request = ++generation;
      controller = new AbortController();
      const abortTimeout = setTimeout(() => controller?.abort(), 8000);
      try {
        const response = await fetch(SPOTIFY_URL, { signal: controller.signal });
        if (!response.ok) throw new Error(`Spotify: ${response.status}`);
        const data: unknown = await response.json();
        if (!disposed && request === generation) {
          setTrack(parseTrack(data));
          setNow(Date.now());
        }
      } catch {
        if (!disposed && request === generation) setTrack(null);
      } finally {
        clearTimeout(abortTimeout);
        if (!disposed && request === generation && !document.hidden) timeout = setTimeout(refresh, 5000);
      }
    };
    const visibility = () => {
      stop();
      if (!document.hidden) void refresh();
    };
    void refresh();
    document.addEventListener('visibilitychange', visibility);
    return () => {
      disposed = true;
      stop();
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  useEffect(() => {
    if (!track) return;
    const timer = setInterval(() => { if (!document.hidden) setNow(Date.now()); }, 500);
    return () => clearInterval(timer);
  }, [track]);

  const progress = track ? Math.min(track.durationMs, track.progressMs + Math.max(0, now - track.timestamp)) : 0;
  return { track, progress };
}
