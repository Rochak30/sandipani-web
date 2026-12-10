'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { richMotion } from '@/lib/motion';

/**
 * A real screen recording from the app (public/media/app/<name>.mp4, captured by
 * scripts/screens/play.mjs). It loads only when it comes near the screen, plays
 * while visible and pauses when not. Under reduced motion, Save-Data or on a weak
 * phone it stays its still poster, so nothing heavy downloads.
 */
const noSubscribe = () => () => {};

export function AppVideo({ name, label, className }: { name: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const mode = useSyncExternalStore(noSubscribe, () => (richMotion() ? 'video' : 'poster'), () => 'poster' as const);

  useEffect(() => {
    const video = ref.current;
    if (mode !== 'video' || !video) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          if (video.preload !== 'auto') {
            video.preload = 'auto';
            video.load();
          }
          void video.play().catch(() => {});
        } else video.pause();
      },
      { rootMargin: '200px 0px', threshold: 0.25 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, [mode]);

  const poster = `/media/app/${name}-poster.webp`;
  if (mode === 'poster') {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={poster} alt={label} className={className} loading="lazy" decoding="async" />;
  }
  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      disablePictureInPicture
    >
      <source src={`/media/app/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
