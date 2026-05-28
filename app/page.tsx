import { redirect } from "next/navigation";

export default function RootPage() {
  // Otomatis mengalihkan pengguna ke halaman login
  redirect("/login");
}