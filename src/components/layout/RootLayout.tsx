import React from 'react';
import { Outlet } from 'react-router-dom';
import { useSchoolLoader } from '../../hooks/useSchoolLoader';
import { useSchoolStore } from '../../store/schoolStore';

export default function RootLayout() {
  useSchoolLoader();
  const { isLoading, error, school } = useSchoolStore();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error || !school) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4 text-center">
        <div className="h-16 w-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-4">
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Website Tidak Ditemukan</h1>
        <p className="text-gray-600 max-w-md">
          {error || 'Domain ini belum terdaftar dalam sistem kami.'}
        </p>
      </div>
    );
  }

  return <Outlet />;
}
