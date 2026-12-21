import { ArrowUpRight, Facebook, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import type { Copy } from './content';
import { Glass } from 'glisse';

// Keep the same profile URLs as the original /bio/ page.
export const socialProfiles = [
  { name: 'GitHub', href: 'https://github.com/luizpassaroni', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/luizpassaroni', icon: Linkedin },
  { name: 'Instagram', href: 'https://www.instagram.com/luizpassaroni/', icon: Instagram },
  { name: 'Threads', href: 'https://www.threads.net/@luizpassaroni', icon: ThreadsIcon },
  { name: 'Bluesky', href: 'https://bsky.app/profile/luizpassaroni.com', icon: BlueskyIcon },
  { name: 'TikTok', href: 'https://www.tiktok.com/@luizpassaroni', icon: TikTokIcon },
  { name: 'X', href: 'https://x.com/luizpassaroni', icon: XIcon },
  { name: 'Facebook', href: 'https://www.facebook.com/luizpassaroni', icon: Facebook },
];

// Brand paths reused from the existing /bio/ SVGs.
function ThreadsIcon() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z" /></svg>;
}

function BlueskyIcon() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026" /></svg>;
}

function TikTokIcon() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z" /></svg>;
}

function XIcon() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993Zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182Z" /></svg>;
}

type Props = {
  t: Copy;
  scope?: 'professional' | 'personal';
  glass?: boolean;
  includeEmail?: boolean;
};

export function SocialLinks({ t, scope = 'professional', glass = false, includeEmail = true }: Props) {
  const profiles = socialProfiles.filter((_, index) => scope === 'professional' ? index < 2 : index >= 2);
  return <nav className={`contact-social${glass ? ' bio-social-grid' : ''}`} aria-label={scope === 'professional' ? t.bioProfessional : t.socials}>
    {profiles.map(({ name, href, icon: Icon }) => {
      const content = <><Icon size={18} aria-hidden="true" /><span>{name}</span><ArrowUpRight size={15} aria-hidden="true" /></>;
      return <a key={name} href={href} target="_blank" rel="noopener noreferrer">
        {glass ? <Glass variant="regular" className="social-link-content">{content}</Glass> : content}
      </a>;
    })}
    {includeEmail && <a href="mailto:luiz@luizpassaroni.com"><Mail size={17} aria-hidden="true" /><span>E-mail</span><ArrowUpRight size={14} aria-hidden="true" /></a>}
  </nav>;
}
