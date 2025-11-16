
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { CarTaxiFront } from 'lucide-react';

interface PreloaderProps {
  onFinished: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onFinished }) => {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const taxiRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ onComplete: onFinished });

    tl.fromTo(taxiRef.current, 
      { x: '-100vw', y: '-50%' }, 
      { x: '100vw', y: '-50%', duration: 3, ease: 'power2.inOut' }
    );
    
    tl.fromTo(textRef.current, 
      { opacity: 0, scale: 0.8 }, 
      { opacity: 1, scale: 1, duration: 1, ease: 'back.out(1.7)' },
      "-=2.5"
    );

    tl.to(preloaderRef.current, 
      { opacity: 0, duration: 0.7, ease: 'power1.in' }
    );
    
    tl.set(preloaderRef.current, { display: 'none' });

  }, [onFinished]);

  return (
    <div ref={preloaderRef} className="fixed inset-0 bg-black z-50 flex flex-col justify-center items-center overflow-hidden">
      <div className="relative w-full flex justify-center items-center">
        <div ref={textRef} className="text-6xl md:text-8xl font-black text-white z-10 opacity-0">
          CITYRIDE
        </div>
        <div ref={taxiRef} className="absolute top-1/2 left-0 z-20" style={{ transform: 'translate(-100vw, -50%)' }}>
          <CarTaxiFront className="text-[#FFC107]" size={100} />
        </div>
      </div>
       <div ref={trackRef} className="absolute bottom-1/3 left-0 w-full h-1 bg-[#FFC107]/20">
         <div className="w-full h-full bg-[#FFC107] animate-pulse"></div>
       </div>
       <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_rgba(255,193,7,0.2)_0%,rgba(255,193,7,0)_60%)]"></div>
    </div>
  );
};

export default Preloader;
