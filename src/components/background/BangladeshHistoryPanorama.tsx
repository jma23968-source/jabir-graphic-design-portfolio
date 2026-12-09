import React from 'react';

/** Decorative, soft-edged use of the supplied transparent Bangladesh heritage banner. */
export const BangladeshHistoryPanorama: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-[1] overflow-hidden select-none"
  >
    <div className="history-panorama-frame absolute left-1/2 bottom-0 max-w-none -translate-x-1/2">
      <img
        src="./images/bangladesh-heritage-history-watermark.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        loading="eager"
        decoding="async"
        fetchPriority="low"
        className="history-panorama-watermark block w-full h-auto"
      />
    </div>
  </div>
);
