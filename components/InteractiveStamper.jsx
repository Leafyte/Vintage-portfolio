'use client';

import { useState, useEffect } from 'react';
import { playStampSound } from '@/lib/sound';
import { getStampState, updateStampState, subscribeStampState } from '@/lib/stampState';

export default function InteractiveStamper() {
  const [stampData, setStampData] = useState(getStampState);

  useEffect(() => {
    setStampData(getStampState());
    const unsub = subscribeStampState((next) => {
      setStampData({ ...next });
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!stampData.isStampMode) return;

    const handlePageClick = (e) => {
      // Don't place a stamp if clicking inside the sidebar, buttons, links, or inputs
      if (
        e.target.closest('aside') ||
        e.target.closest('nav') ||
        e.target.closest('button') ||
        e.target.closest('a') ||
        e.target.closest('input')
      ) {
        return;
      }

      playStampSound();

      const newStamp = {
        id: Date.now(),
        x: e.pageX,
        y: e.pageY,
        type: stampData.selectedStamp,
        rotation: (Math.random() - 0.5) * 16,
      };

      updateStampState({
        stamps: [...stampData.stamps.slice(-14), newStamp],
      });
    };

    window.addEventListener('click', handlePageClick);
    return () => window.removeEventListener('click', handlePageClick);
  }, [stampData.isStampMode, stampData.selectedStamp, stampData.stamps]);

  return (
    <>
      {/* Placed Interactive Stamps rendered across the Folio */}
      {stampData.stamps.map((s) => (
        <div
          key={s.id}
          className="absolute pointer-events-none select-none z-30 transition-transform duration-200 animate-in zoom-in-50"
          style={{
            left: s.x,
            top: s.y,
            transform: `translate(-50%, -50%) rotate(${s.rotation}deg)`,
          }}
        >
          <div
            className="w-24 h-24 rounded-full border-2 border-dashed flex flex-col items-center justify-center p-2 text-center shadow-sm"
            style={{
              borderColor: s.type.color,
              color: s.type.color,
              backgroundColor: 'rgba(243, 235, 221, 0.45)',
              backdropFilter: 'blur(1px)',
            }}
          >
            <div className="w-20 h-20 rounded-full border border-current flex flex-col items-center justify-center p-1">
              <span className="font-poster text-[0.62rem] font-black uppercase tracking-widest leading-none">
                {s.type.text}
              </span>
              <span className="text-[0.68rem] my-0.5">✦</span>
              <span className="font-mono text-[0.52rem] uppercase tracking-wider leading-none">
                {s.type.sub}
              </span>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
