export interface Certificate {
  title: string;
  subtitle: string;
  issuer: string;
  year: string;
  description: string;
}

export const certificates: Certificate[] = [
  {
    title: "Sertifikat LKP MEGACOM",
    subtitle: "Microsoft Word & Microsoft Excel",
    issuer: "LKP MEGACOM",
    year: "Kelas 9",
    description:
      "Sertifikat pelatihan dan kompetensi penggunaan Microsoft Word dan Microsoft Excel.",
  },
  {
    title: "Piagam Penghargaan Kemah Bakti V",
    subtitle: "Penghargaan Non-Teknis",
    issuer: "Kemah Bakti V",
    year: "2018",
    description:
      "Piagam penghargaan atas keikutsertaan dalam kegiatan Kemah Bakti V.",
  },
{
    title: "Sertifikat Skills To Succed",
    subtitle: "Penghargaan Non-Teknis",
    issuer: "Save the Children",
    year: "2026",
    description:
      "Sertifikat telah mengikuti Pelatihan Kesiapan Kerja dan Green Mindset Bagi Peserta Didik SMK/SMA.",
  },
];
