"use client";

import { useState } from "react";
import Link from "next/link";

const imgIcon =
  "https://www.figma.com/api/mcp/asset/d07e14a4-8fed-43c6-a1da-ebef8ab7f14c";
const imgIcon1 =
  "https://www.figma.com/api/mcp/asset/9ec3ca0f-0407-4561-8dad-c6f1389e913e";
const imgIcon2 =
  "https://www.figma.com/api/mcp/asset/80b677ec-edc1-443d-a412-73991af25874";
const imgVector =
  "https://www.figma.com/api/mcp/asset/5e452ebd-0da1-4d4f-a880-72062ebb8538";
const imgVector1 =
  "https://www.figma.com/api/mcp/asset/18af034f-d34d-4afb-9bfa-566e305a4501";

export default function Signup() {
  const [userType, setUserType] = useState<"siswa" | "guru">("siswa");
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="flex h-full w-full">
      {/* Left Side - Branding */}
      <div
        className="flex flex-col justify-between p-12 w-1/2"
        style={{
          backgroundImage:
            "linear-gradient(151.90202514617127deg, rgb(30, 58, 138) 0%, rgb(30, 64, 175) 40%, rgb(37, 99, 235) 100%)",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-white/20 rounded-2xl">
            <img alt="Pintar Logo" src={imgIcon} className="w-6 h-6" />
          </div>
          <h1 className="text-white text-2xl font-bold">Pintar</h1>
        </div>

        {/* Main Content */}
        <div>
          {/* Badge */}
          <div className="flex items-center gap-2 mb-8 bg-white/10 rounded-full w-fit px-4 py-2">
            <div className="w-2 h-2 bg-[#05df72] rounded-full"></div>
            <span className="text-white text-sm">
              SDG 4 — Quality Education
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-white text-5xl font-bold mb-12 leading-tight">
            Belajar Lebih
            <br />
            <span className="text-[#ffdf20]">Pintar,</span>
            <br />
            Lebih Mudah.
          </h2>

          {/* Description */}
          <p className="text-[#dbeafe] text-lg leading-relaxed mb-12 max-w-md">
            Platform pendidikan digital inklusif untuk siswa SMP/SMA di seluruh
            Indonesia. Materi terstandar, kuis adaptif, dan pantau progres
            belajarmu.
          </p>
        </div>

        {/* Stats */}
        <div className="flex gap-6">
          <div className="bg-white/10 rounded-2xl p-4 w-52">
            <p className="text-[#ffdf20] text-2xl font-bold">10K+</p>
            <p className="text-[#dbeafe] text-sm">Siswa Aktif</p>
          </div>
          <div className="bg-white/10 rounded-2xl p-4 w-52">
            <p className="text-[#ffdf20] text-2xl font-bold">500+</p>
            <p className="text-[#dbeafe] text-sm">Modul Materi</p>
          </div>
          <div className="bg-white/10 rounded-2xl p-4 w-52">
            <p className="text-[#ffdf20] text-2xl font-bold">98%</p>
            <p className="text-[#dbeafe] text-sm">Tingkat Kepuasan</p>
          </div>
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="flex items-center justify-center w-1/2 bg-gray-50 p-12">
        <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
          {/* Header */}
          <h3 className="text-[#101828] text-xl font-semibold mb-2">
            Buat Akun Baru
          </h3>
          <p className="text-[#6a7282] text-sm mb-6">
            Daftar dan mulai perjalanan belajarmu
          </p>

          {/* User Type Tabs */}
          <div className="flex gap-2 bg-gray-100 rounded-2xl p-1 mb-8">
            <button
              onClick={() => setUserType("siswa")}
              className={`flex-1 py-3 rounded-2xl font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                userType === "siswa"
                  ? "bg-white text-[#1447e6] shadow-md"
                  : "bg-transparent text-[#6a7282]"
              }`}
            >
              <img alt="Siswa" src={imgIcon1} className="w-4 h-4" />
              Siswa
            </button>
            <button
              onClick={() => setUserType("guru")}
              className={`flex-1 py-3 rounded-2xl font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                userType === "guru"
                  ? "bg-white text-[#1447e6] shadow-md"
                  : "bg-transparent text-[#6a7282]"
              }`}
            >
              <img alt="Guru" src={imgIcon2} className="w-4 h-4" />
              Guru
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 mb-6">
            {/* Full Name Input */}
            <div>
              <label className="block text-[#364153] text-sm font-medium mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Masukkan nama lengkap"
                className="w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-[#364153] text-sm font-medium mb-2">
                Email / Username
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="siswa@sekolah.sch.id"
                className="w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-[#364153] text-sm font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <img
                    alt="Toggle password"
                    src={showPassword ? imgVector1 : imgVector}
                    className="w-5 h-5"
                  />
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#1e40af] to-[#2563eb] text-white font-medium rounded-2xl hover:opacity-90 transition-opacity mt-6"
            >
              Daftar Sekarang
            </button>
          </form>

          {/* Sign In Link */}
          <p className="text-center text-sm text-[#6a7282] mb-6">
            Sudah punya akun?{" "}
            <Link
              href="/login"
              className="text-[#155dfc] font-medium hover:underline"
            >
              Masuk
            </Link>
          </p>

          {/* Demo Quick Login */}
          <div className="bg-yellow-50 border border-yellow-300 rounded-2xl p-4">
            <p className="text-[#973c00] text-xs font-medium mb-3">
              Demo cepat — klik untuk masuk sebagai:
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setUserType("siswa");
                  setFullName("Siswa Demo");
                  setEmail("siswa@demo.com");
                  setPassword("demo123");
                }}
                className="flex-1 px-3 py-2 bg-white border border-yellow-400 text-[#973c00] text-xs font-medium rounded-xl hover:bg-yellow-50 transition-colors"
              >
                Siswa
              </button>
              <button
                onClick={() => {
                  setUserType("guru");
                  setFullName("Guru Demo");
                  setEmail("guru@demo.com");
                  setPassword("demo123");
                }}
                className="flex-1 px-3 py-2 bg-white border border-yellow-400 text-[#973c00] text-xs font-medium rounded-xl hover:bg-yellow-50 transition-colors"
              >
                Guru
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
