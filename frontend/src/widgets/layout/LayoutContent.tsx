'use client';

import React, { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useAppContext } from '../../contexts/AppContext';
import { NavigationSection } from '../../shared/types';
import Sidebar from '../navigation/Sidebar';
import TopBar from '../navigation/TopBar';

interface LayoutContentProps {
  children: ReactNode;
}

const LayoutContent: React.FC<LayoutContentProps> = ({ children }) => {
  const pathname = usePathname();
  const isPropertyDetails = pathname?.startsWith('/property/');
  
  const {
    state: { activeSection, isSidebarOpen, isAuthenticated, user },
    setActiveSection,
    toggleSidebar,
    setSidebarOpen,
  } = useAppContext();

  const handleSectionChange = (section: NavigationSection) => {
    setActiveSection(section);
    // On mobile, close sidebar after selection
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  const handleAuthAction = (action: 'login' | 'register') => {
    // Handle auth action
    console.log('Auth action:', action);
  };

  if (isPropertyDetails) {
    // Спеціальний layout для сторінки деталей оголошення
    return (
      <div className="flex h-screen overflow-hidden">
        <Sidebar
          isOpen={isSidebarOpen}
          onToggle={toggleSidebar}
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
        />

        <div className="flex-1 flex flex-col pl-0 md:pl-20 h-full">
          <TopBar
            onMenuToggle={toggleSidebar}
            isMenuOpen={isSidebarOpen}
            onAuthAction={handleAuthAction}
            isAuthenticated={isAuthenticated}
            username={user?.username}
          />
          <main className="flex-1 mt-14 overflow-hidden">{children}</main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={toggleSidebar}
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />

      <div className="flex-1 flex flex-col pl-0 md:pl-20">
        <TopBar
          onMenuToggle={toggleSidebar}
          isMenuOpen={isSidebarOpen}
          onAuthAction={handleAuthAction}
          isAuthenticated={isAuthenticated}
          username={user?.username}
        />
        <main className="flex-1 p-4 md:p-8 mt-14">{children}</main>
      </div>
    </div>
  );
};

export default LayoutContent;
