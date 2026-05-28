import React, { useState } from "react";
import { 
  Bookmark, Clock, Star, PlayCircle, BookOpen, Headphones, PenTool, 
  Download, CheckCircle2 // <-- Tambahan icon Download & CheckCircle2
} from "lucide-react";

export interface MateriData {
  id: number;
  type: string;
  title: string;
  subject: string;
  kelas: string;
  duration: number;
  rating: number;
  views: number;
  tags: string[];
  initialSaved?: boolean;
  isOfflineAvailable?: boolean;
  topColor?: string;
}

export default function MateriCard({ materi }: { materi: MateriData }) {
  // State untuk Bookmark
  const [isSaved, setIsSaved] = useState(materi.initialSaved);
  
  // State BARU untuk status Unduh/Tersimpan
  const [isDownloaded, setIsDownloaded] = useState(materi.isOfflineAvailable);

  const renderIcon = () => {
    switch (materi.type) {
      case "video": return <PlayCircle size={16} />;
      case "baca": return <BookOpen size={16} />;
      case "audio": return <Headphones size={16} />;
      case "latihan": return <PenTool size={16} />;
      default: return <BookOpen size={16} />;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
      <div className={`h-2 w-full ${materi.topColor || "bg-gray-200"}`}></div>
      
      <div className="p-5 flex flex-col flex-1">
        {/* Bagian Atas: Label Kategori */}
        <div className="flex justify-between items-start mb-3">
          <div className="flex gap-2 items-center">
            <span className="px-2.5 py-1 bg-gray-50 text-gray-600 text-xs font-bold rounded-lg flex items-center gap-1.5 uppercase tracking-wide border border-gray-100">
              {renderIcon()}
              {materi.type}
            </span>
          </div>
        </div>

        {/* Judul & Info Mata Pelajaran */}
        <h3 className="text-lg font-bold text-gray-900 leading-tight mb-1">
          {materi.title}
        </h3>
        <p className="text-sm text-gray-500 font-medium mb-4">
          {materi.subject} • {materi.kelas}
        </p>

        {/* Statistik Durasi & Rating */}
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-1.5">
            <Clock size={15} />
            <span>{materi.duration} mnt</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Star size={15} className="text-yellow-400" fill="currentColor" />
            <span className="font-medium text-gray-700">{materi.rating}</span>
          </div>
        </div>

        {/* Tag Topik */}
        <div className="flex flex-wrap gap-2 mb-4">
          {materi.tags.map((tag, index) => (
            <span key={index} className="text-xs text-gray-500 bg-gray-50 border border-gray-100 px-2 py-1 rounded-md">
              #{tag}
            </span>
          ))}
        </div>

        {/* Jarak fleksibel agar tombol selalu berada di bawah */}
        <div className="flex-1"></div>

        {/* BARU: Bagian Tombol Unduh & Bookmark di bawah */}
        <div className="flex items-center gap-3 pt-4 mt-2 border-t border-gray-100">
          
          {/* Tombol Unduh / Tersimpan */}
          <button 
            suppressHydrationWarning
            onClick={() => setIsDownloaded(!isDownloaded)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
              isDownloaded 
                ? "bg-green-50 text-green-600 border-green-200 hover:bg-green-100" 
                : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
            }`}
          >
            {isDownloaded ? (
              <>
                <CheckCircle2 size={18} />
                Tersimpan
              </>
            ) : (
              <>
                <Download size={18} />
                Unduh
              </>
            )}
          </button>

          {/* Tombol Bookmark */}
          <button 
            suppressHydrationWarning
            onClick={() => setIsSaved(!isSaved)}
            className="p-2.5 rounded-xl border border-gray-200 text-gray-400 hover:text-blue-500 hover:bg-gray-50 transition-colors"
          >
            <Bookmark size={20} fill={isSaved ? "currentColor" : "none"} className={isSaved ? "text-blue-500" : ""} />
          </button>
        </div>

      </div>
    </div>
  );
}