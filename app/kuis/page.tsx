"use client";

import { useState } from "react";
import { Star, Clock, BookOpen, ChevronRight, Trophy, Zap, Target } from "lucide-react";

type Difficulty = "Mudah" | "Sedang" | "Sulit";

interface KuisItem {
  id: number;
  title: string;
  subject: string;
  totalSoal: number;
  durasi: number; // menit
  poin: number;
  difficulty: Difficulty;
  isBookmarked: boolean;
  isCompleted?: boolean;
  score?: number;
}

const difficultyConfig: Record<
  Difficulty,
  { label: string; color: string; bg: string; dot: string }
> = {
  Mudah: {
    label: "Mudah",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    dot: "bg-emerald-400",
  },
  Sedang: {
    label: "Sedang",
    color: "text-amber-600",
    bg: "bg-amber-50",
    dot: "bg-amber-400",
  },
  Sulit: {
    label: "Sulit",
    color: "text-rose-600",
    bg: "bg-rose-50",
    dot: "bg-rose-400",
  },
};

const INITIAL_KUIS: KuisItem[] = [
  {
    id: 1,
    title: "Kuis Persamaan Kuadrat",
    subject: "Matematika",
    totalSoal: 3,
    durasi: 5,
    poin: 150,
    difficulty: "Sedang",
    isBookmarked: false,
    isCompleted: false,
  },
  {
    id: 2,
    title: "Latihan Teks Argumentasi",
    subject: "Bhs. Indonesia",
    totalSoal: 5,
    durasi: 8,
    poin: 100,
    difficulty: "Mudah",
    isBookmarked: false,
    isCompleted: false,
  },
  {
    id: 3,
    title: "Soal Fotosintesis",
    subject: "IPA",
    totalSoal: 4,
    durasi: 6,
    poin: 200,
    difficulty: "Sulit",
    isBookmarked: false,
    isCompleted: false,
  },
  {
    id: 4,
    title: "Latihan SPLDV",
    subject: "Matematika",
    totalSoal: 6,
    durasi: 12,
    poin: 180,
    difficulty: "Sedang",
    isBookmarked: false,
    isCompleted: true,
    score: 90,
  },
  {
    id: 5,
    title: "Grammar: Tenses",
    subject: "Bhs. Inggris",
    totalSoal: 10,
    durasi: 15,
    poin: 120,
    difficulty: "Mudah",
    isBookmarked: false,
    isCompleted: true,
    score: 75,
  },
  {
    id: 6,
    title: "Soal Sejarah Kemerdekaan",
    subject: "IPS",
    totalSoal: 8,
    durasi: 10,
    poin: 160,
    difficulty: "Sedang",
    isBookmarked: false,
    isCompleted: false,
  },
];

const SUBJECT_COLORS: Record<string, string> = {
  Matematika: "bg-blue-100 text-blue-700",
  "Bhs. Indonesia": "bg-purple-100 text-purple-700",
  IPA: "bg-teal-100 text-teal-700",
  "Bhs. Inggris": "bg-indigo-100 text-indigo-700",
  IPS: "bg-orange-100 text-orange-700",
  PKN: "bg-red-100 text-red-700",
};

export default function KuisLatihanPage() {
  const [kuisList, setKuisList] = useState<KuisItem[]>(INITIAL_KUIS);
  const [activeFilter, setActiveFilter] = useState<"semua" | "belum" | "selesai">("semua");
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filtered = kuisList.filter((k) => {
    if (activeFilter === "belum") return !k.isCompleted;
    if (activeFilter === "selesai") return k.isCompleted;
    return true;
  });

  const toggleBookmark = (id: number) => {
    setKuisList((prev) =>
      prev.map((k) => (k.id === id ? { ...k, isBookmarked: !k.isBookmarked } : k))
    );
  };

  const totalPoin = kuisList
    .filter((k) => k.isCompleted)
    .reduce((acc, k) => acc + k.poin, 0);

  const selesaiCount = kuisList.filter((k) => k.isCompleted).length;

  return (
  <div className="min-h-screen bg-white font-sans">
    <div className="max-w-3xl mx-auto px-6 py-10">

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                Kuis &amp; Latihan
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Uji pemahaman kamu dengan soal adaptif
              </p>
            </div>

            {/* Stats chips */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-white border border-gray-100 shadow-sm rounded-xl px-3 py-1.5">
                <Trophy size={13} className="text-amber-500" />
                <span className="text-xs font-semibold text-gray-700">
                  {totalPoin} pts
                </span>
              </div>
              <div className="flex items-center gap-1.5 bg-white border border-gray-100 shadow-sm rounded-xl px-3 py-1.5">
                <Target size={13} className="text-blue-500" />
                <span className="text-xs font-semibold text-gray-700">
                  {selesaiCount}/{kuisList.length}
                </span>
              </div>
            </div>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1 mt-6 bg-white border border-gray-100 shadow-sm rounded-xl p-1 w-fit">
            {(
              [
                { key: "semua", label: "Semua" },
                { key: "belum", label: "Belum Dikerjakan" },
                { key: "selesai", label: "Selesai" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeFilter === tab.key
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Kuis List */}
        <div className="flex flex-col gap-2">
          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400 text-sm">
              Tidak ada kuis ditemukan.
            </div>
          )}

          {filtered.map((kuis, index) => {
            const diff = difficultyConfig[kuis.difficulty];
            const subjectColor =
              SUBJECT_COLORS[kuis.subject] ?? "bg-gray-100 text-gray-600";
            const isHovered = hoveredId === kuis.id;

            return (
              <div
                key={kuis.id}
                onMouseEnter={() => setHoveredId(kuis.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`
                  relative bg-white border rounded-2xl px-5 py-4
                  flex items-center gap-4 cursor-pointer select-none
                  transition-all duration-200
                  ${isHovered
                    ? "border-blue-200 shadow-md shadow-blue-50 -translate-y-0.5"
                    : "border-gray-100 shadow-sm"
                  }
                  ${kuis.isCompleted ? "opacity-80" : ""}
                `}
                style={{ animationDelay: `${index * 60}ms` }}
              >
                {/* Bookmark / Star icon */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleBookmark(kuis.id);
                  }}
                  className={`
                    shrink-0 w-10 h-10 rounded-xl flex items-center justify-center
                    border transition-all duration-200
                    ${
                      kuis.isBookmarked
                        ? "bg-amber-50 border-amber-200 text-amber-500"
                        : isHovered
                        ? "bg-blue-50 border-blue-100 text-blue-400"
                        : "bg-gray-50 border-gray-100 text-gray-300"
                    }
                  `}
                  title={kuis.isBookmarked ? "Hapus bookmark" : "Bookmark"}
                >
                  <Star
                    size={16}
                    fill={kuis.isBookmarked ? "currentColor" : "none"}
                  />
                </button>

                {/* Main content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <h3
                      className={`text-sm font-semibold leading-snug ${
                        kuis.isCompleted ? "text-gray-500" : "text-gray-800"
                      }`}
                    >
                      {kuis.title}
                    </h3>
                    {kuis.isCompleted && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded-full">
                        ✓ Selesai {kuis.score && `· ${kuis.score}`}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 flex-wrap mt-1">
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${subjectColor}`}
                    >
                      {kuis.subject}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <BookOpen size={11} />
                      {kuis.totalSoal} soal
                    </span>
                    <span className="text-gray-300 text-xs">•</span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock size={11} />
                      {kuis.durasi} mnt
                    </span>
                  </div>
                </div>

                {/* Right: poin + difficulty */}
                <div className="shrink-0 text-right flex flex-col items-end gap-1">
                  <span className="text-sm font-bold text-amber-500 flex items-center gap-1">
                    <Zap size={13} className="text-amber-400" />+{kuis.poin} pts
                  </span>
                  <span
                    className={`text-[11px] font-semibold flex items-center gap-1.5 ${diff.color}`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${diff.dot}`}
                    />
                    {diff.label}
                  </span>
                </div>

                {/* Chevron */}
                <ChevronRight
                  size={16}
                  className={`shrink-0 transition-all duration-200 ${
                    isHovered
                      ? "text-blue-400 translate-x-0.5"
                      : "text-gray-200"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
