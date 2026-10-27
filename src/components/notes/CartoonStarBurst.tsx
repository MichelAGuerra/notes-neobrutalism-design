import React from 'react';

export interface CartoonStarBurstProps {
  containerRef?: React.RefObject<HTMLDivElement | null>;
}

export const CartoonStarBurst: React.FC<CartoonStarBurstProps> = ({ containerRef }) => {
  // Pre-configured cartoon particles with vivid neubrutalist colors and black outlines
  const particles = [
    // 4-point large yellow star
    {
      id: 1,
      svg: (
        <svg viewBox="0 0 24 24" className="w-9 h-9 drop-shadow-[2px_2px_0px_#000]">
          <path
            d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
            fill="#FFDE59"
            stroke="#000000"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    // 5-point bubblegum pink star
    {
      id: 2,
      svg: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 drop-shadow-[2px_2px_0px_#000]">
          <polygon
            points="12,2 15,8.5 22,9.3 17,14 18.5,21 12,17.5 5.5,21 7,14 2,9.3 9,8.5"
            fill="#FF91A4"
            stroke="#000000"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    // 4-point sky cyan star
    {
      id: 3,
      svg: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 drop-shadow-[2px_2px_0px_#000]">
          <path
            d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
            fill="#70D6FF"
            stroke="#000000"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    // 5-point lime green star
    {
      id: 4,
      svg: (
        <svg viewBox="0 0 24 24" className="w-7 h-7 drop-shadow-[2px_2px_0px_#000]">
          <polygon
            points="12,2 15,8.5 22,9.3 17,14 18.5,21 12,17.5 5.5,21 7,14 2,9.3 9,8.5"
            fill="#8AC926"
            stroke="#000000"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    // 4-point mango orange star
    {
      id: 5,
      svg: (
        <svg viewBox="0 0 24 24" className="w-9 h-9 drop-shadow-[2px_2px_0px_#000]">
          <path
            d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
            fill="#FF9F1C"
            stroke="#000000"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    // 5-point pastel purple star
    {
      id: 6,
      svg: (
        <svg viewBox="0 0 24 24" className="w-8 h-8 drop-shadow-[2px_2px_0px_#000]">
          <polygon
            points="12,2 15,8.5 22,9.3 17,14 18.5,21 12,17.5 5.5,21 7,14 2,9.3 9,8.5"
            fill="#C77DFF"
            stroke="#000000"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    // Comic Sparkle 1
    {
      id: 7,
      svg: (
        <svg viewBox="0 0 24 24" className="w-6 h-6 drop-shadow-[1px_1px_0px_#000]">
          <circle cx="12" cy="12" r="6" fill="#FFDE59" stroke="#000000" strokeWidth="2.5" />
        </svg>
      ),
    },
    // Comic Smoke Puff 1
    {
      id: 8,
      svg: (
        <div className="w-6 h-6 rounded-full bg-white border-3 border-black shadow-[2px_2px_0px_0px_#000]" />
      ),
    },
    // Comic Smoke Puff 2
    {
      id: 9,
      svg: (
        <div className="w-5 h-5 rounded-full bg-yellow-100 border-2 border-black shadow-[1px_1px_0px_0px_#000]" />
      ),
    },
  ];

  return (
    <div
      ref={containerRef}
      className="cartoon-stars-container absolute inset-0 pointer-events-none flex items-center justify-center overflow-visible z-40"
    >
      {particles.map((p) => (
        <div
          key={p.id}
          className="cartoon-star-particle absolute transform -translate-x-1/2 -translate-y-1/2 select-none"
          style={{ willChange: 'transform, opacity' }}
        >
          {p.svg}
        </div>
      ))}
    </div>
  );
};
