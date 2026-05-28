"use client";

import Sidebar from "@/components/Sidebar";
import { Heart, MessageCircle, Eye, Bookmark, Share2, Flag, Search } from "lucide-react";

export default function ForumDiskusi() {
  const threads = [
    {
      id: 1,
      author: "Raka Adwya",
      avatar: "RA",
      subject: "Matematika",
      time: "2 jam",
      status: "Terjawab",
      title: "Cara mudah memahami rumus ABC persamaan kuadrat?",
      content: "Halo teman-teman, saya masih bingung dengan rumus abc. Kapan sebaiknya kita pakai rumus abc dan kapan memakai pemfaktoran? Tolong jelaskan dong 🙏",
      likes: 12,
      replies: 4,
      views: 87,
      tags: ["#persamaan kuadrat", "#rumus abc"],
    },
    {
      id: 2,
      author: "Tatia Sari",
      avatar: "TS",
      subject: "Bahasa Indonesia",
      time: "4 jam",
      status: "Terjawab",
      title: "Bedanya teks eksposisi dan teks argumentasi?",
      content: "Untuk UAS kami kita diminta bisa membedakan jenis-jenis teks. Saya masih kurang paham perbedaan eksposisi dan argumentasi. Ada yang bisa bantu?",
      likes: 8,
      replies: 3,
      views: 64,
      tags: ["#taks", "#bahasa indonesia"],
    },
    {
      id: 3,
      author: "Bu Sari Dewi",
      avatar: "BS",
      role: "Guru",
      subject: "IPA",
      time: "11 jam",
      title: "Tips mengerjakan soal fotosintesis yang mudah dingat",
      content: "Buat yang sering lupa proses fotosintesis, coba gunakan teknik mnemonik berikut yang sudah Bu Sari bagikan di kelas. Semoga bermanfaat!",
      likes: 45,
      replies: 12,
      views: 230,
      tags: ["#fotosintesis", "#tips belajar"],
    },
    {
      id: 4,
      author: "Rahmat Riyadi",
      avatar: "RR",
      subject: "Matematika",
      time: "6 jam",
      status: "Terjawab",
      title: "Latihan soal SPLDV mana yang paling efektif?",
      content: "Saya sudah coba modul 3 dan 4 tapi masih sering salah di soal substitusi. Kira-kira latihan mana yang lebih cocok untuk pemula?",
      likes: 5,
      replies: 2,
      views: 42,
      tags: ["#spldv", "#latihan soal"],
    },
    {
      id: 5,
      author: "Tesa Erika",
      avatar: "TE",
      subject: "IPS",
      time: "8 jam",
      title: "Diskusi: Dampak revolusi industri terhadap masyarakat modern",
      content: "Untuk tugas IPS, kita diminta mendiskusikan dampak revolusi industri. Menurut kalian, dampak positif dan negatif apa yang paling terasa hingga sekarang?",
      likes: 18,
      replies: 8,
      views: 115,
      tags: ["#ips", "#sejarah"],
    },
  ];

  const subjectColors: Record<string, string> = {
    Matematika: "bg-blue-100 text-blue-700",
    "Bahasa Indonesia": "bg-purple-100 text-purple-700",
    IPA: "bg-green-100 text-green-700",
    IPS: "bg-orange-100 text-orange-700",
    "Bahasa Inggris": "bg-pink-100 text-pink-700",
  };

  return (
    <div className="flex w-full bg-white">
      <Sidebar />

      <div className="ml-64 flex-1 bg-gray-50">
        <div className="bg-white border-b border-gray-200 px-8 py-6 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Forum Diskusi</h1>
              <p className="text-sm text-gray-500 mt-1">Tanya, diskusi, dan bagikan pengetahuan belajar</p>
            </div>
            <button className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
              <span>+</span>
              <span>Buat Postingan</span>
            </button>
          </div>
        </div>

        <div className="bg-white border-b border-gray-200 px-8 py-4 sticky top-16 z-10">
          <div className="flex gap-4 items-center">
            <div className="flex-1 flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-2.5">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Cari diskusi atau mata pelajaran..."
                className="bg-transparent flex-1 outline-none text-sm text-gray-600 placeholder-gray-400"
              />
            </div>
          </div>
        </div>

        <div className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex gap-2 flex-wrap">
            <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-full">
              Semua
            </button>
            {["Matematika", "IPA", "IPS", "Bhs. Indonesia", "Bhs. Inggris"].map((subject) => (
              <button
                key={subject}
                className="px-4 py-2 border border-gray-200 text-gray-600 text-sm font-medium rounded-full hover:border-blue-300 hover:bg-blue-50 transition-colors"
              >
                {subject}
              </button>
            ))}
          </div>
        </div>

        <div className="px-8 py-6 space-y-4">
          {threads.map((thread) => (
            <div
              key={thread.id}
              className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow p-6 cursor-pointer"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {thread.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-gray-900">{thread.author}</p>
                    {thread.role && (
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded">
                        {thread.role}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        subjectColors[thread.subject as keyof typeof subjectColors]
                      }`}
                    >
                      {thread.subject}
                    </span>
                    <span>⏱ {thread.time}</span>
                    {thread.status && (
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                        ✓ {thread.status}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{thread.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{thread.content}</p>
              </div>

              <div className="flex gap-2 mb-4 flex-wrap">
                {thread.tags.map((tag, idx) => (
                  <span key={idx} className="text-xs text-gray-500 hover:text-blue-600">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-6 text-sm text-gray-600">
                  <button className="flex items-center gap-2 hover:text-blue-600 transition-colors">
                    <Heart className="w-4 h-4" />
                    <span>{thread.likes}</span>
                  </button>
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    <span>{thread.replies} balasan</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    <span>{thread.views}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button className="p-2 text-gray-400 hover:text-yellow-500 transition-colors">
                    <Bookmark className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                    <Flag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-12"></div>
      </div>
    </div>
  );
}
