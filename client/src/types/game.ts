export type Page = "login" | "intro" | "tutorial" | "game";
export type AlexMood = "neutral" | "thinking" | "happy" | "warning" | "error";
export type MessageSender = "system" | "user" | "alex";
export type EndingType = "isolate" | "merge" | "negotiate" | null;

export interface Message {
  id: number;
  text: string;
  sender: MessageSender;
}

export interface User {
  id: string;
  name: string;
}

export interface FileNode {
  type: "file";
  content?: string;
  locked?: boolean;
}

export interface DirectoryNode {
  type: "folder";
  content: Record<string, FileNode | DirectoryNode>;
}

export type FileSystemNode = FileNode | DirectoryNode;

export interface FilesMap {
  [folderName: string]: DirectoryNode;
}

export interface Mission {
  id: number;
  title: string;
  description: string;
  files: string[];
  requiredPassword?: string;
  requiredCoordinates?: string;
  puzzle?: string;
  requiredChoice?: string[];
  nextMission: number | null;
  endings?: Record<EndingType extends string ? EndingType : string, string>;
}

export interface Puzzle {
  question: string;
  answer: string;
  hint: string;
}

export interface PuzzlesMap {
  [key: string]: Puzzle;
}

export interface Tool {
  id: string;
  name: string;
  unlock: string;
  description: string;
}

export interface Event {
  trigger: string;
  type: "WARNING" | "CRITICAL" | "LOCKOUT" | "ALERT";
  message: string;
}

export interface CharacterReactions {
  [key: string]: string;
}

export interface OtherOperator {
  name: string;
  message: string;
}

export interface CharacterResponses {
  alex_reactions: CharacterReactions;
  other_operators: OtherOperator[];
}

export interface EasterEgg {
  name?: string;
  message?: string;
  content?: string;
}

export interface EasterEggsMap {
  [key: string]: EasterEgg;
}

export interface SaveState {
  currentPage: Page;
  tutorialStep: number;
  currentMission: number;
  step: number;
  currentPath: string[];
  selectedFile: string;
  fileContent: string;
  logs: Message[];
  trust: number;
  traceLevel: number;
  maxTraceLevel: number;
  hintsUsed: number;
  wrongAttempts: number;
  unlockedTools: string[];
  missionProgress: Record<number, boolean>;
  playerChoices: string[];
  showPuzzleGame: boolean;
  currentPuzzle: string | null;
  lastSavedAt: string;
}

export interface AuthTokens {
  token: string;
  user: { id: string; username: string };
}

export interface AiContext {
  mission?: number;
  step?: number;
  currentFile?: string;
}
