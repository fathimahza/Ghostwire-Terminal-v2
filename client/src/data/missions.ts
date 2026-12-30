import type { Mission } from "../types/game";

export const MISSIONS: Mission[] = [
  {
    id: 1,
    title: "Incident at Sector 7",
    description: "Investigate strange signal anomalies",
    files: ["case_001_report.txt", "notes.txt"],
    requiredPassword: "GHOST2026",
    requiredCoordinates: "47.6062 N 122.3321 W",
    nextMission: 2,
  },
  {
    id: 2,
    title: "Spreading Darkness",
    description: "Stop the anomaly from spreading to other sectors",
    files: ["case_002_warning.txt", "auth_codes.txt"],
    requiredPassword: "SENTINEL2026",
    puzzle: "MORSE_CODE",
    nextMission: 3,
  },
  {
    id: 3,
    title: "The Choice",
    description: "Decide the fate of Sector 7 and Alex",
    files: ["case_003_final.txt", "anomaly_logs.txt"],
    requiredChoice: ["isolate", "merge", "negotiate"],
    nextMission: null,
    endings: {
      isolate: "Sad ending - Alex deleted, but anomaly contained",
      merge: "Bittersweet - System merged, new consciousness born",
      negotiate: "True ending - Understanding and coexistence achieved",
    },
  },
];
