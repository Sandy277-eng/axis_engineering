import React from 'react';

/**
 * Bottom-anchored monochrome Detron rotary table faceplate watermark
 * that fades smoothly upward so there is no visible top image edge.
 */
export default function DetronWatermark({
  opacity = 0.13,
  position = 'bottom center',
  scale = 1.04
}) {
  const fadeMask =
    'linear-gradient(to top, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.72) 45%, rgba(0, 0, 0, 0) 100%)';

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 'min(520px, 100%)',
        backgroundImage: 'url("/images/detron.jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: position,
        backgroundRepeat: 'no-repeat',
        opacity,
        filter: 'grayscale(100%) contrast(1.08) brightness(1.16)',
        transform: `scale(${scale})`,
        transformOrigin: 'bottom center',
        maskImage: fadeMask,
        WebkitMaskImage: fadeMask,
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  );
}
