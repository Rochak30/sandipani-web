/**
 * The app's own icon set (~/sandipani/src/components/ui/icon.tsx), drawn as
 * plain SVG for the web, so the site uses exactly the app's symbols.
 */

export type IconName =
  | 'home'
  | 'target'
  | 'bolt'
  | 'trophy'
  | 'user'
  | 'flame'
  | 'coin'
  | 'check'
  | 'x'
  | 'clock'
  | 'lock'
  | 'star'
  | 'chevron-right'
  | 'chevron-left'
  | 'chevron-down'
  | 'rank'
  | 'book'
  | 'calendar'
  | 'refresh'
  | 'plus'
  | 'leaf'
  | 'layers'
  | 'shield'
  | 'bag'
  | 'trending'
  | 'rocket'
  | 'info'
  | 'weight'
  | 'mail'
  | 'ring'
  | 'gem'
  | 'stopwatch'
  | 'path'
  | 'medal'
  | 'eye'
  | 'eye-off'
  | 'cloud'
  | 'sun'
  | 'moon'
  | 'key'
  | 'logout'
  | 'gear'
  | 'sound'
  | 'sound-off'
  | 'music'
  | 'palette'
  | 'share'
  | 'chart'
  | 'vibrate'
  | 'menu';

type Props = {
  name: IconName;
  size?: number;
  /** Any CSS colour; defaults to the text colour around it. */
  color?: string;
  strokeWidth?: number;
  className?: string;
};

/**
 * One line weight across the app, matched to the text beside it: the stroke is
 * set in screen pixels (about 1.5 px on small icons, 1.85 px on big ones) rather
 * than per icon. A `strokeWidth` of 2.6 or more asks for the bold weight (ticks,
 * emphasis); anything in the usual 1.9–2.5 band gets the regular one.
 */
function lineWeight(size: number, requested: number | undefined): number {
  const regular = (24 * Math.min(1.85, Math.max(1.5, 1.1 + size * 0.03))) / size;
  if (requested == null) return regular;
  if (requested < 1.85) return requested;
  return requested >= 2.6 ? regular * 1.2 : regular;
}

export function Icon({ name, size = 22, color = 'currentColor', strokeWidth, className }: Props) {
  const common = {
    stroke: color,
    strokeWidth: lineWeight(size, strokeWidth),
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={{ flexShrink: 0 }}>
      {name === 'menu' && <path d="M4 7h16M4 12h16M4 17h16" {...common} />}
      {name === 'home' && (
        <>
          <path d="M3 10.5 12 3l9 7.5" {...common} />
          <path d="M5.5 9.3V20h13V9.3" {...common} />
        </>
      )}
      {name === 'target' && (
        <>
          <circle cx="12" cy="12" r="8.5" {...common} />
          <circle cx="12" cy="12" r="4.5" {...common} />
          <circle cx="12" cy="12" r="1" fill={color} stroke="none" />
        </>
      )}
      {name === 'bolt' && <path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13l1-8Z" {...common} />}
      {name === 'rocket' && (
        <>
          <path d="M12 2c3.5 2.5 5.5 6.5 5.5 11l-2.5 3h-6l-2.5-3C6.5 8.5 8.5 4.5 12 2Z" {...common} />
          <path d="M9 19c0 1.5 1.3 3 3 3s3-1.5 3-3" {...common} />
          <circle cx="12" cy="10" r="2" {...common} />
        </>
      )}
      {name === 'trophy' && (
        <>
          <path d="M7 4h10v5.5a5 5 0 0 1-10 0V4Z" {...common} />
          <path d="M7 6H4.2v1.8A3.2 3.2 0 0 0 7 11" {...common} />
          <path d="M17 6h2.8v1.8A3.2 3.2 0 0 1 17 11" {...common} />
          <path d="M12 14.5V18M8.5 21h7" {...common} />
        </>
      )}
      {name === 'user' && (
        <>
          <circle cx="12" cy="8" r="3.8" {...common} />
          <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" {...common} />
        </>
      )}
      {name === 'flame' && (
        <path
          d="M12 2.5c.5 3.5 3 4.5 4.2 6.8a6 6 0 1 1-10.4 0C7.6 6.6 9.5 6 10 3.8c1.3.9 1.8 2 2 3.2.8-1.4.5-3 0-4.5Z"
          {...common}
        />
      )}
      {name === 'coin' && (
        <>
          <circle cx="12" cy="12" r="8.5" {...common} />
          <circle cx="12" cy="12" r="4.2" {...common} />
        </>
      )}
      {name === 'check' && <path d="M4.5 12.5 9.5 17.5 19.5 6.5" {...common} />}
      {name === 'x' && <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" {...common} />}
      {name === 'clock' && (
        <>
          <circle cx="12" cy="12" r="8.5" {...common} />
          <path d="M12 7.2V12l3.2 2" {...common} />
        </>
      )}
      {name === 'lock' && (
        <>
          <path d="M5.8 10.8h12.4v9.4H5.8z" {...common} />
          <path d="M8.6 10.8V7.8a3.4 3.4 0 0 1 6.8 0v3" {...common} />
        </>
      )}
      {name === 'star' && (
        <path
          d="M12 3.2l2.6 5.5 6 .85-4.35 4.15 1.05 5.95L12 16.8l-5.3 2.85 1.05-5.95L3.4 9.55l6-.85L12 3.2Z"
          {...common}
        />
      )}
      {name === 'chevron-right' && <path d="M9.5 5.5l6.5 6.5-6.5 6.5" {...common} />}
      {name === 'chevron-left' && <path d="M14.5 5.5L8 12l6.5 6.5" {...common} />}
      {name === 'chevron-down' && <path d="M5.5 9.5 12 16l6.5-6.5" {...common} />}
      {name === 'rank' && (
        <>
          <path d="M5 18l7-6.5 7 6.5" {...common} />
          <path d="M5 11.5L12 5l7 6.5" {...common} />
        </>
      )}
      {name === 'book' && (
        <>
          <path d="M4.5 5.2A2.2 2.2 0 0 1 6.7 3H19v15.5H6.7a2.2 2.2 0 0 0-2.2 2.2Z" {...common} />
          <path d="M19 3v18" {...common} />
        </>
      )}
      {name === 'calendar' && (
        <>
          <path d="M4 6.5h16v14H4z" {...common} />
          <path d="M4 11h16M8.5 3.5v5M15.5 3.5v5" {...common} />
        </>
      )}
      {name === 'refresh' && (
        <>
          <path d="M20 12a8 8 0 1 1-2.4-5.7" {...common} />
          <path d="M20.5 3.5v5h-5" {...common} />
        </>
      )}
      {name === 'plus' && <path d="M12 5.5v13M5.5 12h13" {...common} />}
      {name === 'leaf' && (
        <>
          <path d="M4 20.5C3.5 12 9.5 5 20.5 3.5 21 14 14.5 20.5 4 20.5Z" {...common} />
          <path d="M4.5 20C8 15.5 12 12.5 16.5 10.5" {...common} />
        </>
      )}
      {name === 'layers' && (
        <>
          <path d="M12 3l8.5 4.6L12 12.2 3.5 7.6 12 3Z" {...common} />
          <path d="M3.5 12.5 12 17l8.5-4.5" {...common} />
          <path d="M3.5 16.8 12 21.3l8.5-4.5" {...common} />
        </>
      )}
      {name === 'shield' && (
        <>
          <path d="M12 3l7.5 3v6c0 4.7-3.2 7.9-7.5 9.4C7.7 19.9 4.5 16.7 4.5 12V6L12 3Z" {...common} />
          <path d="M9 12l2.2 2.2L15.5 10" {...common} />
        </>
      )}
      {name === 'sun' && (
        <>
          <circle cx="12" cy="12" r="4" {...common} />
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" {...common} />
        </>
      )}
      {name === 'moon' && <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" {...common} />}
      {name === 'key' && (
        <>
          <circle cx="8" cy="15" r="4.5" {...common} />
          <path d="M11.2 11.8 20 3M16.5 6.5l2.5 2.5M14 9l2 2" {...common} />
        </>
      )}
      {name === 'logout' && (
        <>
          <path d="M14 4.5H6.5v15H14" {...common} />
          <path d="M10.5 12H21M17.5 8.5 21 12l-3.5 3.5" {...common} />
        </>
      )}
      {name === 'gear' && (
        // A cog wheel: eight teeth around a hole (the old rays-around-a-ring read as a sun).
        <>
          <path
            d="M10.34 4.79L10.58 1.90L13.42 1.90L13.66 4.79L15.92 5.72L18.14 3.85L20.15 5.86L18.28 8.08L19.21 10.34L22.10 10.58L22.10 13.42L19.21 13.66L18.28 15.92L20.15 18.14L18.14 20.15L15.92 18.28L13.66 19.21L13.42 22.10L10.58 22.10L10.34 19.21L8.08 18.28L5.86 20.15L3.85 18.14L5.72 15.92L4.79 13.66L1.90 13.42L1.90 10.58L4.79 10.34L5.72 8.08L3.85 5.86L5.86 3.85L8.08 5.72Z"
            {...common}
          />
          <circle cx="12" cy="12" r="3.3" {...common} />
        </>
      )}
      {name === 'sound' && (
        <>
          <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" {...common} />
          <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a7.8 7.8 0 0 1 0 11" {...common} />
        </>
      )}
      {name === 'sound-off' && (
        <>
          <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" {...common} />
          <path d="M16 9.5l5 5M21 9.5l-5 5" {...common} />
        </>
      )}
      {name === 'music' && (
        <>
          <path d="M9 18V6l10-2v12" {...common} />
          <circle cx="6.5" cy="18" r="2.5" {...common} />
          <circle cx="16.5" cy="16" r="2.5" {...common} />
        </>
      )}
      {name === 'palette' && (
        <>
          <path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2a1.7 1.7 0 0 1 1.3-2.9h2a4.4 4.4 0 0 0 4.4-4.4c0-3.9-4-6.8-9-6.8Z" {...common} />
          <circle cx="7.6" cy="12" r="1.15" fill={color} stroke="none" />
          <circle cx="9.7" cy="7.8" r="1.15" fill={color} stroke="none" />
          <circle cx="14.4" cy="7.8" r="1.15" fill={color} stroke="none" />
        </>
      )}
      {name === 'share' && (
        <>
          <path d="M12 14.5V3.5" {...common} />
          <path d="M8 7.2 12 3.2l4 4" {...common} />
          <path d="M8.5 11H6v9.5h12V11h-2.5" {...common} />
        </>
      )}
      {name === 'chart' && (
        <>
          <path d="M3.5 20.5h17" {...common} />
          <path d="M6.5 20.5v-7M12 20.5v-13M17.5 20.5v-9" {...common} />
        </>
      )}
      {name === 'bag' && (
        <>
          <path d="M5.5 7.5h13l-1.2 13H6.7l-1.2-13Z" {...common} />
          <path d="M9 7.5v-2a3 3 0 0 1 6 0v2" {...common} />
        </>
      )}
      {name === 'trending' && (
        <>
          <path d="M3.5 17.5 9.5 11l4 4 7-7.5" {...common} />
          <path d="M15 7.5h5.5V13" {...common} />
        </>
      )}
      {name === 'eye' && (
        <>
          <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" {...common} />
          <circle cx="12" cy="12" r="3" {...common} />
        </>
      )}
      {name === 'eye-off' && (
        <>
          <path d="M9.9 5.8A9.7 9.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.6 3.4M6.5 7.6A16.5 16.5 0 0 0 2.5 12S6 18.5 12 18.5a9.3 9.3 0 0 0 4.4-1.1" {...common} />
          <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3.5 3.5l17 17" {...common} />
        </>
      )}
      {name === 'ring' && (
        <>
          <circle cx="12" cy="12" r="8.5" {...common} opacity={0.35} />
          <path d="M12 3.5a8.5 8.5 0 1 1 -8.5 8.5" {...common} />
        </>
      )}
      {name === 'gem' && (
        <>
          <path d="M7 4.5h10l3.5 4.8L12 20 3.5 9.3 7 4.5Z" {...common} />
          <path d="M3.5 9.3h17M9.5 4.5 8.4 9.3 12 20l3.6-10.7-1.1-4.8" {...common} />
        </>
      )}
      {name === 'stopwatch' && (
        <>
          <circle cx="12" cy="13.5" r="7.5" {...common} />
          <path d="M12 13.5V9.6M10 2.8h4M12 2.8V6M18.3 6.6l1.4-1.4" {...common} />
        </>
      )}
      {name === 'path' && (
        <>
          <circle cx="5" cy="17" r="2.2" {...common} />
          <circle cx="12" cy="7" r="2.2" {...common} />
          <circle cx="19" cy="15" r="2.2" {...common} />
          <path d="M6.3 15.2 10.7 8.8M13.6 8.6l4 4.6" {...common} />
        </>
      )}
      {name === 'medal' && (
        <>
          <path d="M8 3h3l1 5M16 3h-3l-1 5" {...common} />
          <circle cx="12" cy="14.5" r="6" {...common} />
          <path d="m12 11.6.9 1.9 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3.9-1.9Z" {...common} />
        </>
      )}
      {name === 'mail' && (
        <>
          <path d="M3.5 6.5h17v11h-17z" {...common} />
          <path d="m4 7 8 6.5L20 7" {...common} />
        </>
      )}
      {name === 'cloud' && (
        <path d="M7 18.5h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.2 4.7 4.7 0 0 0 7 18.5Z" {...common} />
      )}
      {name === 'weight' && (
        <>
          <path d="M8.6 10.2V7.6a3.4 3.4 0 0 1 6.8 0v2.6" {...common} />
          <circle cx="12" cy="15.2" r="5.8" {...common} />
        </>
      )}
      {name === 'info' && (
        <>
          <circle cx="12" cy="12" r="8.5" {...common} />
          <path d="M12 11v5.5" {...common} />
          <circle cx="12" cy="7.9" r="1" fill={color} stroke="none" />
        </>
      )}
      {name === 'vibrate' && (
        <>
          <path d="M9 3.5h6a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H9A1.5 1.5 0 0 1 7.5 19V5A1.5 1.5 0 0 1 9 3.5Z" {...common} />
          <path d="M4 9v6M20 9v6" {...common} />
        </>
      )}
    </svg>
  );
}
