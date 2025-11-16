import React, { useState, useRef, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { gsap } from 'gsap';

const testimonialsData = [
  {
    name: 'Leslie Alexander',
    role: 'Web Designer',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&h=100&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    quote: "Consectetur adipiscing integer nunc viverra laoreet est the is porta pretium metus aliquam aenean pulvinar.",
    rating: 4.5,
  },
  {
    name: 'Ralph Edwards',
    role: 'Software Tester',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&h=100&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    quote: "Consectetur adipiscing integer nunc viverra laoreet est the is porta pretium metus aliquam aenean pulvinar.",
    rating: 5,
  },
  {
    name: 'Eleanor Pena',
    role: 'Ethical Hacker',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=100&h=100&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    quote: "Consectetur adipiscing integer nunc viverra laoreet est the is porta pretium metus aliquam aenean pulvinar.",
    rating: 4,
  },
  {
    name: 'Esther Howard',
    role: 'Project Manager',
    image: 'https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?q=80&w=100&h=100&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    quote: "Consectetur adipiscing integer nunc viverra laoreet est the is porta pretium metus aliquam aenean pulvinar.",
    rating: 4.5,
  },
    {
    name: 'Cody Fisher',
    role: 'Data Scientist',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&h=100&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    quote: "Consectetur adipiscing integer nunc viverra laoreet est the is porta pretium metus aliquam aenean pulvinar.",
    rating: 5,
  },
];

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars.push(<Star key={i} size={18} className="text-yellow-400" fill="currentColor" />);
        } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
            stars.push(
                <div key={i} className="relative">
                    <Star size={18} className="text-gray-300" fill="currentColor"/>
                    <div className="absolute top-0 left-0 overflow-hidden w-1/2">
                        <Star size={18} className="text-yellow-400" fill="currentColor" />
                    </div>
                </div>
            );
        } else {
            stars.push(<Star key={i} size={18} className="text-gray-300" fill="currentColor" />);
        }
    }
    return <div className="flex gap-1">{stars}</div>;
};

const Testimonials: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const sliderRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);

    const handlePrev = () => {
        setCurrentIndex(prev => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex(prev => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
    };

    useEffect(() => {
        if (sliderRef.current && cardRef.current) {
            const cardWidth = cardRef.current.offsetWidth;
            const gap = 32; // Corresponds to gap-8
            
            gsap.to(sliderRef.current, {
                x: -(cardWidth + gap) * currentIndex,
                duration: 0.8,
                ease: 'power3.inOut'
            });
        }
    }, [currentIndex]);
    
    return (
        <section className="bg-[#F8F7F2] py-24 sm:py-32 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center">
                    <p className="font-semibold text-[#FFC107] flex items-center justify-center gap-2 tracking-wider">
                        <span className="w-8 h-0.5 bg-[#FFC107]"></span>
                        TESTIMONIALS
                        <span className="w-8 h-0.5 bg-[#FFC107]"></span>
                    </p>
                    <h2 className="text-4xl md:text-5xl font-black my-4 leading-tight text-gray-900">
                        What Our Client's Say<br/>About Us
                    </h2>
                </div>
                
                <div className="mt-16 relative">
                    <div className="w-full overflow-hidden">
                         <div ref={sliderRef} className="flex gap-8">
                            {testimonialsData.map((testimonial, index) => (
                                <div ref={index === 0 ? cardRef : null} key={index} className="bg-white p-8 rounded-lg shadow-md flex-shrink-0 w-full max-w-sm">
                                    <div className="flex items-center gap-4 mb-4">
                                        <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover" />
                                        <div>
                                            <h3 className="font-bold text-lg text-gray-900">{testimonial.name}</h3>
                                            <p className="text-gray-500 text-sm">{testimonial.role}</p>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 mb-4 italic">"{testimonial.quote}"</p>
                                    <StarRating rating={testimonial.rating} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                 <div className="flex justify-center items-center gap-4 mt-12">
                    <button onClick={handlePrev} className="w-14 h-14 bg-[#FFC107] text-black flex items-center justify-center hover:bg-yellow-500 transition-colors duration-300">
                        <ChevronLeft size={28} />
                    </button>
                    <button onClick={handleNext} className="w-14 h-14 bg-[#FFC107] text-black flex items-center justify-center hover:bg-yellow-500 transition-colors duration-300">
                        <ChevronRight size={28} />
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Testimonials;
