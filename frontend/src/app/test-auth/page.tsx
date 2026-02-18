'use client';

import { useState } from 'react';
import { useAuthContext } from '@/features/auth/context/AuthContext';

export default function TestAuthPage() {
  const { state, login, logout } = useAuthContext();
  const [testResults, setTestResults] = useState<string[]>([]);

  const addResult = (message: string) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const testLogin = async () => {
    addResult('=== Testing Login ===');
    try {
      await login({ email: 'test@example.com', password: 'test123456' });
      addResult('✅ Login successful');
      addResult(`State: isAuthenticated=${state.isAuthenticated}, hasToken=${!!state.token}`);
    } catch (error) {
      addResult(`❌ Login failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const testLogout = async () => {
    addResult('=== Testing Logout ===');
    try {
      await logout();
      addResult('✅ Logout successful');
      addResult(`State: isAuthenticated=${state.isAuthenticated}, hasToken=${!!state.token}`);
    } catch (error) {
      addResult(`❌ Logout failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const clearResults = () => {
    setTestResults([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">🧪 Auth Test Page</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Current State */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Current Auth State</h2>
            <div className="space-y-2 text-sm">
              <div><strong>isAuthenticated:</strong> {state.isAuthenticated ? '✅ Yes' : '❌ No'}</div>
              <div><strong>isLoading:</strong> {state.isLoading ? '⏳ Yes' : '✅ No'}</div>
              <div><strong>hasToken:</strong> {state.token ? '✅ Yes' : '❌ No'}</div>
              <div><strong>hasUser:</strong> {state.user ? '✅ Yes' : '❌ No'}</div>
              <div><strong>hasError:</strong> {state.error ? '❌ Yes' : '✅ No'}</div>
              {state.error && (
                <div className="text-red-600"><strong>Error:</strong> {state.error.message}</div>
              )}
            </div>
          </div>

          {/* Test Controls */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Test Controls</h2>
            <div className="space-y-3">
              <button
                onClick={testLogin}
                className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
              >
                Test Login
              </button>
              <button
                onClick={testLogout}
                className="w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
              >
                Test Logout
              </button>
              <button
                onClick={clearResults}
                className="w-full bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
              >
                Clear Results
              </button>
            </div>
          </div>
        </div>

        {/* Test Results */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Test Results</h2>
          <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-sm max-h-96 overflow-y-auto">
            {testResults.length === 0 ? (
              <div className="text-gray-500">No test results yet. Run a test to see results here.</div>
            ) : (
              testResults.map((result, index) => (
                <div key={index} className="mb-1">{result}</div>
              ))
            )}
          </div>
        </div>

        {/* User Info */}
        {state.user && (
          <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">User Information</h2>
            <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
              {JSON.stringify(state.user, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
} 