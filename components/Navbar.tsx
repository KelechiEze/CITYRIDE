import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingCart, Phone, Menu, X } from 'lucide-react';

const Logo: React.FC = () => (
    <div className="flex items-center gap-2">
        <svg width="50" height="30" viewBox="0 0 50 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.5 19C2.46243 19 0 16.5376 0 13.5C0 10.4624 2.46243 8 5.5 8H44.5C47.5376 8 50 10.4624 50 13.5C50 16.5376 47.5376 19 44.5 19H39L36.5 24H13.5L11 19H5.5Z" fill="#FFC107"/>
            <path d="M12 11C12 9.89543 12.8954 9 14 9H36C37.1046 9 38 9.89543 38 11V19H12V11Z" fill="#111111"/>
            <circle cx="10" cy="22" r="4" fill="black" stroke="#FFC107" strokeWidth="1.5"/>
            <circle cx="40" cy="22" r="4" fill="black" stroke="#FFC107" strokeWidth="1.5"/>
        </svg>
        <span className="text-2xl font-bold tracking-wider">CITYRIDE</span>
    </div>
);


const NavLinks: React.FC<{className?: string, onLinkClick?: () => void}> = ({ className, onLinkClick }) => {
    const links = [
        { name: "HOME", path: "/" },
    ];

    const location = useLocation();

    return (
        <nav className={`flex items-center gap-6 ${className}`}>
            {links.map((link) => (
                <Link 
                    key={link.name} 
                    to={link.path} 
                    onClick={onLinkClick}
                    className={`font-medium transition-colors duration-300 text-white hover:text-[#FFC107] ${location.pathname === link.path ? 'text-[#FFC107]' : ''}`}>
                    {link.name}
                </Link>
            ))}
        </nav>
    );
};

const Navbar: React.FC<{ isAuthenticated?: boolean }> = ({ isAuthenticated }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="absolute top-0 left-0 w-full z-30 bg-black/30 backdrop-blur-sm">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-24">
                    <Link to="/"><Logo /></Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-10">
                        <NavLinks />
                        <div className="flex items-center gap-6 text-white">
                            <Search className="cursor-pointer hover:text-[#FFC107] transition-colors" size={20}/>
                            <ShoppingCart className="cursor-pointer hover:text-[#FFC107] transition-colors" size={20}/>
                        </div>
                    </div>
                    
                    <div className="hidden md:flex items-center">
                         <div className="relative flex items-center h-24 px-8 text-white">
                            <div className="absolute inset-0 bg-black transform -skew-x-12" style={{
                                backgroundImage: 'repeating-linear-gradient(-45deg, rgba(255,255,255,0.05), rgba(255,255,255,0.05) 1px, transparent 1px, transparent 6px)'
                            }}></div>
                            <div className="relative flex items-center gap-3">
                                <Phone className="text-[#FFC107]" size={24}/>
                                <span className="font-bold text-lg whitespace-nowrap">+91 526 420 009</span>
                            </div>
                         </div>
                         <Link to={isAuthenticated ? "/dashboard" : "/login"} className="relative h-24 px-8 bg-[#FFC107] text-black font-bold text-sm tracking-wider flex items-center">
                            <div className="absolute inset-0 bg-[#FFC107] transform -skew-x-12 -translate-x-3"></div>
                            <span className="relative">BOOK A TAXI</span>
                         </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden text-white">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                 <div className="md:hidden bg-black/90 backdrop-blur-lg absolute top-24 left-0 w-full">
                    <div className="container mx-auto px-4 py-8 flex flex-col gap-6 text-white">
                        <NavLinks className="flex-col !items-start text-lg" onLinkClick={() => setIsMenuOpen(false)}/>
                        <div className="flex items-center gap-6 pt-4 border-t border-gray-700">
                             <Search className="cursor-pointer hover:text-[#FFC107] transition-colors" size={24}/>
                             <ShoppingCart className="cursor-pointer hover:text-[#FFC107] transition-colors" size={24}/>
                        </div>
                        <div className="flex items-center gap-3 pt-4">
                            <Phone className="text-[#FFC107]" size={24}/>
                            <span className="font-bold text-lg">+91 526 420 009</span>
                        </div>
                        <Link to={isAuthenticated ? "/dashboard" : "/login"} onClick={() => setIsMenuOpen(false)} className="w-full mt-4 py-3 bg-[#FFC107] text-black font-bold text-sm tracking-wider text-center">
                           BOOK A TAXI
                        </Link>
                    </div>
                 </div>
            )}
        </header>
    );
};

export default Navbar;