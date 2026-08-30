// Skill dikelompokkan per kategori dan ditampilkan sebagai chip/tag,
// bukan progress bar — lebih jujur buat merepresentasikan kemampuan teknis.

export interface SkillGroup {
  category: string;
  icon: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Web Development",
    icon: "💻",
    items: [
      "HTML & CSS",
      "JavaScript",
      "PHP",
      "MySQL / MariaDB",
      "Laravel",
      "React.js",
      "CRUD",
      "Database",
    ],
  },
  {
    category: "Networking & Server",
    icon: "🌐",
    items: [
      "IP Address & Subnetting",
      "DHCP",
      "DNS",
      "Ping & Troubleshooting",
      "Router & Switch",
      "MikroTik",
      "Linux",
      "Apache",
    ],
  },
  {
    category: "Internet of Things",
    icon: "🔌",
    items: [
      "Arduino UNO",
      "ESP8266 / NodeMCU",
      "DS18B20",
      "DHT11",
      "Ultrasonic Sensor",
      "MQTT",
      "Node-RED",
      "Telegram Bot",
    ],
  },
  {
    category: "Tools",
    icon: "🛠️",
    items: ["Visual Studio Code", "XAMPP", "VirtualBox", "Docker", "MariaDB"],
  },
];
