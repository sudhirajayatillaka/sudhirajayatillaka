export type ProjectCategory = 'iot' | 'mobile';

export interface ProjectItem {
  code: string;
  title: string;
  category: ProjectCategory;
  icon: string;
  description: string;
  repoLabel: string;
  repoUrl: string;
  tags: string[];
}

export interface FocusChip {
  icon: string;
  label: string;
}

export interface FocusArea {
  spec: string;
  icon: string;
  title: string;
  description: string;
  chips: FocusChip[];
}

export interface SpecEntry {
  label: string;
  value: string;
  mono?: boolean;
}

export const PROFILE = {
  initials: 'SJ',
  name: 'Sudhira Jayatillaka',
  departmentCode: 'CSE // UOM',
  sheetLabel: 'SHEET 01 // EMBEDDED & ROBOTICS ENGINEERING',
  revision: 'REV 1.0',
  subtitle: 'Computer Science & Engineering Undergraduate — University of Moratuwa',
  bio: 'I’m a Computer Science & Engineering undergraduate at the University of Moratuwa building embedded firmware, IoT hardware, and autonomous robots. From low-power ESP32 sensor networks to mobile-connected systems, I focus on turning hardware prototypes into reliable, real-world tools.',
  githubUrl: 'https://github.com/sudhirajayatillaka',
  linkedinUrl: 'https://www.linkedin.com/in/sudhira-jayatillaka-457543283/',
};

export const SPEC_ENTRIES: SpecEntry[] = [
  { label: 'INSTITUTION', value: 'University of Moratuwa' },
  { label: 'DISCIPLINE', value: 'Computer Science & Engineering' },
  { label: 'CORE DOMAINS', value: 'Embedded Firmware, IoT, Robotics' },
  { label: 'HARDWARE TARGETS', value: 'ESP32 / STM32 / BLE / Sensors', mono: true },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    spec: 'SPEC // 01',
    icon: 'memory',
    title: 'Embedded Firmware & Microcontrollers',
    description:
      'Writing deterministic C/C++ firmware, power-optimized sleep cycles, and peripheral drivers for ESP32 and microcontroller-based hardware.',
    chips: [
      { icon: 'developer_board', label: 'ESP32' },
      { icon: 'terminal', label: 'C / C++' },
      { icon: 'bolt', label: 'LOW POWER' },
    ],
  },
  {
    spec: 'SPEC // 02',
    icon: 'sensors',
    title: 'IoT Sensor Networks & Mobile Control',
    description:
      'Connecting field sensors and camera triggers to mobile interfaces over Wi-Fi and Bluetooth for reliable remote telemetry and actuation.',
    chips: [
      { icon: 'wifi', label: 'WI-FI / BLE' },
      { icon: 'smartphone', label: 'MOBILE SYNC' },
    ],
  },
  {
    spec: 'SPEC // 03',
    icon: 'precision_manufacturing',
    title: 'Autonomous Robotics & Prototyping',
    description:
      'Integrating sensor feedback loops, motor control, and custom enclosures to take hardware prototypes from benchtop tests to field deployment.',
    chips: [
      { icon: 'smart_toy', label: 'ROBOTICS' },
      { icon: 'build', label: 'PROTOTYPING' },
    ],
  },
];

/**
 * REUSABLE PROJECT TEMPLATE DATA
 * To add a new project in the future, append an object to this array.
 */
export const PROJECTS: ProjectItem[] = [
  {
    code: 'PRJ-01 // IOT & EMBEDDED',
    title: 'Soil Moisture Telemetry',
    category: 'iot',
    icon: 'sensors',
    description:
      'Low-power sensor node and embedded telemetry system for measuring and tracking soil moisture levels in real time.',
    repoLabel: 'MorAura/Soil-Moisture',
    repoUrl: 'https://github.com/MorAura/Soil-Moisture',
    tags: ['ESP32', 'IOT', 'FIRMWARE'],
  },
  {
    code: 'PRJ-02 // MOBILE & HARDWARE',
    title: 'RemoteShutter',
    category: 'mobile',
    icon: 'photo_camera',
    description:
      'Mobile-connected remote camera shutter controller enabling reliable wireless trigger capture from a companion device.',
    repoLabel: 'sudhirajayatillaka/RemoteShutter',
    repoUrl: 'https://github.com/sudhirajayatillaka/RemoteShutter',
    tags: ['WIRELESS', 'MOBILE', 'HARDWARE'],
  },
];
