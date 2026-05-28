"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Kumpulan link gambar Figma dari kodemu
const imgIcon =
  "https://www.figma.com/api/mcp/asset/af03dd09-09ad-4ab4-b534-0104c14ac16f";
const imgIcon3 =
  "https://www.figma.com/api/mcp/asset/c3b82fea-440a-4f8b-bc2a-8f8f605741bf";
const imgIcon4 =
  "https://www.figma.com/api/mcp/asset/24026306-7b0f-4772-88e3-3adf414465c9";
const imgIcon5 =
  "https://www.figma.com/api/mcp/asset/c2ffba0b-dac7-4105-946d-73f90c0e5378";
const imgIcon6 =
  "https://www.figma.com/api/mcp/asset/2967008b-e0bb-43c1-a393-03ad6f7ab4a7";
const imgIcon7 =
  "https://www.figma.com/api/mcp/asset/cdb63f95-d120-4769-ad40-bb778d95fe85";
const imgIcon8 =
  "https://www.figma.com/api/mcp/asset/e45dbabd-c0ec-4718-a741-ce30d205ab35";
const imgIcon9 =
  "https://www.figma.com/api/mcp/asset/ef6f898b-5d1c-468d-9bcf-53c2f45dd42e";
const imgIcon10 =
  "https://www.figma.com/api/mcp/asset/4cd85b6f-baaa-4548-8735-8fada4776458";
const imgIcon11 =
  "https://www.figma.com/api/mcp/asset/57688edc-b835-4e16-aa8b-da93337c4ad9";
const imgIcon12 =
  "https://www.figma.com/api/mcp/asset/98fa07e4-8f8c-4933-adc3-264f6d4a62dc";
const imgIcon13 =
  "https://www.figma.com/api/mcp/asset/3f865d10-0e4c-4a2d-8ece-d4fc677ad48e";
const imgIcon14 =
  "https://www.figma.com/api/mcp/asset/9bd38310-3628-48a5-b494-a904b70b79d9";
const imgIcon15 =
  "https://www.figma.com/api/mcp/asset/bb276499-87ce-4b0d-8e69-fa609308032c";
const imgIcon16 =
  "https://www.figma.com/api/mcp/asset/28696c43-6501-40b1-96ce-46a6a895e983";

export default function Sidebar() {
  const [notifications, setNotifications] = useState(3);
  const pathname = usePathname();

  // Helper function agar kode kelas Tailwind menu tidak menumpuk berkali-kali
  const getMenuClass = (targetPath: string) => {
    const baseClass = "w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl font-medium text-sm transition-all duration-200";
    const activeClass = "bg-blue-600 text-white shadow-md hover:bg-blue-700";
    const inactiveClass = "text-gray-600 hover:bg-gray-100";
    
    return `${baseClass} ${pathname === targetPath ? activeClass : inactiveClass}`;
  };

  // Helper untuk membalikkan warna ikon aset gambar figma jika menunya sedang aktif
  const getIconClass = (targetPath: string) => {
    return `w-4 h-4 ${pathname === targetPath ? "invert-[1] brightness-[2]" : ""}`;
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 fixed h-screen overflow-y-auto z-40" suppressHydrationWarning>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-gray-200">
        <div className="w-9 h-9 bg-gradient-to-br from-[#1e40af] to-[#2563eb] rounded-2xl flex items-center justify-center shadow">
          <img alt="Pintar" src={imgIcon} className="w-5 h-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-gray-900">Pintar</p>
          <p className="text-xs text-gray-500">SDG 4 Education</p>
        </div>
      </div>

      {/* User Profile Card */}
      <div className="mx-3 mt-4 p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-sm">
            RA
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">Raka Adwya</p>
            <p className="text-xs text-blue-600 font-medium">Siswa</p>
          </div>
          <img alt="Menu" src={imgIcon3} className="w-4 h-4" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-6 px-3">
        {/* Beranda Section */}
        <p className="text-xs font-semibold text-gray-500 uppercase px-3 mb-3 tracking-wide">
          Beranda
        </p>
        <Link href="/dashboard" className={getMenuClass("/dashboard")}>
          <img alt="Dashboard" src={imgIcon4} className={getIconClass("/dashboard")} />
          <span>Dashboard</span>
        </Link>

        {/* Belajar Section */}
        <p className="text-xs font-semibold text-gray-500 uppercase px-3 mt-6 mb-3 tracking-wide">
          Belajar
        </p>
        <div className="space-y-1">
          <Link href="/materi" className={getMenuClass("/materi")}>
            <img alt="Materials" src={imgIcon5} className={getIconClass("/materi")} />
            <span>Materi Pelajaran</span>
          </Link>
          <Link href="/kuis" className={getMenuClass("/kuis")}>
            <img alt="Quiz" src={imgIcon6} className={getIconClass("/kuis")} />
            <span>Kuis & Latihan</span>
          </Link>
          <Link href="/unduhan" className={getMenuClass("/unduhan")}>
            <img alt="unduhan" src={imgIcon7} className={getIconClass("/unduhan")} />
            <span>Unduhan Offline</span>
          </Link>
        </div>

        {/* Aktivitas Section */}
        <p className="text-xs font-semibold text-gray-500 uppercase px-3 mt-6 mb-3 tracking-wide">
          Aktivitas
        </p>
        <div className="space-y-1">
          <Link href="/progressbelajar" className={getMenuClass("/progressbelajar")}>
            <img alt="Progress" src={imgIcon8} className={getIconClass("/progressbelajar")} />
            <span>Progres Belajar</span>
          </Link>
          <Link href="/materitersimpan" className={getMenuClass("/materitersimpan")}>
            <img alt="Saved" src={imgIcon9} className={getIconClass("/materitersimpan")} />
            <span>Materi Tersimpan</span>
          </Link>
        </div>

        {/* Komunitas Section */}
        <p className="text-xs font-semibold text-gray-500 uppercase px-3 mt-6 mb-3 tracking-wide">
          Komunitas
        </p>
        <div className="space-y-1">
          <Link href="/papanperingkat" className={getMenuClass("/papanperingkat")}>
            <img alt="Leaderboard" src={imgIcon10} className={getIconClass("/papanperingkat")} />
            <span>Papan Peringkat</span>
          </Link>
          <Link href="/forumdiskusi" className={getMenuClass("/forumdiskusi")}>
            <img alt="Forum" src={imgIcon11} className={getIconClass("/forumdiskusi")} />
            <span>Forum Diskusi</span>
            <div className={`ml-auto text-xs font-medium w-5 h-5 rounded-full flex items-center justify-center ${
              pathname === "/forumdiskusi" ? "bg-white text-blue-600" : "bg-red-100 text-red-700"
            }`}>
              3
            </div>
          </Link>
        </div>

        {/* More Options */}
        <div className="mt-6 pt-6 border-t border-gray-200 space-y-2 mb-6">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-100 rounded-2xl font-medium text-sm" suppressHydrationWarning>
            <img alt="Data Saver" src={imgIcon12} className="w-4 h-4" />
            <span>Mode Hemat Data</span>
          </button>
          
          <Link href="/notifikasi" className={getMenuClass("/notifikasi")}>
            <img alt="Notifications" src={imgIcon13} className={getIconClass("/notifikasi")} />
            <span>Notifikasi</span>
            {notifications > 0 && (
              <div className={`ml-auto text-xs font-medium w-5 h-5 rounded-full flex items-center justify-center ${
                pathname === "/notifikasi" ? "bg-white text-blue-600" : "bg-red-600 text-white"
              }`}>
                {notifications}
              </div>
            )}
          </Link>
          
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-100 rounded-2xl font-medium text-sm" suppressHydrationWarning>
            <img alt="Help" src={imgIcon14} className="w-4 h-4" />
            <span>Bantuan</span>
          </button>
          
          <Link href="/profile" className={getMenuClass("/profile")}>
            <img alt="Settings" src={imgIcon15} className={getIconClass("/profile")} />
            <span>Profil & Pengaturan</span>
          </Link>
          
          {/* BARU: Mengubah tombol Keluar menjadi Link aktif menuju halaman login */}
          <Link 
            href="/login" 
            suppressHydrationWarning
            className="w-full flex items-center gap-3 px-3 py-2.5 text-red-600 hover:bg-red-50 rounded-2xl font-medium text-sm transition-all duration-200"
          >
            <img alt="Logout" src={imgIcon16} className="w-4 h-4" />
            <span>Keluar</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}