'use client';

import { useState } from 'react';
import AuthModal from '../../features/auth/components/AuthModal';

export default function TestAuthPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mode, setMode] = useState<'login' | 'register'>('login');

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-8">Тест Auth Modal</h1>
      
      <div className="space-y-4">
        <button
          onClick={() => {
            setMode('login');
            setIsModalOpen(true);
          }}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Відкрити Login Modal
        </button>
        
        <button
          onClick={() => {
            setMode('register');
            setIsModalOpen(true);
          }}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 ml-4"
        >
          Відкрити Register Modal
        </button>
      </div>

      <AuthModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultMode={mode}
      />
    </div>
  );
} 