// components/Avatar.js
import { AVATAR_TYPES } from '../lib/store';

const OUTFIT_OVERLAYS = {
  chef: '👨‍🍳',
  casual: '👕',
  astronaut: '🧑‍🚀',
  wizard: '🧙',
  none: '',
};

export default function Avatar({ avatar, size = 'md', name = '', className = '' }) {
  const sizeMap = {
    xs: { outer: 32, font: 14 },
    sm: { outer: 48, font: 20 },
    md: { outer: 64, font: 28 },
    lg: { outer: 88, font: 40 },
    xl: { outer: 120, font: 56 },
  };
  const { outer, font } = sizeMap[size] || sizeMap.md;

  if (!avatar) {
    return (
      <div
        className={`flex items-center justify-center rounded-full bg-gray-100 font-bold text-gray-400 flex-shrink-0 ${className}`}
        style={{ width: outer, height: outer, fontSize: font * 0.5 }}
      >
        {name ? name.charAt(0).toUpperCase() : '?'}
      </div>
    );
  }

  const avatarType = AVATAR_TYPES.find(a => a.id === avatar.type);
  const emoji = avatarType?.emoji || '🐱';

  return (
    <div
      className={`flex items-center justify-center rounded-full flex-shrink-0 relative ${className}`}
      style={{
        width: outer,
        height: outer,
        backgroundColor: avatar.color || '#7fad8a',
        border: '3px solid white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}
    >
      <span style={{ fontSize: font }}>{emoji}</span>
      {avatar.outfit && avatar.outfit !== 'none' && (
        <span
          style={{
            position: 'absolute',
            bottom: -4,
            right: -4,
            fontSize: outer * 0.25,
            background: 'white',
            borderRadius: '50%',
            padding: 2,
            lineHeight: 1,
          }}
        >
          {OUTFIT_OVERLAYS[avatar.outfit] || ''}
        </span>
      )}
    </div>
  );
}
