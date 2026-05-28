import React from 'react';
import Sidebar from '@/components/Sidebar';

export default function UnduhanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex bg-white min-h-screen">
      {/* Menampilkan Sidebar di sisi kiri */}
      <Sidebar />
      
      {/* Area konten utama didorong ke kanan sebesar lebar sidebar (ml-64) */}
      <div className="ml-64 flex-1">
        {children}
      </div>
    </div>
  );
}