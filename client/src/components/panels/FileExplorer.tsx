import { FILES } from "@/data/files";
import type { FileSystemNode } from "@/types/game";

type FileExplorerProps = {
  focusedPanel: "left" | "center" | "right" | null;
  setFocusedPanel: (v: "left" | "center" | "right" | null) => void;
  currentPath: string[];
  setCurrentPath: (v: string[]) => void;
  handleOpenFile: (filename: string) => void;
  onlineUsers: Array<{ username: string }>;
};

export default function FileExplorer({
  focusedPanel,
  setFocusedPanel,
  currentPath,
  setCurrentPath,
  handleOpenFile,
  onlineUsers,
}: FileExplorerProps) {
  const isOpen = (name: string) => currentPath.includes(name);

  const toggleFolder = (name: string) => {
    setCurrentPath(isOpen(name) ? [] : [...currentPath, name]);
  };

  return (
    <aside
      className={`panel-border p-4 flex flex-col transition-all duration-300 ease-out overflow-hidden pointer-events-auto ${
        focusedPanel === "left"
          ? "basis-[70%] border-cyber-cyan shadow-[0_0_15px_rgba(0,245,212,0.3)]"
          : focusedPanel
            ? "basis-[15%] opacity-60"
            : "w-72 flex-shrink-0"
      }`}
    >
      <div
        className="flex justify-between items-center mb-4 pb-3 border-b border-cyber-cyan/20 cursor-pointer select-none"
        onDoubleClick={() => setFocusedPanel(focusedPanel === "left" ? null : "left")}
      >
        <h2 className="font-display text-cyber-cyan text-sm font-bold tracking-wider flex items-center gap-2 text-glow-sm">
          📁 FILES
        </h2>
        <button
          className="text-xs text-cyber-muted hover:text-cyber-cyan transition p-1 rounded hover:bg-cyber-cyan/10 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            setFocusedPanel(focusedPanel === "left" ? null : "left");
          }}
        >
          {focusedPanel === "left" ? "🔽" : "⤢"}
        </button>
      </div>
      <div className="flex-1 overflow-y-auto space-y-3 pr-2">
        {Object.entries(FILES).map(([folderName, folderData]: [string, typeof FILES[string]]) => {
          const open = isOpen(folderName);
          return (
            <div key={folderName}>
              <div
                className="file-tree-item text-cyber-purple hover:text-cyber-cyan cursor-pointer flex items-center gap-2"
                onClick={() => toggleFolder(folderName)}
              >
                <span className="text-xs">{open ? "▼" : "▶"}</span>
                <span className="font-bold text-sm">{folderName}</span>
              </div>
              {open && (
                <div className="ml-6 mt-2 space-y-2 border-l border-cyber-purple/30 pl-3">
                  {Object.entries(folderData.content).map(([filename, fileData]: [string, FileSystemNode]) => (
                    <div
                      key={filename}
                      className="file-tree-item text-xs text-cyber-muted hover:text-cyber-cyan cursor-pointer flex items-center gap-2"
                      onClick={() => handleOpenFile(filename)}
                    >
                      <span>
                        {fileData.type === "folder" ? "📁" : (fileData as { locked?: boolean }).locked ? "🔒" : "📄"}
                      </span>
                      <span>{filename}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-4 border-t border-cyber-purple/30">
        <h3 className="text-cyber-cyan text-xs mb-2 flex items-center gap-2">
          <span className="online-dot relative" /> ONLINE ({onlineUsers.length})
        </h3>
        <div className="max-h-24 overflow-y-auto space-y-1">
          {onlineUsers.map((u, i) => (
            <div key={i} className="text-[10px] text-cyber-muted flex items-center gap-1">
              <span className="w-1 h-1 bg-cyber-cyan rounded-full" />
              {u.username}
            </div>
          ))}
          {onlineUsers.length === 0 && (
            <p className="text-[10px] text-cyber-muted italic">No other operators currently connected.</p>
          )}
        </div>
      </div>
    </aside>
  );
}
