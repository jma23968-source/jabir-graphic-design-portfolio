import React from 'react';
const designTools = [
  { label: 'Photoshop', name: 'Adobe Photoshop' },
  { label: 'Illustrator', name: 'Adobe Illustrator' },
  { label: 'Lightroom', name: 'Adobe Lightroom' },
  { label: 'After Effects', name: 'Adobe After Effects' },
  { label: 'Canva', name: 'Canva' },
];

/** Dimensional software nameplates; keeps product names clear without imitating logos. */
export const HeroToolOrbit: React.FC = () => (
  <ul className="hero-tool-orbit" aria-label="Design software">
    {designTools.map(({ label, name }, index) => (
      <li className="hero-tool-chip" key={name} aria-label={name}>
        <span className="hero-tool-index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="hero-tool-name" aria-hidden="true">{label}</span>
      </li>
    ))}
  </ul>
);
