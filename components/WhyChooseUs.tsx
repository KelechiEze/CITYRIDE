import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, Car } from 'lucide-react';
import { gsap } from 'gsap';

const tabs = ['Car Booking', 'Pathfinder', 'Pickup Price', 'Transport'];

const contentData = {
    'Car Booking': {
        title: 'Easy Integrations',
        description: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
        features: [
            "Easy & Emergency Solutions",
            "More Reliable & Experienced",
            "100% Satisfaction Guarantee",
            "Getting Affordable Price",
            "Award Winning Company",
            "Many Pickup Locations"
        ],
        image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1502&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    'Pathfinder': {
        title: 'Advanced Route Optimization',
        description: "Our Pathfinder system uses real-time traffic data and advanced algorithms to ensure you always get the fastest and most efficient route to your destination, saving you time and money.",
        features: [
            "Real-Time Traffic Analysis",
            "Smart GPS Navigation",
            "Shortest Route Guarantee",
            "ETA Prediction & Updates",
            "Avoids Congestion Zones",
            "Multi-Stop Route Planning"
        ],
        image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1502&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    'Pickup Price': {
        title: 'Transparent & Fair Pricing',
        description: "No more surprises. With our transparent pricing model, you know the exact cost of your ride before you book. We believe in honesty and providing affordable rates without hidden fees.",
        features: [
            "Upfront Fare Estimates",
            "No Hidden Charges",
            "Multiple Payment Options",
            "Competitive Low Rates",
            "In-App Digital Receipts",
            "Surge Price Alerts"
        ],
        image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1502&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    'Transport': {
        title: 'Diverse Fleet for Every Need',
        description: "From solo trips to group outings, we have a wide range of vehicles to suit your needs. Choose from standard sedans, spacious SUVs, or luxury cars for a comfortable and stylish ride.",
        features: [
            "Sedans, SUVs, & Luxury Cars",
            "Airport Transfer Specialists",
            "Corporate Travel Solutions",
            "24/7 Availability",
            "Well-Maintained Vehicles",
            "Professional, Vetted Drivers"
        ],
        image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1502&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    }
};

const WhyChooseUs: React.FC = () => {
    const [activeTab, setActiveTab] = useState(tabs[0]);
    const contentRef = useRef<HTMLDivElement>(null);

    const activeContent = contentData[activeTab as keyof typeof contentData];

    useEffect(() => {
        if (contentRef.current) {
            gsap.fromTo(contentRef.current, 
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
            );
        }
    }, [activeTab]);

    return (
        <section className="bg-white py-24 sm:py-32">
            <div className="container mx-auto px-4">
                <div className="text-center">
                    <p className="font-semibold text-gray-800 flex items-center justify-center gap-2 tracking-wider">
                        <span className="w-8 h-1 bg-[#FFC107]"></span>
                        WHY CHOOSE US
                        <span className="w-8 h-1 bg-[#FFC107]"></span>
                    </p>
                    <h2 className="text-4xl md:text-5xl font-black my-4 leading-tight text-gray-900">
                        Most Trusted Cab Company In USA
                    </h2>
                </div>

                <div className="flex justify-center gap-1 sm:gap-2 mt-12 mb-16">
                    {tabs.map(tab => (
                       <div key={tab} className="relative">
                            <button
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 sm:px-8 py-4 font-bold text-sm sm:text-base transition-colors duration-300 ${activeTab === tab ? 'bg-[#FFC107] text-black' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                            >
                                {tab}
                            </button>
                            <div
                                className="absolute left-1/2 bottom-0 transform -translate-x-1/2 translate-y-full transition-all duration-300"
                                style={{
                                    width: 0,
                                    height: 0,
                                    borderLeft: '14px solid transparent',
                                    borderRight: '14px solid transparent',
                                    borderTop: `14px solid ${activeTab === tab ? '#FFC107' : 'transparent'}`
                                }}
                            ></div>
                        </div>
                    ))}
                </div>

                <div ref={contentRef} className="bg-[#FAF9F3] p-8 sm:p-12 border border-gray-200/80" style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/light-paper-fibers.png')"}}>
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h3 className="text-3xl font-bold text-gray-900">{activeContent.title}</h3>
                            <p className="text-gray-600 my-6 leading-relaxed">
                                {activeContent.description}
                            </p>
                            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                                {activeContent.features.map(feature => (
                                    <div key={feature} className="flex items-center gap-3">
                                        <CheckCircle2 className="text-[#FFC107]" size={20} fill="#FFC107" stroke="white" strokeWidth={1} />
                                        <span className="text-gray-700 font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="relative mt-12 inline-block group">
                                <button
                                    className="relative px-8 py-4 bg-[#FFC107] text-black font-bold text-sm tracking-wider flex items-center justify-center gap-3 z-10"
                                    style={{ clipPath: 'polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)' }}
                                >
                                    <Car size={20} />
                                    <span>BOOK A TAXI</span>
                                </button>
                                <div
                                    className="absolute inset-0 border-2 border-[#FFC107] z-0 transform translate-y-2 group-hover:translate-y-1 transition-transform duration-300"
                                    style={{ clipPath: 'polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)' }}
                                ></div>
                            </div>

                        </div>
                        <div>
                            <img 
                                key={activeContent.image}
                                src={activeContent.image}
                                alt={activeContent.title}
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default WhyChooseUs;