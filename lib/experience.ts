export interface ExperienceItem {
  role: string;
  place: string;
  period: string;
  description: string;
}

export const experiences: ExperienceItem[] = [
  {
    role: "PKL — Jaringan & Web",
    place: "Praktik Kerja Lapangan",
    period: "2026",
    description:
      "Menerapkan kemampuan yang dipelajari di sekolah pada lingkungan kerja nyata di Jaringan dan Web. Belajar mengenai alur pengembangan project secara profesional, penyelesaian masalah teknis, dan komunikasi dalam tim.",
  },
  {
    role: "Project Praktik Jurusan SIJA",
    place: "SMK Negeri 1 Cimahi",
    period: "2023 — sekarang",
    description:
      "Mengerjakan berbagai project praktik di jurusan Sistem Informasi, Jaringan, dan Aplikasi (SIJA) — mulai dari pengembangan aplikasi web, konfigurasi jaringan dan server, sampai project Internet of Things.",
  },
];
