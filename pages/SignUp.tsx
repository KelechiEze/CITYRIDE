import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, CheckSquare, Car, Users, IdCard, Shield, Building, CreditCard, MapPin, Phone } from 'lucide-react';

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

interface RiderFormData {
    // Personal Information
    fullName: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    ssn: string;
    
    // Vehicle Information
    vehicleMake: string;
    vehicleModel: string;
    vehicleYear: string;
    licensePlate: string;
    vehicleColor: string;
    
    // Driver Information
    driverLicenseNumber: string;
    licenseState: string;
    licenseExpiry: string;
    
    // Insurance
    insuranceProvider: string;
    policyNumber: string;
    insuranceExpiry: string;
    
    // Background Check
    hasCommercialLicense: boolean;
    hasDefensiveDrivingCert: boolean;
    agreesToBackgroundCheck: boolean;
    
    // Service Area
    serviceCity: string;
    serviceState: string;
    preferredAreas: string;
    
    // Payment & Compliance
    bankAccountNumber: string;
    routingNumber: string;
    agreesToTerms: boolean;
}

interface PassengerFormData {
    fullName: string;
    email: string;
    phone: string;
    password: string;
    agreesToTerms: boolean;
}

const SignUp: React.FC<{ onSignUp: () => void }> = ({ onSignUp }) => {
    const navigate = useNavigate();
    const [userType, setUserType] = useState<'passenger' | 'rider'>('passenger');
    const [showPassword, setShowPassword] = useState(false);
    const [currentStep, setCurrentStep] = useState(1);

    // Rider form state
    const [riderForm, setRiderForm] = useState<RiderFormData>({
        fullName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        ssn: '',
        vehicleMake: '',
        vehicleModel: '',
        vehicleYear: '',
        licensePlate: '',
        vehicleColor: '',
        driverLicenseNumber: '',
        licenseState: '',
        licenseExpiry: '',
        insuranceProvider: '',
        policyNumber: '',
        insuranceExpiry: '',
        hasCommercialLicense: false,
        hasDefensiveDrivingCert: false,
        agreesToBackgroundCheck: false,
        serviceCity: '',
        serviceState: '',
        preferredAreas: '',
        bankAccountNumber: '',
        routingNumber: '',
        agreesToTerms: false
    });

    // Passenger form state
    const [passengerForm, setPassengerForm] = useState<PassengerFormData>({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        agreesToTerms: false
    });

    const handleRiderInputChange = (field: keyof RiderFormData, value: any) => {
        setRiderForm(prev => ({ ...prev, [field]: value }));
    };

    const handlePassengerInputChange = (field: keyof PassengerFormData, value: any) => {
        setPassengerForm(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Validate form based on user type
        if (userType === 'passenger') {
            if (!passengerForm.fullName || !passengerForm.email || !passengerForm.password || !passengerForm.agreesToTerms) {
                alert('Please fill in all required fields for passenger signup.');
                return;
            }
        } else {
            if (currentStep < 4) {
                alert('Please complete all steps for rider registration.');
                return;
            }
            if (!riderForm.agreesToTerms) {
                alert('Please agree to the terms and conditions.');
                return;
            }
        }

        onSignUp();
        navigate('/dashboard/overview');
    };

    const nextStep = () => {
        if (currentStep < 4) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const renderRiderStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">Personal Information</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Full Legal Name *</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="text"
                                        value={riderForm.fullName}
                                        onChange={(e) => handleRiderInputChange('fullName', e.target.value)}
                                        placeholder="As it appears on your license"
                                        required
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="email"
                                        value={riderForm.email}
                                        onChange={(e) => handleRiderInputChange('email', e.target.value)}
                                        placeholder="your.email@example.com"
                                        required
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="tel"
                                        value={riderForm.phone}
                                        onChange={(e) => handleRiderInputChange('phone', e.target.value)}
                                        placeholder="+1 (555) 123-4567"
                                        required
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth *</label>
                                <input
                                    type="date"
                                    value={riderForm.dateOfBirth}
                                    onChange={(e) => handleRiderInputChange('dateOfBirth', e.target.value)}
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Social Security Number *</label>
                                <div className="relative">
                                    <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="text"
                                        value={riderForm.ssn}
                                        onChange={(e) => handleRiderInputChange('ssn', e.target.value)}
                                        placeholder="XXX-XX-XXXX"
                                        required
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 2:
                return (
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">Vehicle Information</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Make *</label>
                                <input
                                    type="text"
                                    value={riderForm.vehicleMake}
                                    onChange={(e) => handleRiderInputChange('vehicleMake', e.target.value)}
                                    placeholder="Toyota, Honda, etc."
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Model *</label>
                                <input
                                    type="text"
                                    value={riderForm.vehicleModel}
                                    onChange={(e) => handleRiderInputChange('vehicleModel', e.target.value)}
                                    placeholder="Camry, Accord, etc."
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Year *</label>
                                <input
                                    type="number"
                                    value={riderForm.vehicleYear}
                                    onChange={(e) => handleRiderInputChange('vehicleYear', e.target.value)}
                                    placeholder="2023"
                                    min="2010"
                                    max="2024"
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">License Plate *</label>
                                <input
                                    type="text"
                                    value={riderForm.licensePlate}
                                    onChange={(e) => handleRiderInputChange('licensePlate', e.target.value)}
                                    placeholder="ABC1234"
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Color *</label>
                                <input
                                    type="text"
                                    value={riderForm.vehicleColor}
                                    onChange={(e) => handleRiderInputChange('vehicleColor', e.target.value)}
                                    placeholder="Red, Blue, Black, etc."
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                />
                            </div>
                        </div>
                    </div>
                );

            case 3:
                return (
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">Driver & Insurance Information</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Driver License Number *</label>
                                <div className="relative">
                                    <IdCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="text"
                                        value={riderForm.driverLicenseNumber}
                                        onChange={(e) => handleRiderInputChange('driverLicenseNumber', e.target.value)}
                                        placeholder="D123456789"
                                        required
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">License State *</label>
                                <select
                                    value={riderForm.licenseState}
                                    onChange={(e) => handleRiderInputChange('licenseState', e.target.value)}
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                >
                                    <option value="">Select State</option>
                                    <option value="CA">California</option>
                                    <option value="NY">New York</option>
                                    <option value="TX">Texas</option>
                                    <option value="FL">Florida</option>
                                    <option value="IL">Illinois</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">License Expiry Date *</label>
                                <input
                                    type="date"
                                    value={riderForm.licenseExpiry}
                                    onChange={(e) => handleRiderInputChange('licenseExpiry', e.target.value)}
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Insurance Provider *</label>
                                <input
                                    type="text"
                                    value={riderForm.insuranceProvider}
                                    onChange={(e) => handleRiderInputChange('insuranceProvider', e.target.value)}
                                    placeholder="State Farm, Geico, etc."
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Policy Number *</label>
                                <input
                                    type="text"
                                    value={riderForm.policyNumber}
                                    onChange={(e) => handleRiderInputChange('policyNumber', e.target.value)}
                                    placeholder="POL123456789"
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Insurance Expiry *</label>
                                <input
                                    type="date"
                                    value={riderForm.insuranceExpiry}
                                    onChange={(e) => handleRiderInputChange('insuranceExpiry', e.target.value)}
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                />
                            </div>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-gray-200">
                            <div className="flex items-center gap-3">
                                <input 
                                    type="checkbox" 
                                    id="commercialLicense"
                                    checked={riderForm.hasCommercialLicense}
                                    onChange={(e) => handleRiderInputChange('hasCommercialLicense', e.target.checked)}
                                    className="accent-[#FFC107] h-4 w-4"
                                />
                                <label htmlFor="commercialLicense" className="text-sm text-gray-700">
                                    I have a valid Commercial Driver's License (CDL)
                                </label>
                            </div>
                            <div className="flex items-center gap-3">
                                <input 
                                    type="checkbox" 
                                    id="defensiveDriving"
                                    checked={riderForm.hasDefensiveDrivingCert}
                                    onChange={(e) => handleRiderInputChange('hasDefensiveDrivingCert', e.target.checked)}
                                    className="accent-[#FFC107] h-4 w-4"
                                />
                                <label htmlFor="defensiveDriving" className="text-sm text-gray-700">
                                    I have completed a Defensive Driving Course
                                </label>
                            </div>
                            <div className="flex items-center gap-3">
                                <input 
                                    type="checkbox" 
                                    id="backgroundCheck"
                                    checked={riderForm.agreesToBackgroundCheck}
                                    onChange={(e) => handleRiderInputChange('agreesToBackgroundCheck', e.target.checked)}
                                    required
                                    className="accent-[#FFC107] h-4 w-4"
                                />
                                <label htmlFor="backgroundCheck" className="text-sm text-gray-700">
                                    I agree to a comprehensive background check *
                                </label>
                            </div>
                        </div>
                    </div>
                );

            case 4:
                return (
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">Service Area & Payment</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Service City *</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="text"
                                        value={riderForm.serviceCity}
                                        onChange={(e) => handleRiderInputChange('serviceCity', e.target.value)}
                                        placeholder="New York, Los Angeles, etc."
                                        required
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Service State *</label>
                                <select
                                    value={riderForm.serviceState}
                                    onChange={(e) => handleRiderInputChange('serviceState', e.target.value)}
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                >
                                    <option value="">Select State</option>
                                    <option value="CA">California</option>
                                    <option value="NY">New York</option>
                                    <option value="TX">Texas</option>
                                    <option value="FL">Florida</option>
                                    <option value="IL">Illinois</option>
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Service Areas</label>
                                <textarea
                                    value={riderForm.preferredAreas}
                                    onChange={(e) => handleRiderInputChange('preferredAreas', e.target.value)}
                                    placeholder="Describe areas you prefer to work in (e.g., Downtown, Airport, Business District)"
                                    rows={3}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition resize-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Bank Account Number *</label>
                                <div className="relative">
                                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="text"
                                        value={riderForm.bankAccountNumber}
                                        onChange={(e) => handleRiderInputChange('bankAccountNumber', e.target.value)}
                                        placeholder="123456789"
                                        required
                                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Routing Number *</label>
                                <input
                                    type="text"
                                    value={riderForm.routingNumber}
                                    onChange={(e) => handleRiderInputChange('routingNumber', e.target.value)}
                                    placeholder="021000021"
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                />
                            </div>
                        </div>

                        <div className="pt-4 border-t border-gray-200">
                            <div className="flex items-start gap-3">
                                <input 
                                    type="checkbox" 
                                    id="riderTerms"
                                    checked={riderForm.agreesToTerms}
                                    onChange={(e) => handleRiderInputChange('agreesToTerms', e.target.checked)}
                                    required
                                    className="accent-[#FFC107] h-4 w-4 mt-1"
                                />
                                <label htmlFor="riderTerms" className="text-sm text-gray-600">
                                    I agree to the <a href="#" className="text-[#FFC107] hover:underline font-medium">Rider Agreement</a>, <a href="#" className="text-[#FFC107] hover:underline font-medium">Terms of Service</a>, and <a href="#" className="text-[#FFC107] hover:underline font-medium">Privacy Policy</a>. I understand that my information will be verified and I must pass a background check to drive with Cityride. *
                                </label>
                            </div>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-4xl">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="flex flex-col items-center">
                        <Logo />
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">Join Cityride</h2>
                        <p className="text-gray-500 mb-8">Choose how you want to use our platform</p>
                    </div>

                    {/* User Type Selection */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                        <button
                            onClick={() => setUserType('passenger')}
                            className={`p-6 rounded-xl border-2 text-left transition-all ${
                                userType === 'passenger' 
                                    ? 'border-[#FFC107] bg-yellow-50 ring-2 ring-yellow-100' 
                                    : 'border-gray-200 hover:border-gray-300'
                            }`}
                        >
                            <Users size={32} className="mb-3 text-blue-500" />
                            <h3 className="font-bold text-lg text-gray-800 mb-2">Passenger</h3>
                            <p className="text-sm text-gray-600">Book rides and get where you need to go</p>
                            <ul className="text-xs text-gray-500 mt-3 space-y-1">
                                <li>• Easy ride booking</li>
                                <li>• Multiple payment options</li>
                                <li>• 24/7 support</li>
                            </ul>
                        </button>

                        <button
                            onClick={() => {
                                setUserType('rider');
                                setCurrentStep(1);
                            }}
                            className={`p-6 rounded-xl border-2 text-left transition-all ${
                                userType === 'rider' 
                                    ? 'border-[#FFC107] bg-yellow-50 ring-2 ring-yellow-100' 
                                    : 'border-gray-200 hover:border-gray-300'
                            }`}
                        >
                            <Car size={32} className="mb-3 text-green-500" />
                            <h3 className="font-bold text-lg text-gray-800 mb-2">Rider/Driver</h3>
                            <p className="text-sm text-gray-600">Earn money by driving with Cityride</p>
                            <ul className="text-xs text-gray-500 mt-3 space-y-1">
                                <li>• Flexible schedule</li>
                                <li>• Competitive earnings</li>
                                <li>• Comprehensive support</li>
                            </ul>
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {userType === 'passenger' ? (
                            // Passenger Form
                            <div className="space-y-6">
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="text"
                                        value={passengerForm.fullName}
                                        onChange={(e) => handlePassengerInputChange('fullName', e.target.value)}
                                        placeholder="Full Name"
                                        required
                                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                    />
                                </div>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="email"
                                        value={passengerForm.email}
                                        onChange={(e) => handlePassengerInputChange('email', e.target.value)}
                                        placeholder="Email Address"
                                        required
                                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                    />
                                </div>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="tel"
                                        value={passengerForm.phone}
                                        onChange={(e) => handlePassengerInputChange('phone', e.target.value)}
                                        placeholder="Phone Number"
                                        required
                                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107] transition"
                                    />
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={passengerForm.password}
                                        onChange={(e) => handlePassengerInputChange('password', e.target.value)}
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
                                <div className="flex items-start gap-3">
                                    <input 
                                        type="checkbox" 
                                        id="passengerTerms"
                                        checked={passengerForm.agreesToTerms}
                                        onChange={(e) => handlePassengerInputChange('agreesToTerms', e.target.checked)}
                                        required 
                                        className="accent-[#FFC107] h-4 w-4 mt-1" 
                                    />
                                    <label htmlFor="passengerTerms" className="text-sm text-gray-600">
                                        I agree to the <a href="#" className="text-[#FFC107] hover:underline font-medium">Terms of Service</a> and <a href="#" className="text-[#FFC107] hover:underline font-medium">Privacy Policy</a>. *
                                    </label>
                                </div>
                            </div>
                        ) : (
                            // Rider Form with Steps
                            <div className="space-y-6">
                                {/* Progress Bar */}
                                <div className="flex items-center justify-between mb-6">
                                    {[1, 2, 3, 4].map((step) => (
                                        <div key={step} className="flex items-center">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                                                step === currentStep 
                                                    ? 'bg-[#FFC107] text-black' 
                                                    : step < currentStep 
                                                    ? 'bg-green-500 text-white'
                                                    : 'bg-gray-200 text-gray-500'
                                            }`}>
                                                {step}
                                            </div>
                                            {step < 4 && (
                                                <div className={`w-16 h-1 mx-2 ${
                                                    step < currentStep ? 'bg-green-500' : 'bg-gray-200'
                                                }`}></div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Step Content */}
                                {renderRiderStep()}

                                {/* Navigation Buttons */}
                                {userType === 'rider' && (
                                    <div className="flex justify-between pt-6 border-t border-gray-200">
                                        <button
                                            type="button"
                                            onClick={prevStep}
                                            disabled={currentStep === 1}
                                            className="px-6 py-3 text-gray-600 hover:text-gray-800 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
                                        >
                                            Previous
                                        </button>
                                        {currentStep < 4 ? (
                                            <button
                                                type="button"
                                                onClick={nextStep}
                                                className="px-6 py-3 bg-[#FFC107] hover:bg-yellow-500 text-black font-semibold rounded-lg transition-colors"
                                            >
                                                Next Step
                                            </button>
                                        ) : (
                                            <button
                                                type="submit"
                                                className="px-6 py-3 bg-[#FFC107] hover:bg-yellow-500 text-black font-semibold rounded-lg transition-colors flex items-center gap-2"
                                            >
                                                <CheckSquare size={20} />
                                                Complete Registration
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Submit Button for Passenger */}
                        {userType === 'passenger' && (
                            <button
                                type="submit"
                                className="w-full flex items-center justify-center gap-2 bg-[#FFC107] text-black font-bold py-3 rounded-lg hover:bg-yellow-500 transition-colors duration-300 shadow-md hover:shadow-lg"
                            >
                                <CheckSquare size={20} />
                                <span>CREATE ACCOUNT</span>
                            </button>
                        )}
                    </form>

                    <p className="text-center text-sm text-gray-600 mt-8">
                        Already have an account? <Link to="/login" className="font-medium text-[#FFC107] hover:underline">Log In</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignUp;