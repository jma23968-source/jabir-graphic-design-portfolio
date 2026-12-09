import React from 'react';
import { Aperture, Film, Image, LayoutGrid, PenTool } from 'lucide-react';

const designTools = [
  { name: 'Photoshop', Icon: Image },
  { name: 'Illustrator', Icon: PenTool },
  { name: 'Lightroom', Icon: Aperture },
  { name: 'After Effects', Icon: Film },
  { name: 'Canva', Icon: LayoutGrid },
];

/** Small, editable tool labels with generic Lucide symbols rather than invented app marks. */
export const HeroToolOrbit: React.FC = () => (
  <ul className="hero-tool-orbit" aria-label="Design software">
    {designTools.map(({ name, Icon }) => (
      <li className="hero-tool-chip" key={name}>
        <span className="hero-tool-icon" aria-hidden="true">
          <Icon size={18} strokeWidth={1.55} />
        </span>
        <span className="hero-tool-name">{name}</span>
      </li>
    ))}
  </ul>
);
