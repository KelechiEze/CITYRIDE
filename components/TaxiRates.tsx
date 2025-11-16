import React, { useState, useEffect, useRef } from 'react';
import { Car } from 'lucide-react';
import { gsap } from 'gsap';

const heroImages = [
  'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop', // Yellow Lambo
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop', // White Porsche
  'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=800&auto=format&fit=crop', // Red Mustang
  'https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=800&auto=format&fit=crop'  // Black Ferrari
];

const carData = {
  Toyota: [
    {
      name: 'Supra',
      subtitle: 'Navana Japan',
      image: heroImages[0],
      startingPrice: 120,
      initialCharge: 120,
      additionalCharge: 15,
      seats: '02 Seat',
    },
    {
      name: 'RAV4',
      subtitle: 'Navana Japan',
      image: heroImages[1],
      startingPrice: 95,
      initialCharge: 95,
      additionalCharge: 10,
      seats: '05 Seat',
    },
  ],
  Honda: [
      {
      name: 'NSX',
      subtitle: 'Navana Japan',
      image: heroImages[2],
      startingPrice: 150,
      initialCharge: 150,
      additionalCharge: 18,
      seats: '02 Seat',
    },
  ],
  Chevrolet: [
     {
      name: 'Corvette',
      subtitle: 'Navana Japan',
      image: heroImages[3],
      startingPrice: 140,
      initialCharge: 140,
      additionalCharge: 16,
      seats: '02 Seat',
    },
    {
      name: 'Camaro',
      subtitle: 'Navana Japan',
      image: heroImages[0],
      startingPrice: 110,
      initialCharge: 110,
      additionalCharge: 14,
      seats: '04 Seat',
    },
  ],
  Nissan: [
      {
      name: 'GT-R',
      subtitle: 'Navana Japan',
      image: heroImages[2],
      startingPrice: 160,
      initialCharge: 160,
      additionalCharge: 20,
      seats: '04 Seat',
    }
  ],
};

const brands = ['All', 'Toyota', 'Honda', 'Chevrolet', 'Nissan'];

const TaxiRates: React.FC = () => {
    const [activeBrand, setActiveBrand] = useState('All');
    const carsGridRef = useRef<HTMLDivElement>(null);

    const displayedCars = activeBrand === 'All'
        ? Object.values(carData).flat()
        : carData[activeBrand as keyof typeof carData] || [];
    
    useEffect(() => {
        if (carsGridRef.current) {
            gsap.fromTo(carsGridRef.current.children, 
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' }
            );
        }
    }, [activeBrand]);

    return (
        <section className="bg-[#F8F7F2] py-24 sm:py-32">
            <div className="container mx-auto px-4">
                <div className="text-center">
                    <p className="font-semibold text-gray-800 flex items-center justify-center gap-2 tracking-wider">
                        <span className="w-8 h-1 bg-[#FFC107]"></span>
                        OUR TAXI RATES
                        <span className="w-8 h-1 bg-[#FFC107]"></span>
                    </p>
                    <h2 className="text-4xl md:text-5xl font-black my-4 leading-tight text-gray-900">
                        Our Flexible Taxi Rates
                    </h2>
                </div>

                <div className="w-full max-w-2xl mx-auto my-12 h-16 bg-black relative">
                    <div 
                        className="absolute inset-0 bg-contain bg-no-repeat bg-center opacity-40"
                        style={{ backgroundImage: "url('https://i.ibb.co/hZJ3TjY/topo-pattern.png')" }}
                    ></div>
                </div>

                <div className="flex justify-center flex-wrap gap-2 sm:gap-4 mb-16">
                    {brands.map(brand => (
                        <button
                            key={brand}
                            onClick={() => setActiveBrand(brand)}
                            className={`px-6 py-3 font-bold text-sm transition-all duration-300 flex items-center gap-2 rounded-sm ${
                                activeBrand === brand
                                ? 'bg-[#FFC107] text-black shadow-lg'
                                : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
                            }`}
                        >
                            {activeBrand === brand && <Car size={18} />}
                            {brand}
                        </button>
                    ))}
                </div>

                <div ref={carsGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 min-h-[34rem]">
                    {displayedCars.length > 0 ? (
                        displayedCars.map((car, index) => (
                            <div key={`${car.name}-${index}`} className="bg-[#1a1a1a] text-white overflow-hidden group shadow-2xl">
                                <div className="bg-[#FFC107] p-4 relative">
                                    <img src={car.image} alt={car.name} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out" />
                                    <div className="absolute top-4 left-0 bg-black text-white px-3 py-1 text-xs font-bold">
                                        STARTING ${car.startingPrice}
                                    </div>
                                </div>
                                <div 
                                    className="p-6 bg-cover bg-center"
                                    style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/subtle-dark-matter.png')"}}
                                >
                                    <h3 className="text-2xl font-bold">{car.name}</h3>
                                    <p className="text-gray-400 text-sm mb-4">{car.subtitle}</p>
                                    <hr className="border-gray-700" />
                                    <ul className="my-4 space-y-3 text-sm">
                                        <li className="flex justify-between">
                                            <span className="text-gray-400">Initial Charge</span>
                                            <span className="font-semibold">${car.initialCharge}</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span className="text-gray-400">Additional Charge / Kilo</span>
                                            <span className="font-semibold">${car.additionalCharge.toString().padStart(2, '0')}</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span className="text-gray-400">Passengers Seat</span>
                                            <span className="font-semibold">{car.seats}</span>
                                        </li>
                                    </ul>
                                    <hr className="border-gray-700" />
                                    <button className="mt-6 w-full py-3 border-2 border-[#FFC107] text-[#FFC107] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#FFC107] hover:text-black transition-colors duration-300">
                                        <Car size={18} />
                                        BOOK NOW
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full flex items-center justify-center text-center text-gray-500 h-full">
                            <p className="text-xl">No cars available for this brand at the moment.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default TaxiRates;