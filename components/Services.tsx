import React from 'react';
import { TicketCheck, MapPin, Users, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const services = [
    {
        icon: <TicketCheck size={32} className="text-black" />,
        title: "Easier & Faster Bookings",
    },
    {
        icon: <MapPin size={32} className="text-black" />,
        title: "Too Many Pickup Locations",
    },
    {
        icon: (
            <div className="relative">
                <Users size={32} className="text-black" />
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex gap-0.5">
                    <Star size={8} className="text-black" fill="currentColor"/>
                    <Star size={8} className="text-black" fill="currentColor" style={{transform: 'translateY(-2px)'}}/>
                    <Star size={8} className="text-black" fill="currentColor"/>
                </div>
            </div>
        ),
        title: "Customers 100% Satisfied",
    },
];

const Services: React.FC = () => {
    return (
        <section className="bg-black text-white py-24 sm:py-32 relative overflow-hidden">
            <div 
                className="absolute inset-0 bg-cover bg-center opacity-10"
                style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/subtle-dark-matter.png')"}}
            ></div>
            <div className="absolute top-16 left-24 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="relative border-2 border-[#FFC107]">
                    <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-[#FFC107] bg-black z-20"></div>
                    <div className="relative bg-[#F8F7F2] flex items-center min-h-[20rem] overflow-hidden">
                        <div className="absolute inset-0 bg-cover bg-center opacity-[0.03]" style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/concrete-wall.png')"}}></div>
                        
                        <div className="grid md:grid-cols-3 gap-8 p-8 md:p-12 w-full md:w-[65%] z-10">
                            {services.map((service, index) => (
                                <div key={index} className="flex flex-col items-center text-center text-gray-800">
                                    <div className="bg-[#FFC107] w-20 h-20 rounded-full flex items-center justify-center mb-4 transition-transform duration-300 hover:scale-110 cursor-pointer">
                                        {service.icon}
                                    </div>
                                    <h3 className="font-bold text-lg leading-tight">{service.title}</h3>
                                </div>
                            ))}
                        </div>

                        <div className="absolute top-0 right-0 h-full w-full md:w-2/5" style={{clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)'}}>
                             <img 
                                src="https://images.unsplash.com/photo-1575496464619-35aalis46a49?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                                alt="New York Taxis"
                                className="w-full h-full object-cover"
                            />
                             <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 flex flex-col md:flex-row justify-between items-end gap-8">
                    <div>
                        <p className="font-semibold text-[#FFC107] flex items-center gap-2 tracking-wider">
                            <span className="w-8 h-1 bg-[#FFC107]"></span>
                            OUR SERVICES
                        </p>
                        <h2 className="text-4xl md:text-5xl font-black my-4 leading-tight">
                            We're Partner Of<br/>Your Business
                        </h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="relative w-14 h-14 bg-[#FFC107] text-black flex items-center justify-center transform -skew-x-12 hover:bg-yellow-300 transition-colors duration-300">
                            <ChevronLeft size={24} className="transform skew-x-12" />
                        </button>
                        <button className="relative w-14 h-14 bg-[#FFC107] text-black flex items-center justify-center transform -skew-x-12 hover:bg-yellow-300 transition-colors duration-300">
                            <ChevronRight size={24} className="transform skew-x-12" />
                        </button>
                    </div>
                </div>
            </div>
            <div className="absolute bottom-8 right-24 w-20 h-20 bg-yellow-400/80 rounded-full flex items-center justify-center font-bold text-gray-800 text-lg z-0 border-4 border-black">21%</div>
        </section>
    );
};

export default Services;