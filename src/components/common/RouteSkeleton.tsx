import React from 'react';

interface RouteSkeletonProps {
  type?: 'notes' | 'calendar' | 'folders' | 'settings';
  message?: string;
  showHeaderMock?: boolean;
}

export const RouteSkeleton: React.FC<RouteSkeletonProps> = ({ 
  type = 'notes',
  message,
  showHeaderMock = false
}) => {
  const cardColors = [
    'bg-[#FFF2B2]', // Canary pale
    'bg-[#FFD4DC]', // Pink pale
    'bg-[#C6EFFF]', // Cyan pale
    'bg-[#DCF3B5]', // Green pale
    'bg-[#EAD0FF]', // Purple pale
    'bg-[#FFE0B8]', // Orange pale
  ];

  return (
    <div className="w-full animate-pulse" aria-busy="true" aria-label="Carregando conteúdo da rota...">
      {/* HEADER SKELETON - Only when standalone/full-page */}
      {showHeaderMock && (
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-7">
          <div>
            <div className="flex items-center space-x-3 flex-wrap gap-y-2">
              <div className="h-9 w-40 bg-black/80 rounded-2xl border-3 border-black shadow-[2px_2px_0px_0px_#FFDE59]"></div>
              <div className="h-6 w-28 bg-[#70D6FF] rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000]"></div>
              <div className="h-6 w-24 bg-[#8AC926] rounded-xl border-2 border-black shadow-[1px_1px_0px_0px_#000]"></div>
            </div>
            <div className="h-4 w-60 bg-gray-300 rounded-lg mt-2 border border-black/20"></div>
          </div>

          <div className="flex items-center space-x-2.5 flex-wrap">
            <div className="h-11 w-full md:w-64 bg-white rounded-2xl border-3 border-black shadow-[3px_3px_0px_0px_#000]"></div>
            <div className="h-9 w-24 bg-white rounded-xl border-3 border-black shadow-[2px_2px_0px_0px_#000]"></div>
            <div className="h-9 w-9 bg-[#FF91A4] rounded-xl border-3 border-black shadow-[2px_2px_0px_0px_#000]"></div>
          </div>
        </div>
      )}

      {message && (
        <div className="mb-6 p-3 bg-white border-3 border-black rounded-2xl shadow-[3px_3px_0px_0px_#000] inline-flex items-center space-x-2 font-black text-xs uppercase">
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 border border-black animate-ping"></span>
          <span>{message}</span>
        </div>
      )}

      {/* CALENDAR SKELETON */}
      {type === 'calendar' ? (
        <div className="space-y-6">
          <div className="bg-white border-4 border-black rounded-3xl p-6 shadow-[6px_6px_0px_0px_#000]">
            <div className="flex justify-between items-center mb-6">
              <div className="h-8 w-44 bg-gray-300 rounded-xl border-2 border-black"></div>
              <div className="flex space-x-2">
                <div className="h-8 w-8 bg-[#FFDE59] rounded-xl border-2 border-black"></div>
                <div className="h-8 w-8 bg-[#70D6FF] rounded-xl border-2 border-black"></div>
              </div>
            </div>
            {/* Grid Days */}
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 35 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`h-24 rounded-2xl border-2 border-black p-2 flex flex-col justify-between shadow-[2px_2px_0px_0px_#000] ${
                    i % 5 === 0 ? 'bg-[#FFF2B2]' : i % 3 === 0 ? 'bg-[#C6EFFF]' : 'bg-gray-50'
                  }`}
                >
                  <div className="h-4 w-6 bg-black/20 rounded-md"></div>
                  {i % 4 === 0 && (
                    <div className="h-5 w-full bg-black/70 rounded-md"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : type === 'settings' ? (
        /* SETTINGS SKELETON */
        <div className="max-w-2xl bg-white border-4 border-black rounded-3xl p-8 shadow-[6px_6px_0px_0px_#000] space-y-6">
          <div className="h-8 w-48 bg-black rounded-xl border-2 border-black"></div>
          <div className="space-y-4">
            <div className="h-16 bg-gray-100 rounded-2xl border-3 border-black p-4 flex justify-between items-center">
              <div className="h-5 w-32 bg-gray-300 rounded"></div>
              <div className="h-8 w-24 bg-[#70D6FF] rounded-xl border-2 border-black"></div>
            </div>
            <div className="h-16 bg-gray-100 rounded-2xl border-3 border-black p-4 flex justify-between items-center">
              <div className="h-5 w-36 bg-gray-300 rounded"></div>
              <div className="h-8 w-24 bg-[#FFDE59] rounded-xl border-2 border-black"></div>
            </div>
            <div className="h-16 bg-gray-100 rounded-2xl border-3 border-black p-4 flex justify-between items-center">
              <div className="h-5 w-40 bg-gray-300 rounded"></div>
              <div className="h-6 w-12 bg-[#8AC926] rounded-full border-2 border-black"></div>
            </div>
          </div>
        </div>
      ) : (
        /* NOTES GRID SKELETON */
        <div className="space-y-6">
          {/* FOLDERS STRIP SKELETON */}
          {type === 'folders' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
              {[0, 1, 2, 3].map((idx) => (
                <div 
                  key={idx}
                  className={`p-4 rounded-3xl border-4 border-black ${cardColors[idx % cardColors.length]} shadow-[4px_4px_0px_0px_#000] h-28 flex flex-col justify-between`}
                >
                  <div className="w-8 h-8 rounded-xl bg-white border-2 border-black"></div>
                  <div className="h-5 w-24 bg-black/40 rounded-lg"></div>
                </div>
              ))}
            </div>
          )}

          {/* Section title & Filter skeleton */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="h-7 w-32 bg-black rounded-xl"></div>
              <div className="h-5 w-8 bg-[#FFDE59] rounded-md border border-black"></div>
            </div>
            <div className="h-9 w-48 bg-white rounded-2xl border-2 border-black shadow-[2px_2px_0px_0px_#000]"></div>
          </div>

          {/* CARDS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {/* Add note placeholder card */}
            <div className="p-6 rounded-3xl border-4 border-dashed border-black/40 bg-white/40 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] min-h-[220px] flex flex-col items-center justify-center">
              <div className="w-12 h-12 bg-gray-200 border-3 border-black/30 rounded-2xl mb-3"></div>
              <div className="h-5 w-24 bg-gray-300 rounded-md"></div>
            </div>

            {/* Skeleton Note Cards */}
            {Array.from({ length: 7 }).map((_, idx) => {
              const colorBg = cardColors[idx % cardColors.length];
              return (
                <div
                  key={idx}
                  className={`p-5 rounded-3xl border-4 border-black ${colorBg} shadow-[5px_5px_0px_0px_#000] min-h-[220px] flex flex-col justify-between relative`}
                >
                  {/* Pushpin sticker mock */}
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-red-400 border-2 border-black shadow-[1px_2px_0px_0px_#000]"></div>

                  {/* Card Header Mock */}
                  <div>
                    <div className="flex justify-between items-start mb-3 pt-1">
                      <div className="h-4 w-20 bg-black/20 rounded-md"></div>
                      <div className="w-7 h-7 bg-white/80 rounded-xl border-2 border-black/50"></div>
                    </div>

                    {/* Title lines */}
                    <div className="h-5 w-5/6 bg-black/70 rounded-lg mb-2"></div>
                    <div className="h-4 w-3/5 bg-black/50 rounded-lg mb-4"></div>

                    {/* Content lines */}
                    <div className="space-y-1.5 mb-4">
                      <div className="h-3 w-full bg-black/20 rounded"></div>
                      <div className="h-3 w-11/12 bg-black/20 rounded"></div>
                      <div className="h-3 w-4/6 bg-black/15 rounded"></div>
                    </div>
                  </div>

                  {/* Card Footer Mock */}
                  <div className="pt-3 border-t-2 border-black/15 flex items-center justify-between">
                    <div className="h-4 w-16 bg-white/70 rounded-md border border-black/30"></div>
                    <div className="flex space-x-1.5">
                      <div className="w-6 h-6 bg-white rounded-lg border border-black"></div>
                      <div className="w-6 h-6 bg-white rounded-lg border border-black"></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
