import './globals.css';
import { ReactNode } from 'react';
import { AppProvider } from '../contexts/AppContext';
import { AuthProvider } from '../features/auth';
import { ErrorBoundary } from '../shared/ui';
import LayoutContent from '../widgets/layout/LayoutContent';

export const metadata = {
  title: 'Rieltor Says',
  description: 'Платформа для ріелторів',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk">
      <body className="min-h-screen bg-slate-50">
        <ErrorBoundary>
          <AuthProvider>
            <AppProvider>
              <LayoutContent>{children}</LayoutContent>
            </AppProvider>
          </AuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
