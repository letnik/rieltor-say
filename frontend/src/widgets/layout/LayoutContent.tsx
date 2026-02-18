'use client';

import React, { ReactNode, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useAppContext } from '../../contexts/AppContext';
import { useAuthContext } from '../../features/auth/context/AuthContext';
import { NavigationSection } from '../../shared/types';
import Sidebar from '../navigation/Sidebar';
import Header from '../navigation/Header';

interface LayoutContentProps {
  children: ReactNode;
}

const LayoutContent: React.FC<LayoutContentProps> = ({ children }) => {
  const pathname = usePathname();
  const isPropertyDetails = pathname?.startsWith('/property/');
  const isSearchPage = pathname === '/search';

  const {
    state: { activeSection, isSidebarOpen, isAuthenticated, user },
    setActiveSection,
    toggleSidebar,
    setSidebarOpen,
    setAuthenticated,
    setUser,
  } = useAppContext();

  const { state: authState } = useAuthContext();

  // Синхронізуємо стан авторизації між AuthContext та AppContext
  useEffect(() => {
    console.log('LayoutContent: Syncing auth state:', {
      authIsAuthenticated: authState.isAuthenticated,
      appIsAuthenticated: isAuthenticated,
      authUser: authState.user,
      appUser: user
    });
    
    setAuthenticated(authState.isAuthenticated);
    setUser(authState.user);
  }, [authState.isAuthenticated, authState.user, setAuthenticated, setUser, isAuthenticated, user]);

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
    // TODO: Implement auth logic
  };

  if (isPropertyDetails || isSearchPage) {
    // Спеціальний layout для сторінки деталей оголошення та пошуку
    return (
      <div className="flex h-screen overflow-hidden">
        <Sidebar
          isOpen={isSidebarOpen}
          onToggle={toggleSidebar}
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
        />

        <div className="flex-1 flex flex-col pl-0 md:pl-20 h-full">
          <Header
            onMenuToggle={toggleSidebar}
            isMenuOpen={isSidebarOpen}
            onAuthAction={handleAuthAction}
            isAuthenticated={isAuthenticated}
            username={user?.username}
          />
          <main className="flex-1 mt-16 overflow-hidden">{children}</main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={toggleSidebar}
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />

      <div className="flex-1 flex flex-col pl-0 md:pl-20">
        <Header
          onMenuToggle={toggleSidebar}
          isMenuOpen={isSidebarOpen}
          onAuthAction={handleAuthAction}
          isAuthenticated={isAuthenticated}
          username={user?.username}
        />
        <main className="flex-1 p-4 md:p-8 mt-16 bg-white">{children}</main>
      </div>
    </div>
  );
};

export default LayoutContent;
