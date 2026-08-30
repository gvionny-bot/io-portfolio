// Data & types untuk semua project di portofolio.
// Ganti/tambah project di array `projects` — halaman list & detail otomatis update.

export type ProjectCategory = "Web" | "Networking" | "IoT";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  tag: string;
  image: string;
  description: string;
  stack: string[];
  year: string;
  role: string;
}

const projects: Project[] = [
  {
    slug: "nms-geotrack",
    title: "NMS GeoTrack",
    category: "Networking",
    tag: "Network Monitoring System",
    image:
      "/nms.png",
    description:
      "Sistem monitoring perangkat jaringan berbasis web yang menampilkan informasi perangkat, IP address, status koneksi, lokasi, dan waktu terakhir perangkat terhubung. Dibangun untuk membantu tim jaringan memantau kondisi perangkat secara terpusat tanpa harus cek satu-satu secara manual.",
    stack: ["PHP", "MariaDB", "Apache", "Linux", "DNS"],
    year: "2025",
    role: "Web & Network Developer",
  },
  {
    slug: "sistem-monitoring-aquarium",
    title: "Sistem Monitoring Aquarium",
    category: "IoT",
    tag: "IoT Monitoring",
    image:
      "/sikomi.jpeg",
    description:
      "Project IoT untuk memantau kondisi aquarium secara real-time, seperti suhu air dan ketinggian air. Data sensor dikirim ke dashboard sehingga kondisi aquarium bisa dipantau dari jarak jauh tanpa harus cek langsung ke lokasi.",
    stack: ["ESP8266 / NodeMCU", "DS18B20", "Ultrasonic Sensor", "MQTT", "Node-RED"],
    year: "2025",
    role: "IoT Developer",
  },
  {
    slug: "iot-monitor-ketinggian-air",
    title: "Project IoT Monitor Ketinggian Air",
    category: "IoT",
    tag: "Automation",
    image:
      "/ketinggian-air.jpeg",
    description:
      "Project yang memonitoring ketinggian air di dalam jaringan IoT. Jika sudah mencapai ketinggian tertentu, akan memunculkan notifikasi lewat Telegram Bot.",
    stack: ["ESP8266 / NodeMCU", "MQTT", "Telegram Bot", "Arduino UNO"],
    year: "2024",
    role: "IoT Developer",
  },
  {
    slug: "web-php-mysql",
    title: "Aplikasi Web CRUD (PHP & MySQL)",
    category: "Web",
    tag: "Web App",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=80",
    description:
      "Aplikasi web dengan fungsi CRUD (Create, Read, Update, Delete) lengkap terhubung ke database MySQL. Dipakai untuk latihan alur kerja backend web development, dari desain database sampai koneksi ke frontend.",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    year: "2024",
    role: "Web Developer",
  },
  {
    slug: "web-react-vite",
    title: "Aplikasi Web dengan React & Vite",
    category: "Web",
    tag: "Frontend",
    image:
      "/react.jpeg",
    description:
      "Project frontend modern menggunakan React.js dengan build tool Vite untuk performa development yang lebih cepat. Fokus pada component-based development dan struktur kode yang lebih rapi.",
    stack: ["React.js", "Vite", "JavaScript"],
    year: "2025",
    role: "Frontend Developer",
  },
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === "Semua") return projects;
  return projects.filter((p) => p.category === category);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllCategories(): string[] {
  const unique = Array.from(new Set(projects.map((p) => p.category)));
  return ["Semua", ...unique];
}
