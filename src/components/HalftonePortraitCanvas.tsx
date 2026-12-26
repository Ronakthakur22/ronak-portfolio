import { PROFILE } from '../data/profile'
import type { ThemeMode } from '../hooks/useTheme'

interface HalftonePortraitCanvasProps {
  theme: ThemeMode
}

/**
 * Displays Ronak's real portrait photo crisply and clearly in both Dark Noir
 * and Light Warm Paper themes, with subtle warm copper rim glow and soft edge framing.
 */
export function HalftonePortraitCanvas({ theme }: HalftonePortraitCanvasProps) {
  const isLight = theme === 'light'

  return (
    <div className="relative flex items-center justify-center">
      {/* Subtle warm copper ambient glow behind right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full blur-2xl"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 65% 35%, rgba(200, 75, 23, 0.2), rgba(200, 75, 23, 0.04) 48%, transparent 72%)'
            : 'radial-gradient(circle at 65% 35%, rgba(255, 140, 89, 0.28), rgba(255, 120, 60, 0.06) 48%, transparent 72%)',
        }}
      />

      {isLight ? (
        /* Light theme: crisp gallery-framed real photo with subtle warm border */
        <div
          className="relative h-[250px] w-[250px] overflow-hidden rounded-[32px] p-1.5 sm:h-[305px] sm:w-[305px] lg:h-[325px] lg:w-[325px]"
          style={{
            background: '#ffffff',
            border: '1px solid rgba(17, 17, 16, 0.14)',
            boxShadow: '0 22px 50px -18px rgba(17, 17, 16, 0.22)',
          }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-black">
            <img
              src={PROFILE.photoPath}
              alt={`${PROFILE.name} — portrait`}
              className="h-full w-full origin-[50%_10%] scale-[1.18] object-cover object-top"
              style={{ filter: 'contrast(1.04) saturate(0.95)' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14"
              style={{
                background: 'linear-gradient(to top, rgba(0,0,0,0.45), transparent)',
              }}
            />
          </div>
        </div>
      ) : (
        /* Dark theme: seamless studio blend dissolving black backdrop into obsidian #030303 */
        <div className="relative h-[250px] w-[250px] overflow-hidden rounded-full sm:h-[305px] sm:w-[305px] lg:h-[325px] lg:w-[325px]">
          <img
            src={PROFILE.photoPath}
            alt={`${PROFILE.name} — portrait`}
            className="h-full w-full origin-[50%_10%] scale-[1.16] object-cover object-top"
            style={{
              filter: 'grayscale(0.22) contrast(1.08) brightness(1.04)',
              maskImage:
                'radial-gradient(ellipse 72% 76% at 50% 42%, black 58%, rgba(0,0,0,0.78) 76%, transparent 99%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 72% 76% at 50% 42%, black 58%, rgba(0,0,0,0.78) 76%, transparent 99%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
            style={{
              background: 'linear-gradient(to top, #030303 6%, rgba(3,3,3,0.4) 52%, transparent)',
            }}
          />
        </div>
      )}
    </div>
  )
}
