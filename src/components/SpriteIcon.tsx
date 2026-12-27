import { SPRITE_POSITIONS } from '../data/atlasData';

interface SpriteIconProps {
  itemKey?: string;
  size?: number;
  className?: string;
}

export function SpriteIcon({ itemKey, size = 24, className = '' }: SpriteIconProps) {
  if (!itemKey) return null;
  const pos = SPRITE_POSITIONS[itemKey];
  if (!pos) return null;

  return (
    <span
      className={`atlas-sprite inline-block rounded ${className}`}
      title={itemKey}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundSize: `${size * 7}px ${size * 6}px`,
        backgroundPosition: `-${pos.col * size}px -${pos.row * size}px`,
      }}
    />
  );
}
