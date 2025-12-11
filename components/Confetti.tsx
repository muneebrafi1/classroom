import React, { useEffect, useState } from 'react';

interface ConfettiProps {
  active: boolean;
}

const Confetti: React.FC<ConfettiProps> = ({ active }) => {
  const [particles, setParticles] = useState<number[]>([]);

  useEffect(() => {
    if (active) {
      setParticles(Array.from({ length: 30 }, (_, i) => i));
      const timer = setTimeout(() => setParticles([]), 1000); // Clear after animation
      return () => clearTimeout(timer);
    }
  }, [active]);

  if (particles.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map((i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            backgroundColor: ['#FFD56B', '#A0E7E5', '#FFA8B6', '#D4B3FF'][i % 4],
            left: `${Math.random() * 100}%`,
            top: '50%',
            animation: `pop 0.5s ease-out forwards`,
            transform: `translate(${Math.random() * 100 - 50}px, ${Math.random() * -100}px)`
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;
