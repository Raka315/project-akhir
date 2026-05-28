import React from "react";
import Sidebar from "@/components/Sidebar";

export default function MateriLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex bg-gray-50 min-h-screen">
      {/* 1. Kita panggil komponen Sidebar di sini */}
      <Sidebar />

      {/* 2. Kita beri jarak (margin-left: 64) agar konten materi tidak tertutup oleh lebar Sidebar (w-64) */}
      <div className="ml-64 flex-1">{children}</div>
    </div>
  );
}
