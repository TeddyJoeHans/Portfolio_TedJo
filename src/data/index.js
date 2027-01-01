// Mengimpor ikon-ikon dari pustaka "react-icons" yang akan digunakan dalam aplikasi. Ikon-ikon ini berasal dari berbagai paket ikon, seperti "react-icons/lu", "react-icons/fa", "react-icons/gi", dan "react-icons/io5". Setiap ikon diimpor dengan nama yang sesuai dengan fungsinya, seperti LuFactory, FaHome, GiSkills, dan IoBarChart.
import { IconBase } from "react-icons";
import { LuFactory } from "react-icons/lu";
import { FaHome } from "react-icons/fa";
import { GiSkills } from "react-icons/gi";
import { IoBarChart } from "react-icons/io5";
import { BsClipboard2Check } from "react-icons/bs";

import react from "react";
// end Mengimpor ikon-ikon dari pustaka "react-icons" yang akan digunakan dalam aplikasi. Ikon-ikon ini berasal dari berbagai paket ikon, seperti "react-icons/lu", "react-icons/fa", "react-icons/gi", dan "react-icons/io5". Setiap ikon diimpor dengan nama yang sesuai dengan fungsinya, seperti LuFactory, FaHome, GiSkills, dan IoBarChart.

export const strong = [
  {
    id: 1,
    value: "100+",
    description: "Automation Projects Completed Successfully at local as well abroad",
  },
  {
    id: 2,
    value: "20+",
    description: "Years of experience in Automation Engineering, with a strong background in various industries and technologies",
  },
  {
    id: 3,
    value: "10+",
    description: "Years of experience in leading and managing automation projects, ensuring successful delivery and client satisfaction",
  },
  {
    id: 4,
    value: "5+",
    description: "Years of experience in mentoring and coaching junior engineers, fostering their growth and development in the field of automation",
  },
];

export const navLinks = [
  {
    id: 1,
    path: "/",
    name: "Home",
    Icon: FaHome,
  },
  {
    id: 2,
    path: "/skills",
    name: "Skills",
    Icon: GiSkills,
  },
  {
    id: 3,
    path: "/experiences",
    name: "Experiences",
    Icon: IoBarChart,
  },
  {
    id: 4,
    path: "/projects",
    name: "Projects",
    Icon: LuFactory,
  },
];

// export const Initial_SKILL = [
//   {
//     id: 1,
//     icon: "fi fi-rr-document-signed",
//     nama: "EPC Engineering Deliverables (FEED & DED)",
//     skor: "9",
//     maks_skor: "10",
//     deskripsi: "Siemens, Schneider, Allen-Bradley",
//   },
//   {
//     id: 2,
//     icon: "fi fi-rr-microchip",
//     nama: "Control Systems (PLC / DCS / SIS)",
//     skor: "9",
//     maks_skor: "10",
//     deskripsi: "Siemens, Schneider, Allen-Bradley",
//   },
//   {
//     id: 3,
//     icon: "fi fi-rr-dashboard-monitor",
//     nama: "SCADA, HMI & IIoT Integration",
//     skor: "9",
//     maks_skor: "10",
//     deskripsi: "Siemens, Schneider, Allen-Bradley",
//   },
//   {
//     id: 4,
//     icon: "fi fi-rr-network-cloud",
//     nama: "Industrial Communication Protocols",
//     skor: "9",
//     maks_skor: "10",
//     deskripsi: "Siemens, Schneider, Allen-Bradley",
//   },
//   {
//     id: 5,
//     icon: "fi fi-rr-settings-sliders",
//     nama: "Field Instrumentation & VFD",
//     skor: "9",
//     maks_skor: "10",
//     deskripsi: "Siemens, Schneider, Allen-Bradley",
//   },
//   {
//     id: 6,
//     icon: "fi fi-rr-clipboard-check",
//     nama: "Testing, Commissioning & Standards",
//     skor: "9",
//     maks_skor: "10",
//     deskripsi: "Siemens, Schneider, Allen-Bradley",
//   },
// ];
export const Initial_SKILL = [
  {
    id: 1,
    nama: "PLC Programming (Siemens / Allen-Bradley)",
    kategori: "PLC & SCADA",
    skor: 9.5,
    icon: "bi bi-cpu-fill",
    deskripsi: "Ladder Logic, SCL/FBD, Safety Systems, TIA Portal & Studio 5000.",
  },
  {
    id: 2,
    nama: "SCADA & HMI Systems",
    kategori: "PLC & SCADA",
    skor: 9.2,
    icon: "bi bi-display",
    deskripsi: "Ignition, Wonderware, WinCC, alarm management & historical logging.",
  },
  {
    id: 3,
    nama: "Industrial IoT & MQTT",
    kategori: "IT/OT Integration",
    skor: 9.0,
    icon: "bi bi-cloud-check-fill",
    deskripsi: "Edge computing, Node-RED, MQTT brokers, OPC UA & cloud telemetry.",
  },
  {
    id: 4,
    nama: "IT/OT Cybersecurity",
    kategori: "IT/OT Integration",
    skor: 8.8,
    icon: "bi bi-shield-lock-fill",
    deskripsi: "Network zoning, standar ISA/IEC 62443, firewall & secure remote access.",
  },
  {
    id: 5,
    nama: "Industrial Networking & Fieldbus",
    kategori: "Networking",
    skor: 9.4,
    icon: "bi bi-diagram-3-fill",
    deskripsi: "PROFIBUS,PROFINET, EtherNet/IP, Modbus TCP, Modbus RTU, HART, managed switches & VLAN topology.",
  },
  {
    id: 6,
    nama: "DCS & Process Control",
    kategori: "PLC & SCADA",
    skor: 8.9,
    icon: "bi bi-sliders",
    deskripsi: "Distributed Control Systems, PID loop tuning & batch processing (ISA-88).",
  },
];

export const kategori = ["All", "PLC & SCADA", "IT/OT Integration", "Networking"];
// export const kategori = ["All", "PLC", "SCADA"];
