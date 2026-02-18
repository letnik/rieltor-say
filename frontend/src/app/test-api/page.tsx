'use client';

import { useState } from 'react';
import { apiClient } from '@/shared/api';

interface ApiTest {
  name: string;
  endpoint: string;
  method: string;
  description: string;
}

export default function TestApiPage() {
  const [results, setResults] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const addResult = (message: string) => {
    setResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const clearResults = () => {
    setResults([]);
  };

  const apiTests: ApiTest[] = [
    {
      name: 'Health Check',
      endpoint: '/api/health',
      method: 'GET',
      description: 'Check if backend is running'
    },
    {
      name: 'Properties List',
      endpoint: '/api/properties',
      method: 'GET',
      description: 'Get list of properties'
    },
    {
      name: 'Search Properties',
      endpoint: '/api/search',
      method: 'GET',
      description: 'Search properties with parameters'
    },
    {
      name: 'User Profile',
      endpoint: '/api/users/profile',
      method: 'GET',
      description: 'Get current user profile'
    },
    {
      name: 'Favorites',
      endpoint: '/api/favorites',
      method: 'GET',
      description: 'Get user favorites'
    }
  ];

  const testApi = async (test: ApiTest) => {
    setIsLoading(true);
    addResult(`=== Testing ${test.name} ===`);
    addResult(`Endpoint: ${test.endpoint}`);
    addResult(`Method: ${test.method}`);

    try {
      const response = await fetch(`http://localhost:8000${test.endpoint}`, {
        method: test.method,
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      
      addResult(`Status: ${response.status} ${response.statusText}`);
      addResult(`Response: ${JSON.stringify(data, null, 2)}`);
      addResult(`✅ ${test.name} completed successfully`);
    } catch (error) {
      addResult(`❌ ${test.name} failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
    
    setIsLoading(false);
  };

  const testAllApis = async () => {
    addResult('=== Starting All API Tests ===');
    for (const test of apiTests) {
      await testApi(test);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Delay between tests
    }
    addResult('=== All API Tests Completed ===');
  };

  const testBackendConnection = async () => {
    setIsLoading(true);
    addResult('=== Testing Backend Connection ===');
    
    try {
      const response = await fetch('http://localhost:8000/api/health');
      const data = await response.json();
      
      addResult(`Backend Status: ${response.status}`);
      addResult(`Backend Response: ${JSON.stringify(data, null, 2)}`);
      addResult('✅ Backend connection successful');
    } catch (error) {
      addResult(`❌ Backend connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">🔌 API Test Page</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* API Tests */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">API Tests</h2>
            <div className="space-y-3">
              <button
                onClick={testBackendConnection}
                disabled={isLoading}
                className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50 transition-colors"
              >
                Test Backend Connection
              </button>
              <button
                onClick={testAllApis}
                disabled={isLoading}
                className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50 transition-colors"
              >
                Test All APIs
              </button>
              <button
                onClick={clearResults}
                className="w-full bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
              >
                Clear Results
              </button>
            </div>
          </div>

          {/* Individual Tests */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Individual Tests</h2>
            <div className="space-y-2">
              {apiTests.map((test, index) => (
                <button
                  key={index}
                  onClick={() => testApi(test)}
                  disabled={isLoading}
                  className="w-full text-left p-3 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50 transition-colors"
                >
                  <div className="font-semibold text-gray-800">{test.name}</div>
                  <div className="text-sm text-gray-600">{test.description}</div>
                  <div className="text-xs text-gray-500">{test.method} {test.endpoint}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Test Results */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Test Results</h2>
          <div className="bg-gray-900 text-green-400 p-4 rounded font-mono text-sm max-h-96 overflow-y-auto">
            {results.length === 0 ? (
              <div className="text-gray-500">No test results yet. Run a test to see results here.</div>
            ) : (
              results.map((result, index) => (
                <div key={index} className="mb-1">{result}</div>
              ))
            )}
          </div>
        </div>

        {/* API Documentation */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Available APIs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {apiTests.map((test, index) => (
              <div key={index} className="border border-gray-200 rounded p-4">
                <h3 className="font-semibold text-gray-800">{test.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{test.description}</p>
                <div className="text-xs bg-gray-100 p-2 rounded">
                  <span className="font-mono">{test.method}</span>
                  <span className="font-mono text-blue-600"> {test.endpoint}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
} 