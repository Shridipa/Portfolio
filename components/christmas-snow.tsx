'use client';

import { useMemo } from 'react';

const flakes = [
  { left: '4%', delay: '0s', duration: '17s', size: '13px', drift: '18px' },
  { left: '13%', delay: '-8s', duration: '21s', size: '10px', drift: '-12px' },
  { left: '24%', delay: '-3s', duration: '19s', size: '15px', drift: '22px' },
  { left: '36%', delay: '-13s', duration: '23s', size: '11px', drift: '-18px' },
  { left: '48%', delay: '-5s', duration: '18s', size: '14px', drift: '14px' },
  { left: '59%', delay: '-10s', duration: '22s', size: '10px', drift: '-20px' },
  { left: '71%', delay: '-2s', duration: '20s', size: '15px', drift: '16px' },
  { left: '83%', delay: '-15s', duration: '24s', size: '11px', drift: '-14px' },
  { left: '94%', delay: '-7s', duration: '19s', size: '13px', drift: '20px' },
];

export function ChristmasSnow() {
  const particles = useMemo(() => flakes, []);
  return (
    <div aria-hidden="true" className="christmas-snow pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {particles.map((flake, index) => (
        <span key={index} className="snowflake" style={{ left: flake.left, animationDelay: flake.delay, animationDuration: flake.duration, fontSize: flake.size, ['--snow-drift' as string]: flake.drift }}>❄</span>
      ))}
    </div>
  );
}
