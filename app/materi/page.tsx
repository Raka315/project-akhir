"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, WifiOff, ChevronDown } from "lucide-react";
import MateriCard, { MateriData } from "@/components/MateriCard";

const ALL_MATERI: MateriData[] = [
  {
    id: 1,
    type: "video",
    title: "Persamaan Kuadrat & Akar-Akarnya",
    subject: "Matematika",
    kelas: "Kelas 9",
    duration: 28,
    rating: 4.8,
    views: 1240,
    tags: ["aljabar", "persamaan"],
    initialSaved: true,
    isOfflineAvailable: true,
    topColor: "bg-green-400",
  },
  {
    id: 2,
    type: "video",
    title: "Sel: Unit Dasar Kehidupan",
    subject: "IPA",
    kelas: "Kelas 7",
    duration: 22,
    rating: 4.7,
    views: 980,
    tags: ["biologi", "sel"],
    initialSaved: false,
    isOfflineAvailable: false,
    topColor: "bg-blue-400",
  },
  {
    id: 3,
    type: "baca",
    title: "Teks Argumentasi & Struktur",
    subject: "Bhs. Indonesia",
    kelas: "Kelas 8",
    duration: 15,
    rating: 4.6,
    views: 750,
    tags: ["teks", "argumentasi"],
    initialSaved: true,
    isOfflineAvailable: true,
    topColor: "bg-purple-400",
  },
  {
    id: 4,
    type: "baca",
    title: "Perang Kemerdekaan Indonesia",
    subject: "IPS",
    kelas: "Kelas 8",
    duration: 20,
    rating: 4.5,
    views: 620,
    tags: ["sejarah", "kemerdekaan"],
    initialSaved: false,
    topColor: "bg-orange-400",
  },
  {
    id: 5,
    type: "audio",
    title: "Speaking: Daily Conversation",
    subject: "Bhs. Inggris",
    kelas: "Kelas 10",
    duration: 18,
    rating: 4.9,
    views: 1580,
    tags: ["speaking", "conversation"],
    initialSaved: false,
    topColor: "bg-teal-400",
  },
  {
    id: 6,
    type: "latihan",
    title: "Latihan Soal SPLDV Lengkap",
    subject: "Matematika",
    kelas: "Kelas 8",
    duration: 45,
    rating: 4.7,
    views: 2100,
    tags: ["soal", "spldv"],
    initialSaved: true,
    isOfflineAvailable: false,
    topColor: "bg-yellow-400",
  },
  {
    id: 7,
    type: "baca",
    title: "Hak & Kewajiban Warga Negara",
    subject: "PKN",
    kelas: "Kelas 7",
    duration: 12,
    rating: 4.3,
    views: 430,
    tags: ["hak", "kewajiban"],
    initialSaved: false,
    topColor: "bg-red-400",
  },
  {
    id: 8,
    type: "video",
    title: "Sistem Tata Surya & Planet",
    subject: "IPA",
    kelas: "Kelas 7",
    duration: 35,
    rating: 4.8,
    views: 1690,
    tags: ["astronomi", "tata surya"],
    initialSaved: false,
    topColor: "bg-indigo-400",
  },
  {
    id: 9,
    type: "video",
    title: "Fungsi Komposisi & Invers",
    subject: "Matematika",
    kelas: "Kelas 11",
    duration: 40,
    rating: 4.6,
    views: 760,
    tags: ["fungsi", "invers"],
    initialSaved: false,
    topColor: "bg-green-400",
  },
  {
    id: 10,
    type: "latihan",
    title: "Grammar: Tenses & Usage",
    subject: "Bhs. Inggris",
    kelas: "Kelas 9",
    duration: 30,
    rating: 4.5,
    views: 1340,
    tags: ["grammar", "tenses"],
    initialSaved: true,
    isOfflineAvailable: true,
    topColor: "bg-orange-400",
  },
];

const OFFLINE_COUNT = ALL_MATERI.filter((m) => m.isOfflineAvailable).length;

export default function MateriPelajaranPage() {
  const [query, setQuery] = useState("");
  const [offlineMode, setOfflineMode] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [activeType, setActiveType] = useState<string>("semua");

  const filtered = useMemo(() => {
    return ALL_MATERI.filter((m) => {
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.tags.some((t: string | string[]) => t.includes(q));
      const matchesOffline = !offlineMode || m.isOfflineAvailable;
      const matchesType = activeType === "semua" || m.type === activeType;
      return matchesQuery && matchesOffline && matchesType;
    });
  }, [query, offlineMode, activeType]);

  const typeOptions = [
    { value: "semua", label: "Semua" },
    { value: "video", label: "Video" },
    { value: "baca", label: "Baca" },
    { value: "audio", label: "Audio" },
    { value: "latihan", label: "Latihan" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Materi Pelajaran</h1>
          <p className="text-sm text-gray-500 mt-1">
            {ALL_MATERI.length} materi tersedia •{" "}
            <span className="text-gray-600">
              {OFFLINE_COUNT} tersimpan offline
            </span>
          </p>
        </div>

        {/* Search + Filter Bar */}
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari materi, topik, atau kata kunci..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition"
            />
          </div>

          {/* Filter button */}
          <div className="relative">
            <button
              onClick={() => setShowFilter((v) => !v)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 hover:bg-gray-50 transition"
            >
              <SlidersHorizontal size={15} />
              Filter
              <ChevronDown
                size={13}
                className={`transition-transform ${showFilter ? "rotate-180" : ""}`}
              />
            </button>
            {showFilter && (
              <div className="absolute right-0 top-12 z-20 bg-white rounded-2xl shadow-lg border border-gray-100 p-3 w-44 flex flex-col gap-1">
                {typeOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setActiveType(opt.value);
                      setShowFilter(false);
                    }}
                    className={`text-left px-3 py-2 rounded-xl text-sm transition ${
                      activeType === opt.value
                        ? "bg-blue-50 text-blue-600 font-medium"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Offline mode toggle */}
          <button
            onClick={() => setOfflineMode((v) => !v)}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
              offlineMode
                ? "bg-gray-800 text-white border-gray-800"
                : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
            }`}
          >
            <WifiOff size={15} />
            Mode Offline
          </button>
        </div>

        {/* Results info */}
        {(query || activeType !== "semua" || offlineMode) && (
          <p className="text-xs text-gray-400 mb-4">
            Menampilkan {filtered.length} materi
            {activeType !== "semua" && ` · Tipe: ${activeType}`}
            {offlineMode && " · Hanya offline"}
            {query && ` · Pencarian: "${query}"`}
          </p>
        )}

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((m) => (
              <MateriCard key={m.id} materi={m} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-gray-400">
            <Search size={40} className="mb-3 opacity-30" />
            <p className="text-sm">Tidak ada materi ditemukan</p>
            <button
              onClick={() => {
                setQuery("");
                setActiveType("semua");
                setOfflineMode(false);
              }}
              className="mt-3 text-xs text-blue-500 hover:underline"
            >
              Reset filter
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
