import React from 'react';

/**
 * AuroraBackground — Peaceful nocturnal base layer for dark evergreen sections.
 * Dark-to-dark evergreen gradients (#102421 -> #18322E) with ultra-soft diffused
 * ambient fields moving over 32–38s cycles.
 */
export const AuroraBackground: React.FC = () => {
  return (
    <div
      className="aurora-background fixed inset-0 z-0 overflow-hidden pointer-events-none"
      style={{
        background:
          'linear-gradient(180deg, rgb(var(--brand-evergreen-night)) 0%, rgb(var(--brand-evergreen)) 50%, rgb(var(--brand-evergreen-deep)) 100%)',
      }}
      aria-hidden="true"
    >
      <div
        className="organic-shape organic-shape-evergreen"
        style={{ width: '62vw', height: '62vw', top: '-20%', left: '-14%' }}
      />
      <div
        className="organic-shape organic-shape-ivory-mist"
        style={{ width: '54vw', height: '54vw', bottom: '-18%', right: '-10%' }}
      />
    </div>
  );
};
