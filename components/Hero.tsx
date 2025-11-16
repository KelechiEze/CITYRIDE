import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const slides = [
  {
    titleLine1: "Book Your Taxi From",
    titleLine2: "Anywhere Today...",
    carImage: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    titleLine1: "Safe & Reliable Rides",
    titleLine2: "With Professional Drivers",
    carImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    titleLine1: "Get To Your Destination",
    titleLine2: "Quickly & Comfortably",
    carImage: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

const Hero: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const heroRef = useRef<HTMLDivElement>(null);
    const carRef = useRef<HTMLImageElement>(null);
    const title1Ref = useRef<HTMLHeadingElement>(null);
    const title2Ref = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const tl = gsap.timeline();
        tl.to([title1Ref.current, title2Ref.current, carRef.current], {
            opacity: 0,
            y: 20,
            duration: 0.5,
            ease: 'power2.in',
            stagger: 0.1
        });
        
        tl.add(() => {
            if (title1Ref.current) title1Ref.current.innerText = slides[currentSlide].titleLine1;
            if (title2Ref.current) title2Ref.current.innerText = slides[currentSlide].titleLine2;
            if (carRef.current) carRef.current.src = slides[currentSlide].carImage;
        });
        
        tl.fromTo([title1Ref.current, title2Ref.current], 
            { opacity: 0, y: -20 },
            { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.2 }
        );
        tl.fromTo(carRef.current, 
            { opacity: 0, x: 100 },
            { opacity: 1, x: 0, duration: 1, ease: 'power3.out' },
            "-=0.8"
        );
    }, [currentSlide]);

    return (
        <section ref={heroRef} className="relative w-full h-screen bg-black flex items-center justify-center overflow-hidden pt-24">
            {/* Background Shapes */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-3/4 h-3/4 bg-[#b99901]/20 transform -translate-x-1/3 -translate-y-1/3 -skew-y-12"></div>
                <div className="absolute bottom-0 right-0 w-full h-full bg-[#b99901] transform translate-x-1/4 translate-y-1/4 -skew-y-12"></div>
                 <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-black/50 transform translate-x-1/4 translate-y-1/4 -skew-y-12"></div>
            </div>
            
            {/* Road */}
            <div className="absolute bottom-0 left-0 w-full h-1/3 z-10">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
                <svg className="absolute bottom-0 w-full text-gray-600/30" viewBox="0 0 100 10">
                    <path d="M0 5 L40 5 M60 5 L100 5" stroke="currentColor" strokeWidth="0.2" strokeDasharray="2 2"/>
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-20">
                <div className="grid md:grid-cols-2 items-center gap-8">
                    {/* Text Content */}
                    <div className="flex flex-col items-start text-white">
                       <div className="flex items-center gap-4">
                            {slides.map((_, index) => (
                                <button key={index} onClick={() => setCurrentSlide(index)} className={`w-2 h-2 rounded-full transition-all duration-300 ${currentSlide === index ? 'bg-[#FFC107] scale-150' : 'bg-white/50'}`}></button>
                            ))}
                       </div>
                        <h1 ref={title1Ref} className="text-5xl md:text-7xl font-black uppercase mt-6 tracking-tighter">
                            {slides[currentSlide].titleLine1}
                        </h1>
                        <h1 ref={title2Ref} className="text-5xl md:text-7xl font-black uppercase text-white/80 tracking-tighter">
                           {slides[currentSlide].titleLine2}
                        </h1>
                    </div>

                    {/* Car Image */}
                    <div className="relative">
                        <img ref={carRef} src={slides[currentSlide].carImage} alt="Taxi" className="w-full max-w-2xl h-auto object-contain mx-auto" style={{ filter: 'drop-shadow(0 25px 25px rgb(0 0 0 / 0.5))' }}/>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;