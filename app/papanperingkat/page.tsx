"use client";

import Sidebar from "@/components/Sidebar";
import {
  Trophy,
  Medal,
  Zap,
  Target,
  Star,
  BookOpen,
  Clock,
} from "lucide-react";

export default function PapanPeringkat() {
  const leaderboardData = [
    {
      rank: 1,
      name: "Anisa Maharani",
      score: 5420,
      badge: "🥇",
      status: "⬆️ 2",
      info: "2h 48 menit, 62 kuis",
    },
    {
      rank: 2,
      name: "Bima Saputra",
      score: 4980,
      badge: "🥈",
      status: "⬇️ 1",
      info: "15h 42 modul, 55 kuis",
    },
    {
      rank: 3,
      name: "Raka Adwya (Kamu)",
      score: 4720,
      badge: "🥉",
      status: "→",
      info: "7h 31 modul, 60 kuis",
      isCurrentUser: true,
    },
    {
      rank: 4,
      name: "Citra Dewi",
      score: 4230,
      badge: "4️⃣",
      status: "+1",
      info: "12h 35 modul, 45 kuis",
    },
    {
      rank: 5,
      name: "Deva Pratama",
      score: 3890,
      badge: "5️⃣",
      status: "⬇️ 3",
      info: "5h 30 modul, 40 kuis",
    },
    {
      rank: 6,
      name: "Eka Nurhayati",
      score: 3650,
      badge: "6️⃣",
      status: "+2",
      info: "8h 28 modul, 38 kuis",
    },
    {
      rank: 7,
      name: "Fajar Rizki",
      score: 3240,
      badge: "7️⃣",
      status: "+2",
      info: "3h 25 modul, 32 kuis",
    },
    {
      rank: 8,
      name: "Gita Purnama",
      score: 2980,
      badge: "8️⃣",
      status: "+4",
      info: "1h 22 modul, 29 kuis",
    },
    {
      rank: 9,
      name: "Hendra Wijaya",
      score: 2780,
      badge: "9️⃣",
      status: "-1",
      info: "3h 20 modul, 25 kuis",
    },
    {
      rank: 10,
      name: "Indah Pertiwi",
      score: 2540,
      badge: "🔟",
      status: "+1",
      info: "6h 18 modul, 22 kuis",
    },
  ];

  const topThree = leaderboardData.slice(0, 3);
  const myRank = leaderboardData[2];

  const achievements = [
    {
      id: 1,
      name: "Streak Master",
      description: "7 hari berturut-turut",
      icon: "🔥",
      completed: true,
    },
    {
      id: 2,
      name: "Quiz Champion",
      description: "50 kuis diselesaikan",
      icon: "🏆",
      completed: true,
    },
    {
      id: 3,
      name: "Modul Hunter",
      description: "38 modul dipelajari",
      icon: "📚",
      completed: true,
    },
    {
      id: 4,
      name: "Perfect Score",
      description: "Nilai 100 dalam satu kuis",
      icon: "💯",
      completed: false,
    },
    {
      id: 5,
      name: "Early Bird",
      description: "Belajar sebelum jam 7",
      icon: "🌅",
      completed: false,
    },
    {
      id: 6,
      name: "Night Owl",
      description: "Belajar setelah jam 21",
      icon: "🌙",
      completed: false,
    },
  ];

  const getStreakMessage = () => {
    return (
      <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🔥</span>
          <div>
            <p className="font-semibold text-orange-900">Tantangan Streak</p>
            <p className="text-sm text-orange-800 mt-1">
              Pertahankan streak 14 hari untuk unlock badge{" "}
              <strong>Streak Master</strong>
            </p>
            <p className="text-sm text-orange-600 mt-2">7 / 14 hari</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex w-full bg-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 flex-1 bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6 sticky top-0 z-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Papan Peringkat
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Bersaing dengan teman dan raih hadiah!
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-600">#{myRank.rank}</p>
              <p className="text-sm text-gray-600">{myRank.score} pts</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 border-t border-gray-200 pt-4">
            <button className="px-4 py-2 text-sm font-medium text-gray-900 border-b-2 border-blue-600 text-blue-600">
              Minggu Ini
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900">
              Bulan Ini
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900">
              All Time
            </button>
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="px-8 py-8 bg-gradient-to-b from-blue-50 to-transparent">
          <div className="flex items-flex-end justify-center gap-4 h-64 mb-6">
            {/* 2nd Place */}
            <div className="flex flex-col items-center">
              <div className="w-24 h-32 bg-gradient-to-b from-gray-300 to-gray-400 rounded-lg flex flex-col items-center justify-center text-white mb-3 shadow-lg">
                <span className="text-4xl mb-2">🥈</span>
                <span className="text-2xl font-bold">2</span>
              </div>
              <p className="text-sm font-semibold text-gray-900 text-center">
                {topThree[1].name}
              </p>
              <p className="text-xs text-gray-600">{topThree[1].score} pts</p>
            </div>

            {/* 1st Place (Tallest) */}
            <div className="flex flex-col items-center">
              <div className="w-28 h-48 bg-gradient-to-b from-yellow-400 to-yellow-500 rounded-lg flex flex-col items-center justify-center text-white mb-3 shadow-xl">
                <span className="text-5xl mb-2">🏆</span>
                <span className="text-4xl font-bold">1</span>
              </div>
              <p className="text-sm font-bold text-gray-900 text-center">
                {topThree[0].name}
              </p>
              <p className="text-xs text-gray-600 font-semibold">
                {topThree[0].score} pts
              </p>
            </div>

            {/* 3rd Place */}
            <div className="flex flex-col items-center">
              <div className="w-24 h-40 bg-gradient-to-b from-orange-300 to-orange-400 rounded-lg flex flex-col items-center justify-center text-white mb-3 shadow-lg">
                <span className="text-4xl mb-2">🥉</span>
                <span className="text-2xl font-bold">3</span>
              </div>
              <p className="text-sm font-semibold text-gray-900 text-center">
                {topThree[2].name}
              </p>
              <p className="text-xs text-gray-600">{topThree[2].score} pts</p>
            </div>
          </div>

          {/* Top 3 Stats */}
          <div className="grid grid-cols-3 gap-4">
            {topThree.map((person, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg p-4 border border-gray-200 text-center"
              >
                <p className="text-2xl mb-2">
                  {idx === 0
                    ? "⭐ 7 hari"
                    : idx === 1
                      ? "⭐ 4,730 pts"
                      : "⭐ 4,720 pts"}
                </p>
                <p className="text-xs text-gray-600">
                  {idx === 0 ? "Streak" : "Poin"}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Current Position Card */}
        {myRank.isCurrentUser && (
          <div className="px-8 py-6">
            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {myRank.rank}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">
                    {myRank.name}
                  </h3>
                  <p className="text-sm text-gray-600">{myRank.info}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-blue-600">
                    {myRank.score}
                  </p>
                  <p className="text-sm text-blue-600">poin</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Leaderboard Table */}
        <div className="px-8 py-6">
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide">
                      Rank
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide">
                      Nama
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wide">
                      Status
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wide">
                      Poin
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboardData.map((person, idx) => (
                    <tr
                      key={idx}
                      className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                        person.isCurrentUser ? "bg-blue-50" : ""
                      }`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{person.badge}</span>
                          <span className="font-semibold text-gray-900">
                            {person.rank}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {person.name}
                          </p>
                          <p className="text-xs text-gray-500">{person.info}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center whitespace-nowrap">
                        <span
                          className={`text-sm font-medium ${person.status.includes("⬆️") ? "text-green-600" : person.status.includes("⬇️") ? "text-red-600" : "text-gray-600"}`}
                        >
                          {person.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <p className="text-lg font-bold text-gray-900">
                          {person.score}
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="px-8 py-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Pencapaian</h2>

          {/* Streak Challenge */}
          <div className="mb-8">{getStreakMessage()}</div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`rounded-lg p-6 border-2 transition-all ${
                  achievement.completed
                    ? "bg-white border-green-200 shadow-md"
                    : "bg-gray-50 border-gray-200 opacity-60"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`text-5xl ${achievement.completed ? "" : "opacity-40"}`}
                  >
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {achievement.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {achievement.description}
                    </p>
                    {achievement.completed && (
                      <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                        <span>✓</span>
                        <span>Terbuka</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom padding */}
        <div className="h-12"></div>
      </div>
    </div>
  );
}
