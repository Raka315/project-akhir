"use client";

import { useState } from "react";
import Link from "next/link";
// 1. Impor komponen Sidebar mandiri yang sudah kita buat bersama
import Sidebar from "@/components/Sidebar";

// Mempertahankan aset ikon untuk bagian konten utama dashboard
const imgIcon3 =
  "https://www.figma.com/api/mcp/asset/c3b82fea-440a-4f8b-bc2a-8f8f605741bf";
const imgIcon4 =
  "https://www.figma.com/api/mcp/asset/24026306-7b0f-4772-88e3-3adf414465c9";
const imgIcon17 =
  "https://www.figma.com/api/mcp/asset/31fd5fe4-7086-4248-8c00-1e48aa41d32b";
const imgIcon18 =
  "https://www.figma.com/api/mcp/asset/6a25fcd4-d67b-4621-873e-19733659736a";

export default function DashboardSiswa() {
  const [notifications, setNotifications] = useState(3);

  return (
    // 2. Tambahkan suppressHydrationWarning di container paling luar untuk menangkal error extension
    <div className="flex h-screen bg-gray-50" suppressHydrationWarning>
      
      {/* 3. Panggil Sidebar mandiri di sini menggantikan kode navigasi lama yang panjang */}
      <Sidebar />

      {/* Main Content Area (Berada di sebelah kanan sidebar karena didorong ml-64) */}
      <div className="ml-64 flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img alt="Beranda" src={imgIcon17} className="w-4 h-4" />
            <span className="text-sm text-gray-900 font-medium">Beranda</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Cari materi, topik, soal..."
                className="px-4 py-2 bg-gray-100 rounded-xl text-sm text-gray-600 placeholder-gray-400 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="absolute right-3 top-2.5 text-xs text-gray-400">
                Tracking
              </span>
            </div>
            
            {/* Navigasi ikon notifikasi atas langsung diarahkan ke halaman rute /notifikasi */}
            <Link href="/notifikasi" className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg" suppressHydrationWarning>
              <img alt="Notifications" src={imgIcon18} className="w-5 h-5" />
              {notifications > 0 && (
                <div className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full"></div>
              )}
            </Link>
            
            {/* Navigasi tombol profil atas langsung diarahkan ke halaman rute /profile */}
            <Link href="/profile" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100" suppressHydrationWarning>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                RA
              </div>
              <span className="text-sm font-medium text-gray-900">Raka</span>
            </Link>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {/* Welcome Card */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 text-white flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 mb-2">Selamat Malam, 👋</p>
              <h2 className="text-3xl font-bold mb-4">Raka!</h2>
              <p className="text-sm opacity-90 mb-4">
                Kamu sudah belajar 68% dari target minggu ini. Terus semangat!
              </p>
              <div className="flex gap-4">
                <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-full text-sm font-medium flex items-center gap-2" suppressHydrationWarning>
                  📅 7 hari streak
                </button>
                <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-full text-sm font-medium flex items-center gap-2" suppressHydrationWarning>
                  🏆 Peringkat #3
                </button>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 relative">
                <svg
                  className="w-24 h-24 transform -rotate-90"
                  viewBox="0 0 120 120"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="white"
                    strokeWidth="8"
                    strokeDasharray={`${(68 / 100) * 339.3} 339.3`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-3xl font-bold">68%</p>
                    <p className="text-xs opacity-75">Progress</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  ⭐
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900">2,840</p>
              <p className="text-sm text-gray-600">Total Poin</p>
              <p className="text-xs text-gray-500">+120 minggu ini</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  ✅
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900">34</p>
              <p className="text-sm text-gray-600">Modul Selesai</p>
              <p className="text-xs text-gray-500">dari 58 modul</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  ⏱️
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900">375</p>
              <p className="text-sm text-gray-600">Menit Belajar</p>
              <p className="text-xs text-gray-500">minggu ini</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  📥
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900">12</p>
              <p className="text-sm text-gray-600">Materi Offline</p>
              <p className="text-xs text-gray-500">tersimpan</p>
            </div>
          </div>

          {/* Subject Progress and Activity */}
          <div className="grid grid-cols-3 gap-6">
            {/* Progress by Subject */}
            <div className="col-span-2 bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">
                  Progres Mata Pelajaran
                </h3>
                <Link href="/progressbelajar" className="text-blue-600 text-sm font-medium hover:underline">
                  Lihat semua →
                </Link>
              </div>
              <div className="space-y-4">
                {[
                  {
                    name: "Matematika",
                    modules: 12,
                    progress: 72,
                    color: "bg-blue-500",
                    icon: "📐",
                  },
                  {
                    name: "Bahasa Indonesia",
                    modules: 12,
                    progress: 88,
                    color: "bg-purple-500",
                    icon: "📚",
                  },
                  {
                    name: "IPA",
                    modules: 15,
                    progress: 55,
                    color: "bg-green-500",
                    icon: "🔬",
                  },
                  {
                    name: "IPS",
                    modules: 8,
                    progress: 40,
                    color: "bg-orange-500",
                    icon: "🌍",
                  },
                ].map((subject) => (
                  <div key={subject.name}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span>{subject.icon}</span>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {subject.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {subject.modules} modul
                          </p>
                        </div>
                      </div>
                      <p className="text-sm font-bold text-gray-900">
                        {subject.progress}%
                      </p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className={`${subject.color} h-full rounded-full transition-all`}
                        style={{ width: `${subject.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Activity */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-6">
                Aktivitas Minggu Ini
              </h3>
              <div className="h-32 flex items-end justify-between gap-2">
                {[40, 60, 45, 80, 65, 75, 50].map((value, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center">
                    <div
                      className="w-full bg-blue-200 rounded-t-md relative"
                      style={{ height: `${(value / 80) * 100}%` }}
                    >
                      <div className="w-full h-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-md"></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      {["Sab", "Min", "Sen", "Sel", "Rab", "Kam", "Jum"][i]}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-600 mt-4 text-center">
                <span className="font-medium text-green-600">Naik 24%</span>{" "}
                dari minggu lalu
              </p>
            </div>
          </div>

          {/* Continue Learning and Notifications */}
          <div className="grid grid-cols-3 gap-6">
            {/* Continue Learning */}
            <div className="col-span-2 bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">
                  Lanjutkan Belajar
                </h3>
                <Link href="/materi" className="text-blue-600 text-sm font-medium hover:underline">
                  Lihat semua →
                </Link>
              </div>
              <div className="space-y-3">
                {[
                  {
                    icon: "📐",
                    title: "Persamaan Kuadrat",
                    subject: "Matematika",
                    time: "25 mnt",
                  },
                  {
                    icon: "📝",
                    title: "Teks Argumentasi",
                    subject: "Bhs. Indonesia",
                    time: "20 mnt",
                  },
                  {
                    icon: "🔬",
                    title: "Sistem Tata Surya",
                    subject: "IPA",
                    time: "35 mnt",
                  },
                  {
                    icon: "🌍",
                    title: "Perang Dunia II",
                    subject: "IPS",
                    time: "30 mnt",
                  },
                ].map((course, idx) => (
                  <button
                    key={idx}
                    suppressHydrationWarning
                    className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors border border-gray-100"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{course.icon}</span>
                      <div className="text-left">
                        <p className="text-sm font-medium text-gray-900">
                          {course.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          {course.subject} • {course.time}
                        </p>
                      </div>
                    </div>
                    <img
                      alt="Arrow"
                      src={imgIcon4}
                      className="w-4 h-4 text-gray-400"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Notifications Panel */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Notifikasi</h3>
                {notifications > 0 && (
                  <div className="bg-red-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {notifications}
                  </div>
                )}
              </div>
              <div className="space-y-3">
                {[
                  {
                    icon: "📊",
                    title: "Kuiz Matematika Bab 5 dimulai besok",
                    time: "5j lalu",
                  },
                  {
                    icon: "🏆",
                    title: "Kamu naik ke peringkat 3 leaderboard!",
                    time: "5j lalu",
                  },
                  {
                    icon: "📖",
                    title: "Materi baru: Sel & Jaringan Tubuhmu tersedia",
                    time: "1h lalu",
                  },
                  {
                    icon: "✨",
                    title: "Rekomendasi AI",
                    description:
                      "Coba Sistem Persamaan Linear — kamu hampir menguasainya!",
                    time: "Mulai Latihan →",
                    link: "/kuis"
                  },
                ].map((notif, idx) => (
                  <div
                    key={idx}
                    className="pb-3 border-b border-gray-100 last:border-0"
                  >
                    <div className="flex items-start gap-2">
                      <span>{notif.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-gray-900 line-clamp-2">
                          {notif.title}
                        </p>
                        {notif.description && (
                          <p className="text-xs text-gray-500 mt-1">
                            {notif.description}
                          </p>
                        )}
                        {notif.link ? (
                          <Link href={notif.link} className="text-xs text-blue-600 font-semibold hover:underline block mt-1">
                            {notif.time}
                          </Link>
                        ) : (
                          <p className="text-xs text-gray-400 mt-1">
                            {notif.time}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}