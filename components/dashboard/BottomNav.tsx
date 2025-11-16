import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Car, History, User, LogOut } from 'lucide-react';

const navItems = [
    { name: 'Overview', path: '/dashboard/overview', icon: LayoutDashboard },
    { name: 'Book', path: '/dashboard/book', icon: Car },
    { name: 'Trips', path: '/dashboard/trips', icon: History },
    { name: 'Profile', path: '/dashboard/profile', icon: User },
];

const BottomNav: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
    const activeLinkClass = "text-[#FFC107]";
    const inactiveLinkClass = "text-gray-500";

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)] h-20 flex justify-around items-center z-40">
            {navItems.map(item => (
                <NavLink
                    key={item.name}
                    to={item.path}
                    className={({ isActive }) =>
                        `flex flex-col items-center justify-center gap-1 transition-colors duration-200 ${isActive ? activeLinkClass : inactiveLinkClass}`
                    }
                    end // This ensures exact matching for the overview route
                >
                    <item.icon size={24} />
                    <span className="text-xs font-medium">{item.name}</span>
                </NavLink>
            ))}
        </nav>
    );
};

export default BottomNav;