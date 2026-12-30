import React from 'react';

interface NewYearAtmosphereProps {
  enabled: boolean;
}

interface FlakeSpec {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  drift: number;
  isStar: boolean;
}

const SNOWFLAKES: FlakeSpec[] = Array.from({ length: 30 }, (_, i) => {
  const seed = (i * 37 + 13) % 100;
  const seed2 = (i * 53 + 7) % 100;
  const isStar = i % 6 === 0;
  return {
    id: i,
    left: (i * 3.45 + (seed % 5)) % 98,
    size: isStar ? 10 + (seed % 6) : 3 + (seed % 5),
    duration: 11 + (seed2 % 14),
    delay: -((i * 1.9) % 20),
    opacity: isStar ? 0.34 : 0.28 + (seed % 32) / 100,
    drift: (i % 2 === 0 ? 1 : -1) * (12 + (seed2 % 24)),
    isStar,
  };
});

const GARLAND_COLORS = [
  '#F5C451', // warm gold
  '#EF5B6C', // cozy ruby
  '#45C486', // pine emerald
  '#7CC4FA', // soft winter ice
];

const GARLAND_BULBS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  color: GARLAND_COLORS[i % GARLAND_COLORS.length],
  delay: (i * 0.45) % 3.2,
  duration: 2.6 + (i % 4) * 0.55,
  drop: i % 2 === 0 ? 4 : 7,
}));

export const NewYearAtmosphere: React.FC<NewYearAtmosphereProps> = ({ enabled }) => {
  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {/* Subtle warm winter ambient tint along top corners */}
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-amber-400/10 dark:bg-amber-400/6 blur-3xl" />
      <div className="absolute -top-20 -right-24 w-80 h-80 rounded-full bg-sky-400/12 dark:bg-sky-400/8 blur-3xl" />

      {/* Delicate fairy-light garland across the very top edge */}
      <div className="fixed top-0 left-0 right-0 h-5 z-[6] flex items-start justify-around px-1">
        <div className="absolute top-[3px] left-0 right-0 h-px bg-zinc-400/25 dark:bg-zinc-600/35" />
        {GARLAND_BULBS.map((bulb) => (
          <div
            key={bulb.id}
            className="relative flex flex-col items-center shrink-0"
            style={{ marginTop: `${bulb.drop}px` }}
          >
            <span
              className="block w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full sako-bulb"
              style={{
                backgroundColor: bulb.color,
                boxShadow: `0 0 8px ${bulb.color}`,
                animationDelay: `${bulb.delay}s`,
                animationDuration: `${bulb.duration}s`,
              }}
            />
          </div>
        ))}
      </div>

      {/* Gentle falling snow */}
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className={`sako-snowflake absolute top-0 flex items-center justify-center select-none ${
            flake.isStar
              ? 'text-sky-500/45 dark:text-white/55'
              : 'rounded-full bg-sky-500/35 dark:bg-white/75'
          }`}
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            fontSize: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            ['--snow-drift' as string]: `${flake.drift}px`,
          }}
        >
          {flake.isStar ? '❄' : null}
        </span>
      ))}
    </div>
  );
};
