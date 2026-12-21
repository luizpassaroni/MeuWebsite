import { ExternalLink, Music2 } from 'lucide-react';
import { Glass } from 'glisse';
import type { Copy } from './content';
import { formatTime, useSpotify } from './spotify';

export function SpotifyCard({ t }: { t: Copy }) {
  const { track, progress } = useSpotify();
  if (!track) return null;
  let active = -1;
  track.lyrics.forEach((line, index) => { if (line.startMs <= progress) active = index; });
  return (
    <Glass className="spotify-card" variant="regular">
      <div className="spotify-main">
        <img className="album-cover" src={track.albumImageUrl} alt="" width="56" height="56" />
        <div className="spotify-info">
          <span className="eyebrow spotify-label"><Music2 aria-hidden="true" size={12} />{t.listening}</span>
          <a href={track.songUrl} target="_blank" rel="noopener noreferrer" className="track-title">{track.title}</a>
          <p className="muted">{track.artist}</p>
        </div>
        <a className="icon-link" href={track.songUrl} target="_blank" rel="noopener noreferrer" aria-label={t.spotify}><ExternalLink size={19} /></a>
      </div>
      <div className="track-progress">
        <span>{formatTime(progress)}</span>
        <progress aria-label={track.title} value={progress} max={track.durationMs} />
        <span>{formatTime(track.durationMs)}</span>
      </div>
      {active >= 0 && <div className="lyrics" aria-label={t.lyrics}>
        <p className="lyric-neighbor">{track.lyrics[active - 1]?.text || '\u00A0'}</p>
        <p className="lyric-current">{track.lyrics[active].text}</p>
        <p className="lyric-neighbor">{track.lyrics[active + 1]?.text || '\u00A0'}</p>
      </div>}
    </Glass>
  );
}
