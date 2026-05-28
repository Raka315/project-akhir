import React from 'react';
import Sidebar from '@/components/Sidebar';

export default function KuisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex bg-gray-50/60 min-h-screen">
      {/* Memanggil Komponen Sidebar */}
      <Sidebar />
      
      {/* Area konten kuis didorong ke kanan agar tidak tertutup Sidebar */}
      <div className="ml-64 flex-1">
        {children}
      </div>
    </div>
  );
}