"use client";

import Sidebar from "@/components/Sidebar";
import { Star, Trash2, Download, Share2 } from "lucide-react";

export default function MateriTersimpan() {
  const materials = [
    {
      id: 1,
      title: "Sistem Persamaan Linear Dua Variabel",
      subject: "Matematika",
      date: "25 Mei 2024",
      category: "Modul",
      pages: "8 halaman",
      icon: "📐",
    },
    {
      id: 2,
      title: "Teks Deskripsi dan Cara Menulisnya",
      subject: "Bahasa Indonesia",
      date: "24 Mei 2024",
      category: "Materi",
      pages: "12 halaman",
      icon: "📝",
    },
    {
      id: 3,
      title: "Sistem Pencernaan Manusia",
      subject: "IPA",
      date: "23 Mei 2024",
      category: "Video",
      pages: "15 menit",
      icon: "🔬",
    },
    {
      id: 4,
      title: "Kerajaan-Kerajaan di Nusantara",
      subject: "IPS",
      date: "22 Mei 2024",
      category: "Artikel",
      pages: "20 halaman",
      icon: "🏛️",
    },
    {
      id: 5,
      title: "Present Continuous Tense",
      subject: "Bahasa Inggris",
      date: "21 Mei 2024",
      category: "Soal",
      pages: "10 soal",
      icon: "🎓",
    },
    {
      id: 6,
      title: "Fotosintesis dan Respirasi",
      subject: "IPA",
      date: "20 Mei 2024",
      category: "Modul",
      pages: "18 halaman",
      icon: "🌿",
    },
  ];

  const subjectColors: Record<string, string> = {
    Matematika: "bg-blue-100 text-blue-700",
    "Bahasa Indonesia": "bg-purple-100 text-purple-700",
    IPA: "bg-green-100 text-green-700",
    IPS: "bg-orange-100 text-orange-700",
    "Bahasa Inggris": "bg-pink-100 text-pink-700",
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Modul":
        return "bg-blue-50 text-blue-600";
      case "Materi":
        return "bg-purple-50 text-purple-600";
      case "Video":
        return "bg-green-50 text-green-600";
      case "Artikel":
        return "bg-orange-50 text-orange-600";
      case "Soal":
        return "bg-pink-50 text-pink-600";
      default:
        return "bg-gray-50 text-gray-600";
    }
  };

  return (
    <div className="flex w-full bg-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 flex-1 bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Materi Tersimpan
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Akses semua materi yang kamu simpan dengan cepat
              </p>
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-medium">{materials.length} materi</span>{" "}
              disimpan
            </div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex gap-4">
            <div className="flex-1 flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-2.5">
              <span className="text-gray-400">🔍</span>
              <input
                type="text"
                placeholder="Cari materi tersimpan..."
                className="bg-transparent flex-1 outline-none text-sm text-gray-600 placeholder-gray-400"
              />
            </div>
            <select className="px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-600 bg-white hover:border-gray-300">
              <option>Semua Mata Pelajaran</option>
              <option>Matematika</option>
              <option>Bahasa Indonesia</option>
              <option>IPA</option>
              <option>IPS</option>
              <option>Bahasa Inggris</option>
            </select>
            <select className="px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-600 bg-white hover:border-gray-300">
              <option>Semua Tipe</option>
              <option>Modul</option>
              <option>Materi</option>
              <option>Video</option>
              <option>Artikel</option>
              <option>Soal</option>
            </select>
          </div>
        </div>

        {/* Materials Grid */}
        <div className="px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((material) => (
              <div
                key={material.id}
                className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow overflow-hidden group"
              >
                {/* Card Header with Icon */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 flex items-start justify-between">
                  <div className="text-4xl">{material.icon}</div>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity text-yellow-500 hover:text-yellow-600">
                    <Star className="w-5 h-5 fill-current" />
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${subjectColors[material.subject as keyof typeof subjectColors]}`}
                    >
                      {material.subject}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-gray-900 mb-3 line-clamp-2 h-9">
                    {material.title}
                  </h3>

                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <span
                      className={`px-2 py-1 rounded ${getCategoryColor(material.category)}`}
                    >
                      {material.category}
                    </span>
                    <span>{material.pages}</span>
                  </div>

                  <p className="text-xs text-gray-500 mb-4">
                    Disimpan: {material.date}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 transition-colors">
                      <Download className="w-4 h-4" />
                      Buka
                    </button>
                    <button className="flex items-center justify-center px-3 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button className="flex items-center justify-center px-3 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-red-50 transition-colors">
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Empty State would show here if no materials */}
        {materials.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="text-6xl mb-4">📚</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Belum Ada Materi Tersimpan
            </h2>
            <p className="text-gray-500">
              Mulai simpan materi yang menarik untuk akses cepat
            </p>
          </div>
        )}

        {/* Bottom padding */}
        <div className="h-12"></div>
      </div>
    </div>
  );
}
