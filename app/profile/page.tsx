"use client";

import { useMemo, useState } from "react";
import { Award, Bell, BookOpen, CalendarClock, CircleUserRound, KeyRound, Mail, ShieldCheck, Sparkles, Star, UserRound, WalletCards } from "lucide-react";
import Sidebar from "@/components/Sidebar";

const statItems = [
  { label: "Poin minggu ini", value: "1.240", icon: Star, accent: "from-amber-400 to-orange-500" },
  { label: "Streak belajar", value: "12 hari", icon: CalendarClock, accent: "from-emerald-400 to-teal-500" },
  { label: "Peringkat kelas", value: "#3", icon: Award, accent: "from-blue-500 to-indigo-500" },
];

const courses = [
  { name: "Matematika", progress: 88, color: "bg-blue-500" },
  { name: "IPA", progress: 76, color: "bg-emerald-500" },
  { name: "Bahasa Indonesia", progress: 91, color: "bg-violet-500" },
];

export default function ProfilePage() {
  const [formData, setFormData] = useState({
    fullName: "Raka Adwya",
    email: "raka.adwya@student.pintar.id",
    school: "SD Negeri 4 Bandung",
    class: "Kelas 5A",
    phone: "+62 812 3456 7890",
    address: "Jl. Merdeka No. 24, Bandung",
  });
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [dataSaverEnabled, setDataSaverEnabled] = useState(false);
  const [saved, setSaved] = useState(false);

  const profileSummary = useMemo(() => {
    return [
      { icon: Mail, label: "Email", value: formData.email },
      { icon: UserRound, label: "Kelas", value: formData.class },
      { icon: WalletCards, label: "Nomor HP", value: formData.phone },
    ];
  }, [formData]);

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
  };

  return (
    // Ubah latar belakang utama menjadi bg-white agar konsisten dengan dashboard
    <div className="min-h-screen bg-white font-sans flex">
      {/* Sidebar akan otomatis menempel di sisi kiri halaman */}
      <Sidebar />

      {/* Konten Utama: ml-64 memastikan konten terdorong dengan rapi ke kanan sidebar */}
      <main className="ml-64 flex-1 px-6 py-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600">Profil & Pengaturan</p>
              <h1 className="mt-1 text-3xl font-bold text-slate-900">Profil siswa</h1>
              <p className="mt-1 text-sm text-slate-600">
                Kelola informasi akun, preferensi belajar, dan keamanan akses kamu.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm border border-slate-200">
                Status akun: <span className="text-emerald-600">Aktif</span>
              </div>
              <button
                onClick={handleSave}
                className="rounded-2xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
              >
                Simpan perubahan
              </button>
            </div>
          </div>

          <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-white shadow-md">
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/20 text-2xl font-bold ring-1 ring-white/30">
                    RA
                  </div>
                  <div>
                    <p className="text-sm text-blue-100">Akun utama</p>
                    <h2 className="mt-1 text-2xl font-bold">{formData.fullName}</h2>
                    <p className="mt-1 text-sm text-blue-100">{formData.school} • {formData.class}</p>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/15 px-3 py-2 text-xs font-semibold text-blue-50 backdrop-blur">
                  Level 5
                </div>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-3">
                {statItems.map((item) => (
                  <div key={item.label} className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                    <div className={`mb-3 inline-flex rounded-xl bg-gradient-to-br ${item.accent} p-2 text-white`}>
                      <item.icon className="h-4 w-4" />
                    </div>
                    <p className="text-xs text-blue-100">{item.label}</p>
                    <p className="mt-2 text-2xl font-bold text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Ringkasan akun</p>
                  <h2 className="mt-1 text-xl font-bold text-slate-900">Pencapaian aktif</h2>
                </div>
                <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Tersinkron
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {profileSummary.map((item) => (
                  <div key={item.label} className="flex items-center gap-3 rounded-2xl bg-slate-50 px-3 py-3">
                    <div className="rounded-xl bg-white p-2 text-blue-600 shadow-sm">
                      <item.icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">{item.label}</p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl bg-slate-900 p-4 text-white">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-amber-300" />
                  <p className="text-sm font-semibold">Target minggu ini</p>
                </div>
                <p className="mt-2 text-2xl font-bold">78%</p>
                <p className="mt-1 text-xs text-slate-300">Kamu sudah mempelajari 12 modul dari 15 target.</p>
              </div>
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">Informasi pribadi</p>
                  <h2 className="mt-1 text-xl font-bold text-slate-900">Data akun</h2>
                </div>
                <div className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Editable
                </div>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Nama lengkap</span>
                  <input
                    value={formData.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white transition-all"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white transition-all"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Sekolah</span>
                  <input
                    value={formData.school}
                    onChange={(e) => handleChange("school", e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white transition-all"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Kelas</span>
                  <input
                    value={formData.class}
                    onChange={(e) => handleChange("class", e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white transition-all"
                  />
                </label>

                <label className="block md:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Nomor HP</span>
                  <input
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white transition-all"
                  />
                </label>

                <label className="block md:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Alamat</span>
                  <textarea
                    rows={4}
                    value={formData.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white transition-all"
                  />
                </label>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <div className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${saved ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                  {saved ? "Perubahan tersimpan" : "Belum disimpan"}
                </div>
                <div className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Data terakhir diperbarui 2 jam lalu
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Preferensi akun</p>
                    <h2 className="mt-1 text-xl font-bold text-slate-900">Akses & notifikasi</h2>
                  </div>
                  <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    Personal
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-blue-100 p-2 text-blue-600">
                          <Bell className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">Notifikasi belajar</p>
                          <p className="text-xs text-slate-500">Dapatkan reminder kuis dan materi baru</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setNotificationsEnabled((value) => !value)}
                        className={`relative h-6 w-11 rounded-full transition-colors duration-200 ${notificationsEnabled ? "bg-blue-600" : "bg-slate-300"}`}
                      >
                        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all duration-200 ${notificationsEnabled ? "right-0.5 translate-x-0" : "left-0.5 translate-x-0"}`} />
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-emerald-100 p-2 text-emerald-600">
                          <BookOpen className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">Mode hemat data</p>
                          <p className="text-xs text-slate-500">Kurangi pemuatan konten berat</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setDataSaverEnabled((value) => !value)}
                        className={`relative h-6 w-11 rounded-full transition-colors duration-200 ${dataSaverEnabled ? "bg-emerald-600" : "bg-slate-300"}`}
                      >
                        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all duration-200 ${dataSaverEnabled ? "right-0.5 translate-x-0" : "left-0.5 translate-x-0"}`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Keamanan</p>
                    <h2 className="mt-1 text-xl font-bold text-slate-900">Akun aman</h2>
                  </div>
                  <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <ShieldCheck className="mr-1 inline h-3.5 w-3.5" />
                    Terenkripsi
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-violet-100 p-2 text-violet-600">
                        <KeyRound className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Kata sandi</p>
                        <p className="text-xs text-slate-500">Terakhir diperbarui 3 bulan lalu</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-amber-100 p-2 text-amber-600">
                        <CircleUserRound className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Verifikasi ganda</p>
                        <p className="text-xs text-slate-500">Aktif untuk menjaga login kamu</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Pencapaian</p>
                    <h2 className="mt-1 text-xl font-bold text-slate-900">Progress mata pelajaran</h2>
                  </div>
                  <div className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    3 aktif
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {courses.map((course) => (
                    <div key={course.name} className="rounded-2xl bg-slate-50 p-4">
                      <div className="flex items-center justify-between text-sm font-semibold text-slate-900">
                        <span>{course.name}</span>
                        <span className="text-blue-700">{course.progress}%</span>
                      </div>
                      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200">
                        <div className={`h-full rounded-full ${course.color}`} style={{ width: `${course.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}