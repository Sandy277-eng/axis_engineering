import React from 'react';

/**
 * Monochrome Detron rotary table faceplate watermark for isolated white cards
 * (uses one seamless full-coverage layer with soft fade so no edges or tiles appear).
 */
export default function DetronWatermark({
  opacity = 0.13,
  position = 'center center',
  scale = 1.04,
  fullHeight = false
}) {
  const fadeMask = fullHeight
    ? 'radial-gradient(ellipse 95% 90% at 50% 50%, rgba(0, 0, 0, 1) 45%, rgba(0, 0, 0, 0.55) 85%, rgba(0, 0, 0, 0.25) 100%)'
    : 'linear-gradient(to top, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.72) 45%, rgba(0, 0, 0, 0) 100%)';

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        ...(fullHeight ? { top: 0, bottom: 0, height: '100%' } : { bottom: 0, height: 'min(520px, 100%)' }),
        backgroundImage: 'url("/images/detron.jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: position,
        backgroundRepeat: 'no-repeat',
        opacity,
        filter: 'grayscale(100%) contrast(1.08) brightness(1.16)',
        transform: `scale(${scale})`,
        transformOrigin: fullHeight ? 'center center' : 'bottom center',
        maskImage: fadeMask,
        WebkitMaskImage: fadeMask,
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  );
}
