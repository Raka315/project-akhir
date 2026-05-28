"use client";

import { useState } from "react";
import {
  Play,
  Star,
  FileText,
  Trash2,
  WifiOff,
  HardDrive,
  Clock,
  ChevronRight,
} from "lucide-react";

type FileType = "video" | "latihan" | "baca" | "audio";

interface OfflineFile {
  id: number;
  title: string;
  subject: string;
  size: number; // MB
  downloadedAt: string;
  type: FileType;
}

const STORAGE_TOTAL = 2048; // MB (2 GB)

const INITIAL_FILES: OfflineFile[] = [
  { id: 1, title: "Persamaan Kuadrat & Akar-Akarnya", subject: "Matematika", size: 45, downloadedAt: "Hari ini", type: "video" },
  { id: 2, title: "Latihan Soal SPLDV Lengkap", subject: "Matematika", size: 1, downloadedAt: "Kemarin", type: "latihan" },
  { id: 3, title: "Teks Argumentasi & Struktur", subject: "Bhs. Indonesia", size: 2, downloadedAt: "3 hari lalu", type: "baca" },
  { id: 4, title: "Grammar: Tenses & Usage", subject: "Bhs. Inggris", size: 1, downloadedAt: "1 minggu lalu", type: "latihan" },
];

const TYPE_CONFIG: Record<FileType, { icon: React.ReactNode; bg: string; color: string }> = {
  video:   { icon: <Play size={16} fill="currentColor" />, bg: "bg-blue-50", color: "text-blue-500" },
  latihan: { icon: <Star size={16} />, bg: "bg-amber-50", color: "text-amber-500" },
  baca:    { icon: <FileText size={16} />, bg: "bg-purple-50", color: "text-purple-500" },
  audio:   { icon: <Play size={16} fill="currentColor" />, bg: "bg-teal-50", color: "text-teal-500" },
};

const SUBJECT_COLOR: Record<string, string> = {
  Matematika: "text-blue-600",
  "Bhs. Indonesia": "text-purple-600",
  IPA: "text-teal-600",
  "Bhs. Inggris": "text-indigo-600",
  IPS: "text-orange-600",
  PKN: "text-red-600",
};

function formatSize(mb: number) {
  return mb >= 1024 ? `${(mb / 1024).toFixed(1)} GB` : `${mb} MB`;
}

export default function UnduhOfflinePage() {
  const [files, setFiles] = useState<OfflineFile[]>(INITIAL_FILES);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const totalUsed = files.reduce((acc, f) => acc + f.size, 0);
  const usedPercent = Math.min((totalUsed / STORAGE_TOTAL) * 100, 100);
  const remaining = STORAGE_TOTAL - totalUsed;

  const handleDelete = (id: number) => {
    setDeletingId(id);
    setTimeout(() => {
      setFiles((prev) => prev.filter((f) => f.id !== id));
      setDeletingId(null);
    }, 350);
  };

  return (
    <div className="min-h-screen bg-gray-50/60 font-sans">
      <div className="max-w-3xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              Unduhan Offline
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              {files.length} file • Total {formatSize(totalUsed)}
            </p>
          </div>

          {/* Siap Offline badge */}
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm font-semibold px-4 py-2 rounded-xl">
            <WifiOff size={14} />
            Siap Offline
          </div>
        </div>

        {/* Storage Card */}
        <div className="bg-white border border-gray-100 shadow-sm rounded-2xl px-6 py-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
              <HardDrive size={15} className="text-gray-400" />
              Ruang Penyimpanan
            </div>
            <span className="text-sm text-gray-500">
              <span className="font-semibold text-gray-800">{formatSize(totalUsed)}</span>
              {" / "}
              <span>2 GB terpakai</span>
            </span>
          </div>

          {/* Progress bar */}
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${usedPercent}%` }}
            />
          </div>

          <p className="text-xs text-gray-400 mt-2">
            Masih tersedia {formatSize(remaining)} ruang penyimpanan
          </p>
        </div>

        {/* File List */}
        <div className="flex flex-col gap-px bg-white border border-gray-100 shadow-sm rounded-2xl overflow-hidden">
          {files.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400 gap-3">
              <WifiOff size={36} className="opacity-30" />
              <p className="text-sm">Belum ada file yang diunduh</p>
            </div>
          )}

          {files.map((file, index) => {
            const cfg = TYPE_CONFIG[file.type];
            const subjColor = SUBJECT_COLOR[file.subject] ?? "text-gray-500";
            const isDeleting = deletingId === file.id;
            const isHovered = hoveredId === file.id;
            const isLast = index === files.length - 1;

            return (
              <div
                key={file.id}
                onMouseEnter={() => setHoveredId(file.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`
                  flex items-center gap-4 px-5 py-4 transition-all duration-300
                  ${!isLast ? "border-b border-gray-50" : ""}
                  ${isHovered ? "bg-gray-50/80" : "bg-white"}
                  ${isDeleting ? "opacity-0 scale-95" : "opacity-100 scale-100"}
                `}
              >
                {/* Type icon */}
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.bg} ${cfg.color}`}
                >
                  {cfg.icon}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">
                    {file.title}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1 flex-wrap">
                    <span className={`font-medium ${subjColor}`}>{file.subject}</span>
                    <span className="text-gray-200">•</span>
                    <span>{formatSize(file.size)}</span>
                    <span className="text-gray-200">•</span>
                    <span className="flex items-center gap-1">
                      <Clock size={10} />
                      Diunduh {file.downloadedAt}
                    </span>
                  </p>
                </div>

                {/* Actions */}
                <div
                  className={`flex items-center gap-2 transition-opacity duration-200 ${
                    isHovered ? "opacity-100" : "opacity-40"
                  }`}
                >
                  {/* Play/Open button */}
                  <button
                    title="Buka materi"
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors"
                  >
                    <Play size={14} fill="currentColor" />
                  </button>

                  {/* Delete button */}
                  <button
                    onClick={() => handleDelete(file.id)}
                    title="Hapus unduhan"
                    className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <ChevronRight
                  size={15}
                  className={`flex-shrink-0 transition-all duration-200 ${
                    isHovered ? "text-gray-300 translate-x-0.5" : "text-gray-150"
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Storage tip */}
        {files.length > 0 && (
          <p className="text-xs text-gray-400 text-center mt-5">
            Tekan ikon{" "}
            <span className="inline-flex items-center gap-1 align-middle text-rose-400">
              <Trash2 size={11} />
            </span>{" "}
            untuk menghapus file dari penyimpanan offline
          </p>
        )}
      </div>
    </div>
  );
}
