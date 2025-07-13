import './globals.css';
import { ReactNode } from 'react';
import { AppProvider } from '../contexts/AppContext';
import { ErrorBoundary } from '../shared/ui';
import LayoutContent from '../widgets/layout/LayoutContent';

export const metadata = {
  title: 'Rieltor Say',
  description: 'Платформа для ріелторів',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk">
      <body className="min-h-screen bg-gray-50">
        <ErrorBoundary>
          <AppProvider>
            <LayoutContent>{children}</LayoutContent>
          </AppProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
