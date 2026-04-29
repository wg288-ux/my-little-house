// components/ConfettiCelebration.js
import { useEffect, useState } from 'react';

const COLORS = ['#7fad8a', '#f9da74', '#f5c4a8', '#b8dff0', '#c9b8f0', '#d4856a'];

export default function ConfettiCelebration({ show, onDone }) {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (show) {
      const newPieces = Array.from({ length: 24 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 6 + Math.random() * 8,
        delay: Math.random() * 0.4,
        duration: 0.8 + Math.random() * 0.6,
      }));
      setPieces(newPieces);
      const timer = setTimeout(() => {
        setPieces([]);
        onDone?.();
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [show]);

  if (!show && pieces.length === 0) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 200, overflow: 'hidden' }}>
      {pieces.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: -10,
            width: p.size,
            height: p.size,
            background: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            animation: `confetti-fall ${p.duration}s ${p.delay}s ease-in forwards`,
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          className="animate-pop-in"
          style={{
            background: 'white',
            borderRadius: 24,
            padding: '20px 32px',
            textAlign: 'center',
            boxShadow: '0 8px 40px rgba(0,0,0,0.15)',
            border: '3px solid #7fad8a',
          }}
        >
          <div style={{ fontSize: 48 }}>🎉</div>
          <p style={{ fontFamily: 'Fredoka One, cursive', fontSize: 20, color: '#5a8a67', margin: '8px 0 4px' }}>
            Task Complete!
          </p>
          <p style={{ fontSize: 14, color: '#8a9e8c', margin: 0 }}>Credits earned!</p>
        </div>
      </div>
    </div>
  );
}
