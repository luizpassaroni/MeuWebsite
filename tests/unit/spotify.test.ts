import { describe, expect, it } from 'vitest';
import { formatTime, httpsUrl, parseLyrics, parseTrack } from '../../src/spotify';

describe('Spotify data', () => {
  it('parses sorted LRC timestamps, fractions and repeated timestamps', () => {
    expect(parseLyrics('[ar:Artist]\n[00:05.25]Second\n[00:01.5][00:03]First\n[00:04]')).toEqual([
      { startMs: 1500, text: 'First' }, { startMs: 3000, text: 'First' }, { startMs: 5250, text: 'Second' },
    ]);
  });
  it('formats elapsed time without negative values', () => {
    expect(formatTime(-50)).toBe('0:00');
    expect(formatTime(125900)).toBe('2:05');
  });
  it('rejects unsafe URLs and malformed or paused data', () => {
    expect(httpsUrl('javascript:alert(1)')).toBeNull();
    expect(httpsUrl('http://example.com')).toBeNull();
    expect(parseTrack({ isPlaying: false })).toBeNull();
    expect(parseTrack(null)).toBeNull();
    expect(parseTrack({ isPlaying: true, title: 'Song' })).toBeNull();
  });
  it('clamps progress and accepts a valid track', () => {
    const data = { isPlaying: true, title: 'Song', artist: 'Artist', albumImageUrl: 'https://example.com/cover.png', songUrl: 'https://open.spotify.com/track/123', progressMs: -10, durationMs: 120000, timestamp: 1234 };
    expect(parseTrack(data)?.progressMs).toBe(0);
    expect(parseTrack({ ...data, progressMs: 999999 })?.progressMs).toBe(120000);
    expect(parseTrack({ ...data, durationMs: 0 })).toBeNull();
    expect(parseTrack({ ...data, durationMs: Infinity })).toBeNull();
  });
});
