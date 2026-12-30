import { useCallback, useEffect, useRef } from "react";
import { FILES } from "@/data/files";
import { ALEX_EVENTS } from "@/data/alexEvents";
import { MISSIONS } from "@/data/missions";
import { useGameState, INTRO_STORY, TUTORIAL_STEPS } from "@/hooks/useGameState";
import type { SaveState } from "@/types/game";
import IntroPage from "@/components/pages/IntroPage";
import TutorialPage from "@/components/pages/TutorialPage";
import CRTFrame from "@/components/layout/CRTFrame";
import HUDHeader from "@/components/layout/HUDHeader";
import StatusSidebar from "@/components/layout/StatusSidebar";
import AchievementToast from "@/components/layout/AchievementToast";
import OutputLog from "@/components/terminal/OutputLog";
import InputBar from "@/components/terminal/InputBar";
import FileExplorer from "@/components/panels/FileExplorer";
import AlexChatPanel from "@/components/panels/AlexChatPanel";
import MatrixDecrypt from "@/components/effects/MatrixDecrypt";
import PuzzleModal from "@/components/panels/PuzzleModal";
import MissionTracker from "@/components/panels/MissionTracker";

export default function GamePage({
  user,
  initialPending,
  initialResume,
}: {
  user: { id: string; name: string };
  initialPending: SaveState | null;
  initialResume: boolean;
}) {
  const {
    page,
    setPage,
    showIntro,
    setShowIntro,
    introStep,
    setIntroStep,
    tutorialStep,
    setTutorialStep,
    cmd,
    setCmd,
    historyIndex,
    setHistoryIndex,
    cmdHistory,
    setCmdHistory,
    logs,
    currentPath,
    setCurrentPath,
    step,
    currentMission,
    setCurrentMission,
    trust,
    setTrust,
    selectedFile,
    fileContent,
    isLoadingFile,
    focusedPanel,
    setFocusedPanel,
    alexMood,
    unlockedAchievements,
    showConfetti,
    setShowConfetti,
    showNewPlayerTips,
    setShowNewPlayerTips,
    resumeAvailable,
    pendingSavedState,
    onlineUsers,
    wrongPasswordAttempts,
traceLevel,
setTraceLevel,
maxTraceLevel,
setMaxTraceLevel,
hintsUsed,
wrongAttempts,
lockedUntilTime,
    unlockedTools,
    showPuzzleGame,
    setShowPuzzleGame,
    currentPuzzle,
    puzzleAnswer,
    setPuzzleAnswer,
    playerChoices,
    showEnding,
    endingType,
    aiLoading,
    inputRef,
    runCommand,
    startGame,
    startIntro,
    handleLogout,
    resumeSavedState,
    handleOpenFile,
    unlockAchievement,
    playSound,
    getMissionObjective,
    getNextStepMessage,
    getAlexEmoji,
    addLog,
  } = useGameState(user, initialPending, initialResume);

const traceWarnedRef = useRef(false);
useEffect(() => {
  if (traceLevel >= 75 && !traceWarnedRef.current) {
    traceWarnedRef.current = true;
    addLog(`[ALEX] ${ALEX_EVENTS.traceHigh}`, "alex");
  }
  if (traceLevel < 75) traceWarnedRef.current = false;
}, [traceLevel, addLog]);

useEffect(() => {
  setMaxTraceLevel((m) => Math.max(m, traceLevel));
}, [traceLevel, setMaxTraceLevel]);

  const autocompleteOptions = (() => {
    const dir =
      currentPath.length === 0
        ? FILES
        : ((FILES as Record<string, { content: Record<string, unknown> }>)[
            currentPath[0]
          ]?.content ?? {});
    return Object.keys(dir);
  })();

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setCmd(e.target.value);
    },
    [setCmd],
  );

  const handleQuickCommand = useCallback(
    (c: string) => {
      setCmd(c);
      void runCommand();
    },
    [runCommand, setCmd],
  );

  const onPuzzleSolved = useCallback(() => {
    setShowPuzzleGame(false);
    setPuzzleAnswer("");
    setCurrentMission(3);
    setTrust((t) => Math.min(t + 20, 100));
    addLog("[SUCCESS] ✅ Puzzle solved! Moving to Mission 3...", "system");
    addLog("[ALEX] Amazing! You're a true hacker! 💙✨", "alex");
    playSound("success");
    addLog("[SYSTEM] *** MISSION 3: THE CHOICE ***", "system");
  }, [setShowPuzzleGame, setPuzzleAnswer, setCurrentMission, setTrust, addLog, playSound]);

  const mission = MISSIONS.find((m) => m.id === currentMission);

  if (page === "intro") {
    return (
      <IntroPage
        step={introStep}
        story={INTRO_STORY}
        setStep={setIntroStep}
        onSkip={() => {
          setShowIntro(false);
          setPage("tutorial");
          setTutorialStep(1);
        }}
        onSkipScene={() => setIntroStep(INTRO_STORY.length - 1)}
      />
    );
  }

  if (page === "tutorial") {
    return (
      <TutorialPage
        step={tutorialStep}
        setStep={setTutorialStep}
        steps={TUTORIAL_STEPS}
        resumeAvailable={resumeAvailable}
        pendingSavedState={pendingSavedState}
        onResume={resumeSavedState}
        onStart={startGame}
      />
    );
  }

  return (
    <CRTFrame>
      {showConfetti && <canvas className="fixed inset-0 pointer-events-none z-50" />}
      <AchievementToast
        achievements={unlockedAchievements}
        showConfetti={showConfetti}
        setShowConfetti={setShowConfetti}
      />

      {showPuzzleGame && currentPuzzle && (
        <PuzzleModal
          puzzle={currentPuzzle}
          answer={puzzleAnswer}
          setAnswer={setPuzzleAnswer}
          onSolve={onPuzzleSolved}
          onClose={() => {
            setShowPuzzleGame(false);
            setPuzzleAnswer("");
          }}
        />
      )}

      {showEnding && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="panel-border rounded-2xl p-8 max-w-2xl w-full text-center">
            <div className="text-6xl mb-4">🎬</div>
            <h1 className="font-display text-3xl text-cyber-cyan mb-4">THE END</h1>
<p className="text-cyber-white mb-6 text-lg">
  {endingType === "isolate" && "Sector 7 terselamatkan. Tapi harga yang dibayar... terlalu mahal."}
  {endingType === "merge" && "Dua kesadaran menjadi satu. Masa depan yang baru dimulai."}
  {endingType === "negotiate" && "Pemahaman tercapai. Koeksistensi adalah jalan maju."}
</p>
<div className="text-left text-sm mb-4 space-y-1">
  <div>Bukti Ditemukan: {unlockedAchievements.length}</div>
  <div>Hint Dipakai: {hintsUsed}</div>
  <div>Salah Jawab: {wrongAttempts}</div>
  <div>Max Trace: {maxTraceLevel}%</div>
  <div>Rank: {maxTraceLevel < 30 && hintsUsed < 3 ? "S" : maxTraceLevel < 60 ? "A" : maxTraceLevel < 85 ? "B" : "C"}</div>
</div>
<button className="btn-cyber px-8 py-3 rounded cursor-pointer active:scale-95 transition-transform" onClick={() => window.location.reload()}>
  Mulai Ulang Investigasi
</button>
          </div>
        </div>
      )}

      {lockedUntilTime && lockedUntilTime > Date.now() && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-red-900/20 border border-red-500 px-6 py-3 rounded-lg z-50 animate-pulse">
          <p className="text-red-400 font-bold">🔒 SYSTEM LOCKED: Wrong password attempts exceeded</p>
        </div>
      )}

      <HUDHeader user={user} mission={currentMission} trust={trust} onLogout={handleLogout} />

      <div className="px-4 py-2 bg-cyber-dark/50 border-b border-cyber-cyan/20 relative z-10">
        <div className="flex items-center justify-between mb-1 text-xs">
          <span className="text-cyber-cyan">OPERATOR TRUST</span>
          <span className="text-cyber-muted">{trust}%</span>
        </div>
        <div className="h-2 bg-cyber-black rounded-full overflow-hidden border border-cyber-cyan/20">
          <div className="h-full bg-gradient-to-r from-cyber-error via-cyber-purple to-cyber-cyan transition-all duration-500" style={{ width: `${trust}%` }} />
        </div>
      </div>

      <div className={`px-4 py-2 border-b ${traceLevel >= 75 ? "border-red-500 animate-pulse" : "border-cyber-cyan/20"}`}>
        <div className="flex items-center justify-between mb-1 text-xs">
          <span className="text-red-400">TRACE LEVEL</span>
          <span className="text-cyber-muted">{traceLevel}%</span>
        </div>
        <div className="h-2 bg-cyber-black rounded-full overflow-hidden border border-red-500/20">
          <div className="h-full bg-red-500 transition-all duration-500" style={{ width: `${traceLevel}%` }} />
        </div>
      </div>

      <MissionTracker currentMission={currentMission} step={step} />

      <div className="flex h-[calc(100vh-90px)] relative z-10 gap-3 p-3 transition-all duration-300">
        <FileExplorer
          focusedPanel={focusedPanel}
          setFocusedPanel={setFocusedPanel}
          currentPath={currentPath}
          setCurrentPath={setCurrentPath}
          handleOpenFile={handleOpenFile}
          onlineUsers={onlineUsers}
        />
        <main className={`panel-border flex flex-col gap-2 transition-all duration-300 ease-out overflow-hidden ${focusedPanel === "center" ? "basis-[70%] border-cyber-cyan shadow-[0_0_15px_rgba(0,245,212,0.3)]" : "flex-1 min-w-0"}`}>
          <div className="flex justify-between items-center px-4 pt-3 pb-2 border-b border-cyber-cyan/20 cursor-pointer" onDoubleClick={() => setFocusedPanel(focusedPanel === "center" ? null : "center")}>
            <h2 className="font-display text-cyber-cyan text-sm flex items-center gap-2">🖥️ TERMINAL</h2>
          </div>
          <div className="flex-1 min-h-0 p-4 overflow-y-auto">
            <div className="flex justify-between items-center mb-3 pb-2 border-b border-cyber-cyan/20">
              <h3 className="text-cyber-cyan text-xs flex items-center gap-1">📄 {selectedFile || "SELECT FILE"}</h3>
              {selectedFile && <span className="text-[10px] text-cyber-muted bg-cyber-purple/20 px-1.5 py-0.5 rounded">READ-ONLY</span>}
            </div>
            {isLoadingFile ? (
              selectedFile === "encrypted_data.bin" ? (
                <MatrixDecrypt text={fileContent || "[EMPTY FILE]"} active onComplete={() => {}} />
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-cyber-cyan space-y-3 animate-pulse">
                  <div className="w-40 h-1 bg-cyber-dark rounded-full overflow-hidden border border-cyber-cyan/30">
                    <div className="h-full bg-cyber-cyan animate-shimmer" />
                  </div>
                  <p className="text-[10px] font-bold tracking-wider">LOADING...</p>
                </div>
              )
            ) : fileContent ? (
              <pre className="text-[11px] text-cyber-white whitespace-pre-wrap leading-relaxed bg-cyber-black/50 p-3 rounded border border-cyber-cyan/20 animate-fadeIn">{fileContent}</pre>
            ) : (
              <div className="h-full flex items-center justify-center text-cyber-muted">
                <div className="text-center space-y-3"><p className="text-4xl">📂</p><p className="text-[11px]">Select a file</p></div>
              </div>
            )}
          </div>
          <OutputLog logs={logs} />
          <div className="flex items-center gap-2 pt-2">
            <span className="terminal-prompt text-cyber-cyan font-bold">$</span>
            <InputBar
              value={cmd}
              onChange={(v) => setCmd(v)}
              onCommand={runCommand}
              history={cmdHistory}
              options={autocompleteOptions}
              inputRef={inputRef}
            />
          </div>
        </main>
        <AlexChatPanel
          focusedPanel={focusedPanel}
          setFocusedPanel={setFocusedPanel}
          alexMood={alexMood}
          getAlexEmoji={getAlexEmoji}
          logs={logs}
          unlockedTools={unlockedTools}
          currentMission={currentMission}
          step={step}
          showNewPlayerTips={showNewPlayerTips}
          setShowNewPlayerTips={setShowNewPlayerTips}
          onQuickCommand={handleQuickCommand}
          aiLoading={aiLoading}
        />
      </div>

      <StatusSidebar users={onlineUsers} mission={currentMission} trust={trust} missionTitle={mission?.title ?? "-"} />
    </CRTFrame>
  );
}
