'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function SetupPage() {
  const router = useRouter();
  const [userId, setUserId] = useState('test_user_123');
  const [token, setToken] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    // Check if token already exists
    const existingToken = localStorage.getItem('jwt_token');
    if (existingToken) {
      setToken(existingToken);
    }
  }, []);

  const generateToken = async () => {
    setIsGenerating(true);
    try {
      // Call backend to generate test token
      const response = await fetch('http://localhost:8000/generate-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ user_id: userId }),
      });

      if (response.ok) {
        const data = await response.json();
        setToken(data.token);
        localStorage.setItem('jwt_token', data.token);
      } else {
        alert('Failed to generate token. Make sure the backend is running.');
      }
    } catch (error) {
      alert('Failed to connect to backend. Make sure it is running on http://localhost:8000');
    } finally {
      setIsGenerating(false);
    }
  };

  const saveToken = () => {
    if (token.trim()) {
      localStorage.setItem('jwt_token', token.trim());
      alert('Token saved! You can now use the app.');
      router.push('/');
    } else {
      alert('Please enter a valid token');
    }
  };

  const clearToken = () => {
    localStorage.removeItem('jwt_token');
    setToken('');
    alert('Token cleared');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          JWT Token Setup
        </h1>
        <p className="text-gray-600 mb-6">
          For demo purposes, set up your JWT token to authenticate with the backend.
        </p>

        <div className="space-y-6">
          {/* Option 1: Generate Token */}
          <div className="border-b border-gray-200 pb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Option 1: Generate Test Token
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Generate a test JWT token using the backend API. Make sure the backend is running on http://localhost:8000
            </p>

            <Input
              label="User ID"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="Enter user ID..."
              className="mb-4"
            />

            <Button
              onClick={generateToken}
              isLoading={isGenerating}
              className="w-full"
            >
              Generate Token
            </Button>
          </div>

          {/* Option 2: Manual Token Entry */}
          <div className="pb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Option 2: Enter Token Manually
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              If you already have a JWT token, paste it here.
            </p>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                JWT Token
              </label>
              <textarea
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Paste your JWT token here..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
              />
            </div>

            <div className="flex gap-3">
              <Button onClick={saveToken} className="flex-1">
                Save Token
              </Button>
              <Button onClick={clearToken} variant="secondary">
                Clear Token
              </Button>
            </div>
          </div>

          {/* Current Status */}
          {token && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm font-medium text-green-800 mb-2">
                ✓ Token is set
              </p>
              <p className="text-xs text-green-600 font-mono break-all">
                {token.substring(0, 50)}...
              </p>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">
              Quick Start Instructions:
            </h3>
            <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
              <li>Make sure the backend is running on http://localhost:8000</li>
              <li>Generate or paste a JWT token above</li>
              <li>Click "Save Token" to store it</li>
              <li>Navigate to the dashboard to start using the app</li>
            </ol>
          </div>

          <Button
            onClick={() => router.push('/')}
            variant="secondary"
            className="w-full"
          >
            Go to Dashboard
          </Button>
        </div>
      </Card>
    </div>
  );
}
