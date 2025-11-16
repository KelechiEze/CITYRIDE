import React from 'react';
import Sidebar from '../components/dashboard/Sidebar';
import BottomNav from '../components/dashboard/BottomNav';

interface DashboardLayoutProps {
  children: React.ReactNode;
  onLogout: () => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, onLogout }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar for medium screens and up */}
      <div className="hidden md:block">
        <Sidebar onLogout={onLogout} />
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 min-h-screen overflow-y-auto pb-20 md:pb-0">
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>

      {/* Bottom Navigation for small screens */}
      <div className="md:hidden">
        <BottomNav onLogout={onLogout} />
      </div>
    </div>
  );
};

export default DashboardLayout;