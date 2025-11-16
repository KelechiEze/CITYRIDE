import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, Car, History, User, LogOut } from 'lucide-react';

const Logo: React.FC = () => (
    <Link to="/" className="flex items-center gap-2 mb-10 px-4">
        <svg width="40" height="24" viewBox="0 0 50 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.5 19C2.46243 19 0 16.5376 0 13.5C0 10.4624 2.46243 8 5.5 8H44.5C47.5376 8 50 10.4624 50 13.5C50 16.5376 47.5376 19 44.5 19H39L36.5 24H13.5L11 19H5.5Z" fill="#FFC107"/>
            <path d="M12 11C12 9.89543 12.8954 9 14 9H36C37.1046 9 38 9.89543 38 11V19H12V11Z" fill="#111111"/>
            <circle cx="10" cy="22" r="4" fill="black" stroke="#FFC107" strokeWidth="1.5"/>
            <circle cx="40" cy="22" r="4" fill="black" stroke="#FFC107" strokeWidth="1.5"/>
        </svg>
        <span className="text-xl font-bold tracking-wider text-gray-800">CITYRIDE</span>
    </Link>
);

const navItems = [
    { name: 'Overview', path: '/dashboard/overview', icon: LayoutDashboard },
    { name: 'Book a Ride', path: '/dashboard/book', icon: Car },
    { name: 'My Trips', path: '/dashboard/trips', icon: History },
    { name: 'Profile', path: '/dashboard/profile', icon: User },
];

const Sidebar: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
    const activeLinkClass = "bg-[#FFC107] text-black font-bold";
    const inactiveLinkClass = "text-gray-600 hover:bg-yellow-100 hover:text-black";

    return (
        <aside className="w-64 bg-white shadow-lg flex flex-col h-screen fixed left-0 top-0 z-30">
            <div className="flex-1 py-8">
                <Logo />
                <nav className="flex flex-col px-4 space-y-2">
                    {navItems.map(item => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-4 px-4 py-3 rounded-lg transition-colors duration-200 ${isActive ? activeLinkClass : inactiveLinkClass}`
                            }
                        >
                            <item.icon size={20} />
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>
            </div>
            <div className="p-4 border-t border-gray-200">
                <button
                    onClick={onLogout}
                    className="w-full flex items-center gap-4 px-4 py-3 rounded-lg text-gray-600 hover:bg-red-100 hover:text-red-600 transition-colors duration-200"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;