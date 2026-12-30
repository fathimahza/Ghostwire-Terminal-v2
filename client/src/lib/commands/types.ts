import type {
  AlexMood,
  CharacterResponses,
  EasterEggsMap,
  Event,
  FilesMap,
  Mission,
  Message,
  MessageSender,
  PuzzlesMap,
  SaveState,
  Tool,
} from "../../types/game";
import { FILES } from "../../data/files";
import { MISSIONS } from "../../data/missions";
import { PUZZLES } from "../../data/puzzles";
import { TOOLS } from "../../data/tools";
import { EVENTS } from "../../data/events";
import { CHARACTER_RESPONSES } from "../../data/responses";
import { EASTER_EGGS, COMMANDS_HELP } from "../../data/easterEggs";

export interface CommandState {
  currentMission: number;
  step: number;
  trust: number;
  traceLevel: number;
  maxTraceLevel: number;
  hintsUsed: number;
  wrongAttempts: number;
  currentPath: string[];
  selectedFile: string;
  fileContent: string;
  unlockedTools: string[];
  unlockedEasterEggs: string[];
  unlockedAchievements: string[];
  playerChoices: string[];
  wrongPasswordAttempts: number;
  lockedUntilTime: number | null;
  onlineUsers: Array<{ username: string }>;
  puzzleAnswer: string;
  showNewPlayerTips: boolean;
  resumeAvailable: boolean;
  pendingSavedState: SaveState | null;
}

export interface CommandSetters {
  cmd: (v: string) => void;
  logs: (v: Message[]) => void;
  addLog: (text: string, sender: MessageSender) => void;
  currentPath: (v: string[]) => void;
  selectedFile: (v: string) => void;
  fileContent: (v: string) => void;
  isLoadingFile: (v: boolean) => void;
  step: (v: number) => void;
  currentMission: (v: number) => void;
  trust: (v: number) => void;
  traceLevel: (v: number) => void;
  maxTraceLevel: (v: number) => void;
  hintsUsed: (v: number) => void;
  wrongAttempts: (v: number) => void;
  wrongPasswordAttempts: (v: number) => void;
  lockedUntilTime: (v: number | null) => void;
  unlockedTools: (v: string[]) => void;
  unlockedEasterEggs: (v: string[]) => void;
  unlockedAchievements: (v: string[]) => void;
  playerChoices: (v: string[]) => void;
  showPuzzleGame: (v: boolean) => void;
  currentPuzzle: (v: string | null) => void;
  puzzleAnswer: (v: string) => void;
  showNewPlayerTips: (v: boolean) => void;
  resumeAvailable: (v: boolean) => void;
  pendingSavedState: (v: SaveState | null) => void;
  showEnding: (v: boolean) => void;
  endingType: (v: "isolate" | "merge" | "negotiate" | null) => void;
  showConfetti: (v: boolean) => void;
  alexMood: (v: AlexMood) => void;
  showIntro: (v: boolean) => void;
  currentPage: (v: "login" | "intro" | "tutorial" | "game") => void;
  tutorialStep: (v: number) => void;
  user: (v: { id: string; name: string } | null) => void;
}

export interface CommandEffects {
  playSound: (type: "success" | "error" | "type" | "glitch") => void;
  runAlex: (text: string) => Promise<void>;
  startGame: () => void;
  startIntro: () => void;
  resumeSavedState: () => void;
  fetchSavedState: () => Promise<SaveState | null>;
  handleOpenFile: (filename: string) => void;
  matrixDecrypt: (text: string, callback: (final: string) => void) => void;
  handleLogout: () => void;
  unlockAchievement: (id: string) => void;
}

export interface CommandCtx {
  input: string;
  args: string[];
  getState: () => CommandState;
  set: CommandSetters;
  data: {
    FILES: FilesMap;
    MISSIONS: Mission[];
    PUZZLES: PuzzlesMap;
    TOOLS: Tool[];
    EVENTS: Event[];
    CHARACTER_RESPONSES: CharacterResponses;
    EASTER_EGGS: EasterEggsMap;
    COMMANDS_HELP: typeof COMMANDS_HELP;
  };
  fx: CommandEffects;
}

export type CommandExecutor = (ctx: CommandCtx, args: string[]) => void | Promise<void>;

export const COMMAND_DATA = {
  FILES,
  MISSIONS,
  PUZZLES,
  TOOLS,
  EVENTS,
  CHARACTER_RESPONSES,
  EASTER_EGGS,
  COMMANDS_HELP,
};
