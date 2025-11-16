import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Facebook, Twitter, Linkedin, Youtube, ArrowRight, ChevronUp, ChevronRight } from 'lucide-react';

const Logo: React.FC = () => (
    <div className="flex items-center gap-2">
        <svg width="50" height="30" viewBox="0 0 50 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.5 19C2.46243 19 0 16.5376 0 13.5C0 10.4624 2.46243 8 5.5 8H44.5C47.5376 8 50 10.4624 50 13.5C50 16.5376 47.5376 19 44.5 19H39L36.5 24H13.5L11 19H5.5Z" fill="#FFC107"/>
            <path d="M12 11C12 9.89543 12.8954 9 14 9H36C37.1046 9 38 9.89543 38 11V19H12V11Z" fill="#111111"/>
            <circle cx="10" cy="22" r="4" fill="black" stroke="#FFC107" strokeWidth="1.5"/>
            <circle cx="40" cy="22" r="4" fill="black" stroke="#FFC107" strokeWidth="1.5"/>
        </svg>
        <span className="text-2xl font-bold tracking-wider text-white">CITYRIDE</span>
    </div>
);

const Footer: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    return (
        <footer className="bg-black text-gray-400">
            <div className="relative">
                <div 
                    className="absolute inset-0 bg-no-repeat bg-right-top opacity-20"
                    style={{backgroundImage: "url('https://i.ibb.co/b3bSK3H/plexus-network-abstract-background-56104-325-removebg-preview.png')"}}
                ></div>
                <div className="container mx-auto px-4 py-24 relative">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {/* Column 1: About */}
                        <div className="space-y-6">
                            <Logo />
                            <p className="text-sm leading-relaxed">Phasellus ultricies aliquam volutpat ullamcorper laoreet neque, a lacinia curabitur lacinia mollis.</p>
                            <div className="flex space-x-3">
                                <a href="#" className="w-10 h-10 border border-gray-700 hover:bg-[#FFC107] hover:text-black flex items-center justify-center transition-colors"><Facebook size={18} /></a>
                                <a href="#" className="w-10 h-10 border border-gray-700 hover:bg-[#FFC107] hover:text-black flex items-center justify-center transition-colors"><Twitter size={18} /></a>
                                <a href="#" className="w-10 h-10 border border-gray-700 hover:bg-[#FFC107] hover:text-black flex items-center justify-center transition-colors"><Linkedin size={18} /></a>
                                <a href="#" className="w-10 h-10 border border-gray-700 hover:bg-[#FFC107] hover:text-black flex items-center justify-center transition-colors"><Youtube size={18} /></a>
                            </div>
                        </div>

                        {/* Column 2: Quick Links */}
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-white relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-[#FFC107]">Quick Links</h3>
                            <ul className="space-y-3 text-sm">
                                {[
                                    { name: 'Home', path: '/' },
                                    { name: 'Book a Taxi', path: '/login' },
                                    { name: 'My Dashboard', path: '/dashboard' },
                                ].map(link => (
                                     <li key={link.name} className="flex items-center gap-2 hover:translate-x-2 transition-transform duration-300">
                                         <ChevronRight size={16} className="text-[#FFC107]" />
                                         <Link to={link.path} className="hover:text-white">{link.name}</Link>
                                     </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3: Recent Posts */}
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-white relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-[#FFC107]">Recent Posts</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 group">
                                    <img src="https://images.unsplash.com/photo-1575496464619-35aalis46a49?q=80&w=100&h=100&fit=crop" alt="post" className="w-20 h-20 object-cover"/>
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">20 Feb, 2024</p>
                                        <a href="#" className="font-semibold text-sm text-white group-hover:text-[#FFC107] transition-colors">Top 5 Most Famous Technology Trend In 2024</a>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group">
                                    <img src="https://images.unsplash.com/photo-1552642762-049a405421d0?q=80&w=100&h=100&fit=crop" alt="post" className="w-20 h-20 object-cover"/>
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">15 Dec, 2024</p>
                                        <a href="#" className="font-semibold text-sm text-white group-hover:text-[#FFC107] transition-colors">The Surfing Man Will Blow Your Mind</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Column 4: Contact Us */}
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-white relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-[#FFC107]">Contact Us</h3>
                             <div className="flex items-center gap-3">
                                <Mail size={18} className="text-[#FFC107]" />
                                <a href="mailto:info@example.com" className="text-sm hover:text-white">info@example.com</a>
                            </div>
                             <div className="flex items-center gap-3">
                                <Phone size={18} className="text-[#FFC107]" />
                                <a href="tel:+9156980036420" className="text-sm hover:text-white">+91 5698 0036 420</a>
                            </div>
                            <form className="mt-6 space-y-4">
                                <div className="relative">
                                    <input type="email" placeholder="Your email address" className="w-full bg-gray-900 border border-gray-700 text-sm px-4 py-3 pr-12 focus:outline-none focus:border-[#FFC107]" />
                                    <button type="submit" className="absolute top-1/2 right-0 -translate-y-1/2 w-12 h-full bg-[#FFC107] text-black flex items-center justify-center">
                                        <ArrowRight size={20} />
                                    </button>
                                </div>
                                <div className="flex items-start space-x-2">
                                    <input type="checkbox" id="privacy" className="mt-1 accent-[#FFC107]" />
                                    <label htmlFor="privacy" className="text-xs">
                                        I agree to the <a href="#" className="text-[#FFC107] underline">Privacy Policy</a>.
                                    </label>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-[#FFC107] text-black">
                <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center text-sm font-medium">
                    <p>&copy; All Copyright 2024 by Cityride</p>
                    <div className="flex space-x-6 mt-2 sm:mt-0">
                        <a href="#" className="hover:underline">Terms & Condition</a>
                        <a href="#" className="hover:underline">Privacy Policy</a>
                    </div>
                </div>
            </div>

            {/* Scroll to top button */}
             {isVisible && (
                <button 
                    onClick={scrollToTop} 
                    className="fixed bottom-8 right-8 w-12 h-12 bg-[#FFC107] text-black rounded-full flex items-center justify-center shadow-lg hover:bg-yellow-500 transition-all duration-300 z-50 animate-bounce"
                    aria-label="Scroll to top"
                >
                    <ChevronUp size={24} />
                </button>
            )}
        </footer>
    );
};

export default Footer;