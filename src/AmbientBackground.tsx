import type { Theme } from './preferences';

export function AmbientBackground({ theme, className = '' }: { theme: Theme; className?: string }) {
  // A native <picture> chooses the system's dark artwork before hydration and
  // before Glisse samples the backdrop, including on Safari.
  const media = theme === 'system' ? '(prefers-color-scheme: dark)' : theme === 'dark' ? 'all' : 'not all';
  return <div className={`ambient ${className}`} aria-hidden="true">
    <picture>
      <source media={media} srcSet="/wallpaper-dark.svg" />
      <img src="/wallpaper.svg" data-glisse-backdrop="" alt="" width="1800" height="1400" />
    </picture>
  </div>;
}
