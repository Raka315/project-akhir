"use client";

import Sidebar from "@/components/Sidebar";
import Link from "next/link";

const imgIcon19 =
  "https://www.figma.com/api/mcp/asset/4fb186ee-27e8-4fbe-8d9e-f8932f118493";

interface Notification {
  id: number;
  title: string;
  description: string;
  emoji: string;
  time: string;
  bgColor: string;
  borderColor: string;
  isRead: boolean;
}

const notifications: Notification[] = [
  {
    id: 1,
    title: "Kuis Matematika Bab 5 dimulai besok!",
    description: "Jangan lupa siapkan dirimu untuk kuis besok pagi.",
    emoji: "📝",
    time: "2j lalu",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    isRead: false,
  },
  {
    id: 2,
    title: "Kamu naik ke peringkat #3!",
    description: "Kamu berhasil naik 1 tingkat di papan peringkat minggu ini.",
    emoji: "🏆",
    time: "5j lalu",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    isRead: false,
  },
  {
    id: 3,
    title: "Materi baru tersedia: Sel & Jaringan Tumbuhan",
    description: "Bu Sari Dewi baru saja menambahkan materi IPA bab 4.",
    emoji: "📚",
    time: "1h lalu",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    isRead: false,
  },
  {
    id: 4,
    title: "Pengingat: Target belajar harian",
    description: "Kamu baru mencapai 40 menit dari target 60 menit hari ini.",
    emoji: "⏰",
    time: "3h lalu",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    isRead: true,
  },
  {
    id: 5,
    title: "Balasan baru di forum",
    description: "Bu Sari Dewi menjawab pertanyaanmu tentang rumus ABC.",
    emoji: "💬",
    time: "4h lalu",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    isRead: true,
  },
  {
    id: 6,
    title: "Streak 7 hari berhasil!",
    description: "Selamat! Kamu berhasil belajar 7 hari berturut-turut.",
    emoji: "🏅",
    time: "1h lalu",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    isRead: true,
  },
];

export default function Notifikasi() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Sidebar />

      <main className="ml-64 pt-6 px-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Notifikasi</h1>
            <p className="text-sm text-gray-600 mt-1">3 belum dibaca</p>
          </div>
          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
            Tandai semua dibaca
          </button>
        </div>

        {/* Notifications List */}
        <div className="space-y-4 pb-6">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`${notification.bgColor} border ${notification.borderColor} border-solid rounded-2xl p-4 shadow-sm flex gap-4 items-start ${
                !notification.isRead ? "ring-2 ring-blue-400" : "opacity-70"
              }`}
            >
              {/* Emoji Icon */}
              <div className="text-3xl leading-none pt-1 shrink-0">
                {notification.emoji}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      {notification.title}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1">
                      {notification.description}
                    </p>
                    <div className="flex items-center gap-1 mt-3">
                      <img alt="time" className="w-3 h-3" src={imgIcon19} />
                      <p className="text-xs text-gray-500">
                        {notification.time}
                      </p>
                    </div>
                  </div>

                  {/* Unread Indicator */}
                  {!notification.isRead && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0 mt-1" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
