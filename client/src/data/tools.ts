import type { Tool } from "../types/game";

export const TOOLS: Tool[] = [
  {
    id: "scan",
    name: "Scan Command",
    unlock: "mission_1",
    description: "Scan file untuk metadata",
  },
  {
    id: "trace",
    name: "Trace Command",
    unlock: "mission_2",
    description: "Trace koneksi & source anomali",
  },
  {
    id: "isolate",
    name: "Isolate Command",
    unlock: "mission_3",
    description: "Isolate sistem bagian",
  },
  {
    id: "negotiate",
    name: "Negotiate Protocol",
    unlock: "mission_3",
    description: "Dialog dengan entity",
  },
];
