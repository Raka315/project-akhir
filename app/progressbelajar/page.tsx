"use client";

import Sidebar from "@/components/Sidebar";

export default function ProgressBelajar() {
  // Asset URLs from Figma
  const imgIcon =
    "https://www.figma.com/api/mcp/asset/49fadf38-29ce-4cad-8ce5-3867759d7303";
  const imgIcon11 =
    "https://www.figma.com/api/mcp/asset/dbbbee65-003d-4159-95ae-ec940e6191ff";
  const imgIcon12 =
    "https://www.figma.com/api/mcp/asset/1c010dcd-a83e-40c1-abb1-841fc6f4f4d0";
  const imgIcon16 =
    "https://www.figma.com/api/mcp/asset/3c0620fa-fa90-4b26-b969-30a31ca04b3c";
  const imgIcon17 =
    "https://www.figma.com/api/mcp/asset/4bb1eb84-4cbb-449f-b716-322f8e1ca513";
  const imgIcon20 =
    "https://www.figma.com/api/mcp/asset/9ce7bc61-03b1-4650-b4b3-6fa2c5881b59";
  const imgIcon21 =
    "https://www.figma.com/api/mcp/asset/b51a5b9e-34f5-4397-aded-af22545b08ff";
  const imgIcon22 =
    "https://www.figma.com/api/mcp/asset/f119098a-1866-4100-8302-05f8ba70015c";
  const imgIcon23 =
    "https://www.figma.com/api/mcp/asset/f6e7e3aa-f513-498b-a394-b25f10293858";
  const imgGroup =
    "https://www.figma.com/api/mcp/asset/de79a09e-4c23-4f48-b8d5-79562ef56b85";

  return (
    <div className="flex w-full bg-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 flex-1 bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center gap-3 mb-2">
            <img src={imgIcon} alt="Logo" className="w-5 h-5" />
            <span className="text-sm font-medium text-gray-600">
              Progres Belajar
            </span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Proses Belajar</h1>
          <p className="text-sm text-gray-500 mt-1">
            Pantau perkembangan belajarmu secara detail
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-2.5 max-w-md">
            <span className="text-gray-400">🔍</span>
            <input
              type="text"
              placeholder="Cari materi, topik, soal..."
              className="bg-transparent flex-1 outline-none text-sm text-gray-600 placeholder-gray-400"
            />
            <kbd className="text-xs text-gray-500 bg-white px-2 py-1 rounded border border-gray-200">
              ⌘ K
            </kbd>
          </div>
        </div>

        {/* Top Section with Icons */}
        <div className="px-8 py-6 flex items-center justify-between bg-white border-b border-gray-200">
          <div className="flex items-center gap-4">
            <img
              src={imgIcon11}
              alt="Notification"
              className="w-5 h-5 text-gray-600 cursor-pointer"
            />
            <img
              src={imgIcon12}
              alt="Mode"
              className="w-5 h-5 text-gray-600 cursor-pointer"
            />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
              RA
            </div>
            <span className="text-sm font-medium text-gray-900">Raka</span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="px-8 py-6 grid grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <img
                src={imgIcon16}
                alt="Time"
                className="w-6 h-6 text-gray-400"
              />
            </div>
            <p className="text-3xl font-bold text-gray-900">375 mnt</p>
            <p className="text-sm text-gray-500 mt-1">
              Total Belajar minggu ini
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <img
                src={imgIcon17}
                alt="Tasks"
                className="w-6 h-6 text-gray-400"
              />
            </div>
            <p className="text-3xl font-bold text-gray-900">118</p>
            <p className="text-sm text-gray-500 mt-1">
              Soal Diselesaikan minggu ini
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <img
                src={imgIcon20}
                alt="Score"
                className="w-6 h-6 text-gray-400"
              />
            </div>
            <p className="text-3xl font-bold text-gray-900">79</p>
            <p className="text-sm text-gray-500 mt-1">
              Rata-rata Skor dari semua kuis
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <img
                src={imgIcon21}
                alt="Modules"
                className="w-6 h-6 text-gray-400"
              />
            </div>
            <p className="text-3xl font-bold text-gray-900">34</p>
            <p className="text-sm text-gray-500 mt-1">
              Modul Selesai dari 53 total
            </p>
          </div>
        </div>

        {/* Activity Chart Section */}
        <div className="px-8 py-6">
          <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-6">
              Aktivitas 7 Hari Terakhir
            </h2>
            <div className="h-64">
              <img
                src={imgGroup}
                alt="Activity Chart"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Course Details Section */}
        <div className="px-8 py-6">
          <div className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-6">
              Detail per Mata Pelajaran
            </h2>

            {/* Matematika */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">Matematika</span>
                <span className="text-sm text-gray-500">
                  15 soal Rata-rata: 82{" "}
                  <span className="text-green-600">72%</span>
                </span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600"
                  style={{ width: "72%" }}
                ></div>
              </div>
            </div>

            {/* Bahasa Indonesia */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">
                  Bahasa Indonesia
                </span>
                <span className="text-sm text-gray-500">
                  12 soal Rata-rata: 91{" "}
                  <span className="text-purple-600">88%</span>
                </span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-purple-600"
                  style={{ width: "88%" }}
                ></div>
              </div>
            </div>

            {/* IPA */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">IPA</span>
                <span className="text-sm text-gray-500">
                  8 soal Rata-rata: 74{" "}
                  <span className="text-green-600">55%</span>
                </span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-600"
                  style={{ width: "55%" }}
                ></div>
              </div>
            </div>

            {/* IPS */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">IPS</span>
                <span className="text-sm text-gray-500">
                  8 soal Rata-rata: 68{" "}
                  <span className="text-orange-500">40%</span>
                </span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-orange-500"
                  style={{ width: "40%" }}
                ></div>
              </div>
            </div>

            {/* Bahasa Inggris */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">Bhs. Inggris</span>
                <span className="text-sm text-gray-500">
                  10 soal Rata-rata: 78{" "}
                  <span className="text-pink-600">63%</span>
                </span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-pink-600"
                  style={{ width: "63%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom padding */}
        <div className="h-12"></div>
      </div>
    </div>
  );
}
