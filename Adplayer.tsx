import React, { useEffect, useState } from 'react';

interface AdPlayerProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  url?: string;
  adDuration: number;
  onEnded: () => void;
  canSkip?: boolean;
}

export const AdPlayer: React.FC<AdPlayerProps> = ({ videoRef, url, adDuration, onEnded }) => {
  const [timeLeft, setTimeLeft] = useState(adDuration);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50">
      <div className="absolute top-5 right-5 bg-black/50 px-4 py-2 rounded-full text-white font-bold">
        โฆษณาจะจบใน: {timeLeft} วินาที
      </div>
      <video 
        ref={videoRef}
        src={url} 
        className="w-full h-full object-contain"
        autoPlay 
        muted={false}
        onEnded={onEnded}
      />
      <p className="mt-4 text-slate-400 text-sm">กรุณาดูโฆษณาให้จบเพื่อรับสิทธิ์</p>
    </div>
  );
};