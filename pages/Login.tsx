import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn, Eye, EyeOff } from 'lucide-react';

const Logo: React.FC = () => (
    <Link to="/" className="flex items-center gap-2 mb-8">
        <svg width="50" height="30" viewBox="0 0 50 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.5 19C2.46243 19 0 16.5376 0 13.5C0 10.4624 2.46243 8 5.5 8H44.5C47.5376 8 50 10.4624 50 13.5C50 16.5376 47.5376 19 44.5 19H39L36.5 24H13.5L11 19H5.5Z" fill="#FFC107"/>
            <path d="M12 11C12 9.89543 12.8954 9 14 9H36C37.1046 9 38 9.89543 38 11V19H12V11Z" fill="#111111"/>
            <circle cx="10" cy="22" r="4" fill="black" stroke="#FFC107" strokeWidth="1.5"/>
            <circle cx="40" cy="22" r="4" fill="black" stroke="#FFC107" strokeWidth="1.5"/>
        </svg>
        <span className="text-2xl font-bold tracking-wider text-gray-800">CITYRIDE</span>
    </Link>
);

const Login: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onLogin();
        navigate('/dashboard/overview');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="flex flex-col items-center">
                        <Logo />
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back!</h2>
                        <p className="text-gray-500 mb-8">Login to continue your journey with Cityride.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="email"
                                placeholder="Email Address"
                                required
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                            />
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                required
                                className="w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 text-sm text-gray-600">
                                <input type="checkbox" className="accent-[#FFC107] h-4 w-4" />
                                Remember me
                            </label>
                            <a href="#" className="text-sm text-[#FFC107] hover:underline font-medium">Forgot Password?</a>
                        </div>
                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-2 bg-[#FFC107] text-black font-bold py-3 rounded-lg hover:bg-yellow-500 transition-colors duration-300 shadow-md hover:shadow-lg"
                        >
                            <LogIn size={20} />
                            <span>LOG IN</span>
                        </button>
                    </form>
                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="bg-white px-2 text-gray-500">Or continue with</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <button className="w-full flex items-center justify-center gap-2 border border-gray-200 py-2.5 rounded-lg hover:bg-gray-50 transition">
                            {/* Google Icon */}
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M21.35 11.1h-9.1v2.7h5.1c-.5 2.5-2.7 4.4-5.1 4.4-3 0-5.5-2.5-5.5-5.5s2.5-5.5 5.5-5.5c1.4 0 2.5.5 3.4 1.4l2.1-2.1C15.2 4.6 13.2 4 11.25 4c-4.1 0-7.5 3.4-7.5 7.5s3.4 7.5 7.5 7.5c4.3 0 7.2-2.9 7.2-7.3 0-.5-.1-.9-.2-1.3z"/></svg>
                            <span className="text-sm font-medium text-gray-700">Google</span>
                        </button>
                         <button className="w-full flex items-center justify-center gap-2 border border-gray-200 py-2.5 rounded-lg hover:bg-gray-50 transition">
                            {/* Apple Icon */}
                           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M19.1.5C16.8.4 14.8 2 13.5 3.7c-1.2 1.7-1.3 4 .3 6.3c-2.3 1-4.9 1.4-6.8.5c-2.3-1.1-4-3.3-4-6c0-2.3 1.2-4.9 3.8-5.3c2.4-.4 4.8 1.5 6 3.1c.3.4.6.8 1 1.1c1.3-1.8 3-3.1 5.3-3.1zm.9 8c-1.9-.1-3.7 1-4.7 2.4c-1.3 1.7-1.4 4.3.4 6.4c-2.4 1-5 1.2-6.8.2c-2.3-1.2-4-3.3-3.8-6c0-2.3 1-4.9 3.8-5.2c2.5-.3 4.8 1.7 6 3.3c.3.4.6.8 1 1.2c1.3-1.8 3-3.3 5.3-3.3c.2 0 .4 0 .6.1c-2.4 1.4-3.7 3.8-3.6 6.3z"/></svg>
                           <span className="text-sm font-medium text-gray-700">Apple</span>
                        </button>
                    </div>
                    <p className="text-center text-sm text-gray-600 mt-8">
                        Don't have an account? <Link to="/signup" className="font-medium text-[#FFC107] hover:underline">Sign Up</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;