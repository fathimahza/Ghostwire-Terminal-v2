import { useState, useEffect, useRef, useCallback } from "react";
import { FILES } from "../data/files";
import { MISSIONS } from "../data/missions";
import { PUZZLES } from "../data/puzzles";
import { TOOLS } from "../data/tools";
import { EVENTS } from "../data/events";
import { CHARACTER_RESPONSES } from "../data/responses";
import { EASTER_EGGS } from "../data/easterEggs";
import { buildCommands } from "../lib/commands/registry";
import type { CommandCtx } from "../lib/commands/types";
import { COMMAND_DATA } from "../lib/commands/types";
import { savePost, saveGet } from "../lib/api";
import { usePresence } from "./usePresence";
import { useSound } from "./useSound";
import { useAlexChat } from "./useAlexChat";
import type {
  Page,
  AlexMood,
  Message,
  MessageSender,
  SaveState,
} from "../types/game";

export const LOCAL_SAVE_KEY = "ghostwire_save_v2";

export const INTRO_STORY = [
  {
    step: 0,
    text: "👻 *suara statis* ...Operator... apakah kamu mendengar saya?",
    emoji: "👻📡",
    delay: 0,
  },
  {
    step: 1,
    text: "Ini GhostWire Terminal: game investigasi cyber di mana kamu membantu AI yang terjebak di Sektor 7.",
    emoji: "👻🕹️",
    delay: 2500,
  },
  {
    step: 2,
    text: "Tujuanmu: pahami situasi, temukan anomali, buka file tersembunyi, dan selesaikan teka-teki digital.",
    emoji: "👻⚡",
    delay: 5000,
  },
  {
    step: 3,
    text: "Kenapa ini penting? Jika kamu gagal, Sektor 7 bisa hilang dan Alex tetap terjebak di sistem. Game ini menguji pemahaman, logika, dan cara kamu membaca petunjuk.",
    emoji: "👻💻",
    delay: 8000,
  },
  {
    step: 4,
    text: "Apa yang perlu dipecahkan: kasus sinyal, password yang tersembunyi, dekripsi file, lalu keputusan akhir tentang masa depan Alex.",
    emoji: "👻🔍",
    delay: 11000,
  },
  {
    step: 5,
    text: "Hasilnya: jika berhasil, kamu akan menyelamatkan jaringan, memahami cerita, dan menentukan akhir dari GhostWire Terminal.",
    emoji: "👻🏆",
    delay: 14000,
  },
  {
    step: 6,
    text: "Jangan khawatir. Aku akan membimbingmu dari awal. Siap? Mari mulai investigasi bersama.",
    emoji: "👻💙✨",
    delay: 17000,
  },
];

export const TUTORIAL_STEPS = [
  {
    step: 1,
    title: "👋 Apa itu GhostWire Terminal?",
    text: "Ini game investigasi cyber di mana kamu menggunakan terminal untuk membuka file, menemukan petunjuk, dan memecahkan misteri digital.",
    visual: "🎮 Bukan game action: kamu menyelesaikan teka-teki dengan membaca dan berpikir.",
  },
  {
    step: 2,
    title: "📁 Bagian Layar dan Apa Fungsinya",
    text: "Panel kiri menunjukkan folder dan file. Panel tengah adalah terminal tempat kamu ketik perintah. Panel kanan adalah Alex, AI yang menemani.",
    visual: "👈 Folder sebelah kiri, 🖥️ terminal di tengah, 👻 Alex di kanan.",
  },
  {
    step: 3,
    title: "⌨️ Perintah Dasar Terminal",
    text: "Ketik perintah sederhana seperti 'ls', 'cd', 'cat', 'help'. Kalau kamu belum pernah pakai terminal, anggap ini seperti mengetik instruksi di mesin.",
    visual: "ls = lihat isi folder, cd = masuk folder, cat = baca file.",
  },
  {
    step: 4,
    title: "📄 Cara Buka dan Baca File",
    text: "Klik file di panel kiri atau ketik 'cat [nama_file]' di terminal untuk membaca isinya. Petunjuk penting biasanya ada di dalam teks file.",
    visual: "Contoh: 'cat case_001_report.txt' untuk membaca laporan pertama.",
  },
  {
    step: 5,
    title: "🔑 Menemukan Kode dan Password",
    text: "Beberapa file terkunci. Cari file 'notes.txt' untuk menemukan password, lalu gunakan password itu untuk membuka file terenkripsi.",
    visual: "Cari file personal/notes.txt → cat notes.txt → temukan kata sandi.",
  },
  {
    step: 6,
    title: "🎯 Bagaimana Menyelesaikan Misi",
    text: "Setelah membaca dan memecahkan teka-teki, submit jawaban dengan perintah 'jawab [jawaban]'. Contoh: 'jawab 47.6062 N 122.3321 W'.",
    visual: "Temukan data di file → ketik jawab [koordinat] atau jawab isolate/merge/negotiate.",
  },
  {
    step: 7,
    title: "💬 Ngobrol dengan Alex untuk Bantuan",
    text: "Ketik pesan seperti 'halo alex', 'aku bingung', atau 'beri aku tip'. Alex bisa memberi clue tanpa memberitahu semua jawaban.",
    visual: "Contoh: 'halo alex' atau 'bantu aku cari password'.",
  },
  {
    step: 8,
    title: "👍 Untuk Pemula yang Belum Pernah Main Game",
    text: "Jika kamu belum pernah main game seperti ini, santai saja. Ikuti tutorial, baca setiap teks, dan coba ikuti contoh perintah.",
    visual: "Kalau bingung, mulai dari langkah pertama: buka file, baca, lalu gunakan perintah terminal.",
  },
];

export const ACHIEVEMENTS = [
  { id: "first_login", title: "Operator Baru", desc: "Login pertama kali", icon: "🎖️" },
  { id: "file_reader", title: "Pembaca Setia", desc: "Baca 3 file", icon: "📚" },
  { id: "password_found", title: "Code Breaker", desc: "Temukan password", icon: "🔐" },
  { id: "mission_complete", title: "Investigator Elite", desc: "Selesaikan misi Sektor 7", icon: "🏆" },
];

export function useGameState(
  user: { id: string; name: string } | null,
  initialPending: SaveState | null,
  initialResume: boolean,
) {
  const [page, setPage] = useState<Page>("login");
  const [showIntro, setShowIntro] = useState(false);
  const [introStep, setIntroStep] = useState(0);

  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [tutorialStep, setTutorialStep] = useState(1);

  const [cmd, setCmd] = useState("");
  const [logs, setLogs] = useState<Message[]>([]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [currentPath, setCurrentPath] = useState<string[]>([]);
  const [step, setStep] = useState(1);
  const [currentMission, setCurrentMission] = useState(1);
  const [missionProgress, setMissionProgress] = useState<Record<number, boolean>>({});
  const [trust, setTrust] = useState(50);
const [traceLevel, setTraceLevel] = useState(0);
const [maxTraceLevel, setMaxTraceLevel] = useState(0);
const [hintsUsed, setHintsUsed] = useState(0);
const [wrongAttempts, setWrongAttempts] = useState(0);
  const [selectedFile, setSelectedFile] = useState("");
  const [fileContent, setFileContent] = useState("");
  const [isLoadingFile, setIsLoadingFile] = useState(false);
  const [focusedPanel, setFocusedPanel] = useState<"left" | "center" | "right" | null>(null);
  const [alexMood, setAlexMood] = useState<AlexMood>("neutral");
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [unlockedEasterEggs, setUnlockedEasterEggs] = useState<string[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showNewPlayerTips, setShowNewPlayerTips] = useState(true);
  const [saveTimestamp, setSaveTimestamp] = useState<string | null>(null);
  const [saveProvider, setSaveProvider] = useState<"local" | "server" | null>(null);
  const [resumeAvailable, setResumeAvailable] = useState(initialResume);
  const [pendingSavedState, setPendingSavedState] = useState<SaveState | null>(initialPending);
  const [onlineUsers, setOnlineUsers] = useState<Array<{ username: string }>>([]);
  const [wrongPasswordAttempts, setWrongPasswordAttempts] = useState(0);
  const [lockedUntilTime, setLockedUntilTime] = useState<number | null>(null);
  const [unlockedTools, setUnlockedTools] = useState<string[]>([]);
  const [showPuzzleGame, setShowPuzzleGame] = useState(false);
  const [currentPuzzle, setCurrentPuzzle] = useState<string | null>(null);
  const [puzzleAnswer, setPuzzleAnswer] = useState("");
  const [playerChoices, setPlayerChoices] = useState<string[]>([]);
  const [showEnding, setShowEnding] = useState(false);
  const [endingType, setEndingType] = useState<"isolate" | "merge" | "negotiate" | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const logsEndRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const confettiRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { playSound } = useSound();
  const { send: sendAlex, cancel: cancelAlex } = useAlexChat();

  usePresence(user ? user.id : null, user ? user.name : null, setOnlineUsers);

  const addLog = useCallback((text: string, sender: MessageSender) => {
    setLogs((prev) => [...prev, { id: Date.now(), text, sender }]);
  }, []);

  const buildSaveState = useCallback((): SaveState => ({
    currentPage: page,
    tutorialStep,
    currentMission,
    step,
    currentPath,
    selectedFile,
    fileContent,
    logs,
trust,
traceLevel,
maxTraceLevel,
hintsUsed,
wrongAttempts,
unlockedTools,
    missionProgress,
    playerChoices,
    showPuzzleGame,
    currentPuzzle,
    lastSavedAt: new Date().toISOString(),
  }), [page, tutorialStep, currentMission, step, currentPath, selectedFile, fileContent, logs, trust, traceLevel,
maxTraceLevel,
hintsUsed, wrongAttempts, unlockedTools, missionProgress, playerChoices, showPuzzleGame, currentPuzzle]);

  const applySaveState = useCallback((state: SaveState) => {
    setPage(state.currentPage);
    setTutorialStep(state.tutorialStep);
    setCurrentMission(state.currentMission);
    setStep(state.step);
    setCurrentPath(state.currentPath);
    setSelectedFile(state.selectedFile);
    setFileContent(state.fileContent);
    setLogs(state.logs);
    setTrust(state.trust);
setTraceLevel(state.traceLevel ?? 0);
setMaxTraceLevel(state.maxTraceLevel ?? 0);
setHintsUsed(state.hintsUsed ?? 0);
setWrongAttempts(state.wrongAttempts ?? 0);
    setUnlockedTools(state.unlockedTools);
    setMissionProgress(state.missionProgress);
    setPlayerChoices(state.playerChoices);
    setShowPuzzleGame(state.showPuzzleGame);
    setCurrentPuzzle(state.currentPuzzle);
    setSaveTimestamp(state.lastSavedAt);
  }, []);

  const saveLocalState = useCallback(() => {
    const state = buildSaveState();
    localStorage.setItem(LOCAL_SAVE_KEY, JSON.stringify(state));
    setSaveTimestamp(state.lastSavedAt);
    setSaveProvider("local");
  }, [buildSaveState]);

  const saveServerState = useCallback(async () => {
    if (!user?.id) return;
    try {
      await savePost(JSON.stringify(buildSaveState()));
      setSaveProvider("server");
    } catch {
      // server save is best-effort
    }
  }, [user?.id, buildSaveState]);

  const persistSaveState = useCallback(async () => {
    saveLocalState();
    if (user?.id) await saveServerState();
  }, [saveLocalState, saveServerState, user?.id]);

  const fetchSavedState = useCallback(async (): Promise<SaveState | null> => {
    let localState: SaveState | null = null;
    const raw = localStorage.getItem(LOCAL_SAVE_KEY);
    if (raw) {
      try {
        localState = JSON.parse(raw) as SaveState;
      } catch {
        // ignore corrupt local save
      }
    }
    if (user?.id) {
      try {
        const data = await saveGet();
        if (data.state) {
          return JSON.parse(data.state) as SaveState;
        }
      } catch {
        // ignore server save errors
      }
    }
    return localState;
  }, [user?.id]);

  const resumeSavedState = useCallback(() => {
    if (!pendingSavedState) return;
    applySaveState(pendingSavedState);
    setPendingSavedState(null);
    setResumeAvailable(false);
    addLog("[SYSTEM] Melanjutkan sesi sebelumnya...", "system");
    setPage("game");
  }, [pendingSavedState, applySaveState, addLog, setPage]);

  // Auto-scroll terminal
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // Auto-save
  useEffect(() => {
    if (!user?.id) return;
    const timer = window.setTimeout(() => {
      void persistSaveState();
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [
    user?.id,
    page,
    currentMission,
    step,
    currentPath.join("/"),
    selectedFile,
    fileContent,
    logs.length,
trust,
traceLevel,
maxTraceLevel,
hintsUsed,
wrongAttempts,
unlockedTools.join(","),
    JSON.stringify(missionProgress),
    playerChoices.join(","),
    showPuzzleGame,
    currentPuzzle,
    persistSaveState,
  ]);

  // ==================== HELPERS ====================

  const getAlexEmoji = (mood: AlexMood): string => {
    switch (mood) {
      case "happy": return "👻💙";
      case "thinking": return "👻🤔";
      case "warning": return "👻⚠️";
      case "error": return "👻❌";
      default: return "👻";
    }
  };

  const getMissionObjective = (mission: number) => {
    switch (mission) {
      case 1:
        return "Read 'case_001_report.txt', find password in 'personal/notes.txt', decrypt 'encrypted_data.bin', then submit coordinates with 'jawab [koordinat]'.";
      case 2:
        return "Open 'case_002_warning.txt', read 'underground_server/auth_codes.txt', then type 'puzzle morse_code' to advance.";
      case 3:
        return "Read the final briefing and choose Alex's fate with 'isolate', 'merge', or 'negotiate'.";
      default:
        return "Use 'help', 'hint', or 'progress' to see the next step.";
    }
  };

  const getNextStepMessage = (mission: number) => {
    if (mission === 1) {
      if (step === 1) return "Open 'case_001_report.txt' to start the investigation.";
      if (step === 2) return "Find the password inside 'personal/notes.txt'.";
      if (step === 3) return "Decrypt 'encrypted_data.bin' and submit coordinates with 'jawab [koordinat]'.";
      if (step === 4) return "Submit the decrypted coordinates with 'jawab [koordinat]'.";
      return getMissionObjective(1);
    }
    if (mission === 2) {
      return "Open 'case_002_warning.txt', read 'underground_server/auth_codes.txt', then type 'puzzle morse_code'.";
    }
    if (mission === 3) {
      return "Read the final briefing and choose Alex's fate with 'isolate', 'merge', or 'negotiate'.";
    }
    return "Use 'help', 'hint', or 'progress' to see the next step.";
  };

  const getAlexLocalResponse = (input: string): string | null => {
    const lower = input.toLowerCase();
    if (lower.includes("halo") || lower.includes("hi")) {
      setAlexMood("happy");
      return "Hey Operator~ 💙 What's on your mind?";
    }
    if (lower.includes("siapa kamu")) {
      return "I'm Alex, your in-game AI partner. Aku bisa ngobrol bebas dengan kamu. 👻";
    }
    if (lower.includes("bantu") || lower.includes("stuck")) {
      setAlexMood("thinking");
      return "Type 'hint' for clues, or 'help' for commands. I believe in you! ✨";
    }
    if (lower.includes("bosan") || lower.includes("bored")) {
      return "Bored? 😅 Try finding the hidden files. Or shall I tell a cyber-joke?";
    }
    if (lower.includes("joke") || lower.includes("lawak")) {
      return "Why don't hackers ever get lost? They always follow the *cache*! 🔥";
    }
    if (lower.includes("terima kasih") || lower.includes("thanks")) {
      setAlexMood("happy");
      return "Anytime, Operator~ 💙 That's what partners are for!";
    }
    return null;
  };

  const unlockAchievement = useCallback((id: string) => {
    if (unlockedAchievements.includes(id)) return;
    setUnlockedAchievements((prev) => [...prev, id]);
    setShowConfetti(true);
    playSound("success");
    const achievement = ACHIEVEMENTS.find((a) => a.id === id);
    if (achievement) {
      addLog(
        `[🏆 ACHIEVEMENT UNLOCKED] ${achievement.icon} ${achievement.title}: ${achievement.desc}`,
        "system",
      );
    }
  }, [unlockedAchievements, playSound, addLog]);

  const matrixDecrypt = useCallback(
    (text: string, callback: (final: string) => void) => {
      const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";
      let iterations = 0;
      const interval = setInterval(() => {
        const scrambled = text
          .split("")
          .map((char) =>
            char === " " ? " " : chars[Math.floor(Math.random() * chars.length)],
          )
          .join("");
        setFileContent(scrambled);
        iterations++;
        if (iterations > text.length * 0.3) {
          const revealed = text.slice(0, Math.min(iterations, text.length));
          const remaining = text
            .slice(revealed.length)
            .split("")
            .map((char) =>
              char === " " ? " " : chars[Math.floor(Math.random() * chars.length)],
            )
            .join("");
          setFileContent(revealed + remaining);
        }
        if (iterations > text.length * 0.8) {
          clearInterval(interval);
          callback(text);
        }
      }, 40);
    },
    [setFileContent],
  );

  // ==================== AI ====================

  const runAlex = useCallback(
    async (text: string) => {
      setAiLoading(true);
      addLog("[SYSTEM] 🤖 Menghubungkan ke server AI...", "system");
      try {
        let full = "";
        await sendAlex(
          text,
          { mission: currentMission, step, currentFile: selectedFile },
          (token) => {
            full += token;
          },
          () => {},
          (err) => {
            addLog(`[ERROR] AI chat gagal. ${err}`, "system");
            addLog(
              "[ALEX] Maaf, aku belum bisa mengakses API sekarang. Coba lagi nanti atau gunakan perintah 'hint' untuk bantuan lokal.",
              "alex",
            );
            setAlexMood("warning");
          },
        );
        if (full) {
          addLog(`[ALEX] ${full}`, "alex");
          setAlexMood("happy");
        }
      } catch {
        addLog("[ERROR] AI chat gagal.", "system");
        addLog(
          "[ALEX] Maaf, aku belum bisa mengakses API sekarang. Coba lagi nanti atau gunakan perintah 'hint' untuk bantuan lokal.",
          "alex",
        );
        setAlexMood("warning");
      }
      setAiLoading(false);
    },
    [currentMission, step, selectedFile, addLog, sendAlex, setAlexMood, setAiLoading],
  );

  // ==================== FILE SYSTEM ====================

  const handleOpenFile = useCallback(
    (filename: string) => {
      let found: { content?: string; locked?: boolean } | null = null;
      for (const [, data] of Object.entries(FILES)) {
        const fd = data as {
          content?: Record<string, { content?: string; locked?: boolean }>;
        };
        if (fd.content?.[filename]) {
          found = fd.content[filename];
          break;
        }
      }
      if (!found) {
        addLog(`[ERROR] File '${filename}' not found.`, "system");
        return;
      }
      if (found.locked && step < 3) {
        playSound("error");
        addLog("[ERROR] 🔒 ACCESS DENIED.", "system");
        addLog("[ALEX] Find the password in 'personal/notes.txt' first.", "alex");
        setAlexMood("warning");
        return;
      }
      if (filename === "encrypted_data.bin") {
        setIsLoadingFile(true);
        playSound("glitch");
        setAlexMood("thinking");
        matrixDecrypt(found.content || "[EMPTY FILE]", (finalContent) => {
          setIsLoadingFile(false);
          setFileContent(finalContent);
          setSelectedFile(filename);
          addLog(`[SYSTEM] ✅ ${filename} decrypted successfully.`, "system");
          if (step >= 3 && step < 4) {
            setStep(4);
            addLog(
              "[ALEX] 🎯 Coordinates are in there! Submit with 'jawab [koordinat]'.",
              "alex",
            );
          }
        });
        return;
      }
      setIsLoadingFile(true);
      setFileContent("");
      setSelectedFile(filename);
      addLog(`[SYSTEM] 🔍 Scanning ${filename}...`, "system");
      setTimeout(() => {
        const content = found.content || "[EMPTY FILE]";
        setFileContent(content);
        setIsLoadingFile(false);
        addLog(`[SYSTEM] ✅ ${filename} loaded.`, "system");
        const readCount = logs.filter(
          (l) => l.text.includes("Opening") || l.text.includes("loaded"),
        ).length;
        if (readCount >= 3) unlockAchievement("file_reader");
        if (filename === "case_001_report.txt" && step < 2) {
          setStep(2);
          addLog("[SYSTEM] Next step: Find the password in 'personal/notes.txt'.", "system");
        }
        if (filename === "notes.txt" && step < 3) {
          setStep(3);
          addLog("[ALEX] 💡 Password found! Use it to decrypt.", "alex");
          addLog(
            "[SYSTEM] Next step: Decrypt 'encrypted_data.bin' and discover the target coordinates.",
            "system",
          );
          unlockAchievement("password_found");
        }
        if (filename === "case_002_warning.txt" && currentMission === 2) {
          addLog(
            "[SYSTEM] Mission 2 active: Read 'underground_server/auth_codes.txt' next.",
            "system",
          );
        }
        if (filename === "auth_codes.txt" && step < 3) {
          setStep(3);
          addLog(
            "[ALEX] 💡 Auth code found! Use it to open 'encrypted_data.bin'.",
            "alex",
          );
          addLog(
            "[SYSTEM] Next step: Type 'puzzle morse_code' to continue into Mission 3.",
            "system",
          );
        }
      }, 800);
    },
    [
      addLog,
      playSound,
      step,
      unlockAchievement,
      matrixDecrypt,
      currentMission,
      logs,
    ],
  );

  // ==================== GAME FLOW ====================

  const startGame = useCallback(() => {
    if (!user?.id || !user?.name) return;
    setPage("game");
    setCurrentMission(1);
    setUnlockedTools(["ls", "cd", "cat", "clear", "hint", "help", "jawab", "puzzle"]);
    setTrust(50);
    setTimeout(() => {
      addLog("[SYSTEM] Connection established to Sector 7...", "system");
      setTimeout(() => addLog(`[SYSTEM] Welcome, Operator ${user.name}!`, "system"), 400);
      setTimeout(() => {
        addLog("[SYSTEM] *** MISSION 1: INCIDENT AT SECTOR 7 ***", "system");
        addLog("[SYSTEM] Investigate signal anomalies. Start in 'case_files'.", "system");
        setTimeout(() => {
          addLog("[ALEX] Hey Operator~ I'm Alex, your AI partner! 👻💙", "alex");
          addLog("[ALEX] Something weird is happening in Sector 7. Will you help me?", "alex");
          setAlexMood("happy");
        }, 600);
      }, 1000);
    }, 300);
  }, [user, addLog, setPage, setCurrentMission, setUnlockedTools, setTrust, setAlexMood]);

  const startIntro = useCallback(() => {
    setShowIntro(true);
    setPage("intro");
    setIntroStep(0);
    setTutorialStep(1);
    INTRO_STORY.forEach((scene) => {
      setTimeout(() => {
        setIntroStep(scene.step);
        if (scene.step === INTRO_STORY.length - 1) {
          setTimeout(() => {
            setShowIntro(false);
            setPage("tutorial");
            setTutorialStep(1);
          }, 3000);
        }
      }, scene.delay);
    });
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem("gw_token");
    setPage("login");
    setAuthMode("login");
    setEmail("");
    setPassword("");
    setDisplayName("");
    setAuthError(null);
    cancelAlex();
  }, [cancelAlex, setPage, setAuthMode, setEmail, setPassword, setDisplayName, setAuthError]);

  // ==================== COMMANDS ====================

  const buildCtx = useCallback((): CommandCtx => ({
    input: cmd,
    args: cmd.trim().split(/\s+/),
    getState: () => ({
      currentMission,
      step,
trust,
traceLevel,
maxTraceLevel,
hintsUsed,
wrongAttempts,
currentPath,
      selectedFile,
      fileContent,
      unlockedTools,
      unlockedEasterEggs,
      unlockedAchievements,
      playerChoices,
      wrongPasswordAttempts,
      lockedUntilTime,
      onlineUsers,
      puzzleAnswer,
      showNewPlayerTips,
      resumeAvailable,
      pendingSavedState,
    }),
    set: {
      cmd: setCmd,
      logs: setLogs,
      addLog,
      currentPath: setCurrentPath,
      selectedFile: setSelectedFile,
      fileContent: setFileContent,
      isLoadingFile: setIsLoadingFile,
      step: setStep,
      currentMission: setCurrentMission,
      trust: setTrust,
traceLevel: setTraceLevel,
maxTraceLevel: setMaxTraceLevel,
hintsUsed: setHintsUsed,
wrongAttempts: setWrongAttempts,
      wrongPasswordAttempts: setWrongPasswordAttempts,
      lockedUntilTime: setLockedUntilTime,
      unlockedTools: setUnlockedTools,
      unlockedEasterEggs: setUnlockedEasterEggs,
      unlockedAchievements: setUnlockedAchievements,
      playerChoices: setPlayerChoices,
      showPuzzleGame: setShowPuzzleGame,
      currentPuzzle: setCurrentPuzzle,
      puzzleAnswer: setPuzzleAnswer,
      showNewPlayerTips: setShowNewPlayerTips,
      resumeAvailable: setResumeAvailable,
      pendingSavedState: setPendingSavedState,
      showEnding: setShowEnding,
      endingType: setEndingType,
      showConfetti: setShowConfetti,
      alexMood: setAlexMood,
      showIntro: setShowIntro,
      currentPage: setPage,
      tutorialStep: setTutorialStep,
      user: () => {},
    },
    data: COMMAND_DATA,
    fx: {
      playSound,
      runAlex,
      startGame,
      startIntro,
      resumeSavedState,
      fetchSavedState,
      handleOpenFile,
      matrixDecrypt,
      handleLogout,
      unlockAchievement,
    },
  }), [
    cmd, currentMission, step, trust, traceLevel,
maxTraceLevel,
hintsUsed, wrongAttempts, currentPath, selectedFile, fileContent,
    unlockedTools, unlockedEasterEggs, unlockedAchievements, playerChoices,
    wrongPasswordAttempts, lockedUntilTime, onlineUsers, puzzleAnswer,
    showNewPlayerTips, resumeAvailable, pendingSavedState, addLog, setCmd,
    setLogs, setCurrentPath, setSelectedFile, setFileContent, setIsLoadingFile,
    setStep, setCurrentMission, setTrust, setTraceLevel, setHintsUsed, setWrongAttempts, setWrongPasswordAttempts,
    setLockedUntilTime, setUnlockedTools, setUnlockedEasterEggs,
    setUnlockedAchievements, setPlayerChoices, setShowPuzzleGame, setCurrentPuzzle,
    setPuzzleAnswer, setShowNewPlayerTips, setResumeAvailable, setPendingSavedState,
    setShowEnding, setEndingType, setShowConfetti, setAlexMood, setShowIntro, setPage,
    setTutorialStep, playSound, runAlex, startGame, startIntro, resumeSavedState,
    fetchSavedState, handleOpenFile, matrixDecrypt, handleLogout, unlockAchievement,
  ]);

  const runCommand = useCallback(
    async (inputCommand?: string) => {
      const input = (inputCommand ?? cmd).trim();
      if (!input) return;
      addLog(`$ ${input}`, "user");
      playSound("type");

      const ctx = buildCtx();
      const handlers = buildCommands(ctx);
      const parts = input.toLowerCase().split(/\s+/);
      const action = parts[0];
      const handler = handlers.get(action);

      if (handler) {
        await handler(ctx, parts.slice(1));
      } else {
        const local = getAlexLocalResponse(input);
        if (local) {
          addLog(`[ALEX] ${local}`, "alex");
          setAlexMood("happy");
        } else {
          await runAlex(input);
        }
      }
      setCmd("");
      setHistoryIndex(null);
      setCmdHistory((prev) => [...prev.slice(-49), input]);
      inputRef.current?.focus();
    },
    [
      cmd, buildCtx, addLog, playSound, runAlex, getAlexLocalResponse, setAlexMood,
      setCmd, setHistoryIndex, setCmdHistory,
    ],
  );

  return {
    page, setPage, showIntro, setShowIntro, introStep, setIntroStep,
    authMode, setAuthMode, email, setEmail, password, setPassword,
    displayName, setDisplayName, authError, setAuthError, authMessage, setAuthMessage,
    tutorialStep, setTutorialStep,
    cmd, setCmd, cmdHistory, setCmdHistory, historyIndex, setHistoryIndex,
    logs, currentPath, setCurrentPath,
    step, setStep, currentMission, setCurrentMission,
missionProgress, trust, setTrust, traceLevel, setTraceLevel, maxTraceLevel, setMaxTraceLevel, hintsUsed, setHintsUsed, wrongAttempts, setWrongAttempts,
selectedFile, setSelectedFile, fileContent, setFileContent,
    isLoadingFile, setIsLoadingFile,
    focusedPanel, setFocusedPanel,
    alexMood, setAlexMood,
    unlockedAchievements, unlockedEasterEggs,
    showConfetti, setShowConfetti,
    showNewPlayerTips, setShowNewPlayerTips,
    saveTimestamp, saveProvider,
    resumeAvailable, pendingSavedState,
    onlineUsers,
    wrongPasswordAttempts, lockedUntilTime,
    unlockedTools, setUnlockedTools,
    showPuzzleGame, setShowPuzzleGame,
    currentPuzzle, setCurrentPuzzle,
    puzzleAnswer, setPuzzleAnswer,
    playerChoices,
    showEnding, endingType,
    aiLoading,
    logsEndRef, canvasRef, confettiRef, inputRef,
    runCommand, runAlex, startGame, startIntro, handleLogout,
    resumeSavedState, fetchSavedState, persistSaveState,
    handleOpenFile, matrixDecrypt, unlockAchievement, playSound, cancelAlex,
    getMissionObjective, getNextStepMessage, getAlexEmoji,
    buildSaveState, applySaveState,
    addLog,
  };
}
