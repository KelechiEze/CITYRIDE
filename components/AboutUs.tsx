import React from 'react';
import { Handshake, Play, Phone, Car } from 'lucide-react';

const AboutUs: React.FC = () => {
    return (
        <section className="bg-[#F8F7F2] py-24 sm:py-32 relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-24 items-center">
                    {/* Left Column - Images */}
                    <div className="relative">
                        <div className="absolute top-8 -left-4 w-4 h-48 bg-[#FFC107] rounded-full"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                            alt="White sports car"
                            className="rounded-3xl shadow-2xl w-full h-auto object-cover relative z-10"
                        />
                        <div className="absolute -top-8 left-0 sm:-left-8 bg-white p-6 rounded-2xl shadow-lg flex items-center gap-4 animate-float z-20">
                            <div className="bg-yellow-100 p-3 rounded-full">
                                <Handshake className="text-[#FFC107]" size={32} />
                            </div>
                            <div>
                                <p className="text-3xl font-black text-gray-800">6561+</p>
                                <p className="text-gray-500">Satisfied Clients</p>
                            </div>
                        </div>
                    </div>
                    {/* Right Column - Text Content */}
                    <div className="text-gray-800">
                        <p className="font-semibold text-[#FFC107] flex items-center gap-2 tracking-wider">
                            <span className="w-8 h-1 bg-[#FFC107]"></span>
                            ABOUT OUR COMPANY
                        </p>
                        <h2 className="text-4xl md:text-5xl font-black my-4 leading-tight">
                            Services With A Wide Range Of Cars
                        </h2>
                        <p className="text-gray-600 mb-10 leading-relaxed">
                            Whether you're embarking on a cross-country adventure or exploring a new destination by car, finding the right car rental vehicle is essential for a stress-free journey. Here are some rental car tips to help you score.
                        </p>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
                             <div className="flex items-center gap-4">
                                <div className="relative">
                                    <img 
                                        src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&h=100&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                        alt="Support agent"
                                        className="w-16 h-16 rounded-full object-cover"
                                    />
                                    <span className="absolute bottom-0 right-0 bg-green-500 p-1 rounded-full border-2 border-white">
                                        <Phone className="text-white" size={12} fill="currentColor" />
                                    </span>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm">Emergency Call Us</p>
                                    <p className="font-bold text-xl">+91 2569 003 452</p>
                                </div>
                             </div>
                             <button className="relative px-8 py-4 bg-[#FFC107] text-black font-bold text-sm tracking-wider flex items-center gap-2 group overflow-hidden whitespace-nowrap">
                                <span className="absolute w-0 h-full bg-black/20 left-0 top-0 transition-all duration-300 group-hover:w-full z-0"></span>
                                <div className="absolute inset-0 bg-[#FFC107] transform -skew-x-12 -translate-x-3"></div>
                                <Car size={20} className="relative z-10"/>
                                <span className="relative z-10">ABOUT MORE</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute bottom-8 right-8 w-20 h-20 bg-yellow-300/50 rounded-full flex items-center justify-center font-bold text-gray-700 text-lg z-0">11%</div>
            <svg className="absolute top-1/2 right-16 -translate-y-1/2 w-24 h-24 text-yellow-300/80 z-0" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.18,34.33 C15.42,14.07 33.74,5.43 52.88,6.00 C77.58,6.72 96.63,27.94 94.39,52.23 C92.16,76.52 70.36,95.94 45.66,95.22 C20.96,94.50 1.91,73.28 4.15,48.99 C5.20,37.60 11.66,27.65 21.68,22.33" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5, 15"/>
            </svg>
        </section>
    );
}

export default AboutUs;