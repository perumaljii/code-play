interface HeaderProps {
  fileName: string
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  onToggleFullscreen: () => void
  isFullscreen: boolean
  onShare: () => void
  onRun: () => void
  isRunning: boolean
  shareCopied: boolean
}

function Header({
  fileName,
  theme,
  onToggleTheme,
  onToggleFullscreen,
  isFullscreen,
  onShare,
  onRun,
  isRunning,
  shareCopied,
}: HeaderProps) {
  return (
    <div className="editor-header">
      <div className="tab">{fileName}</div>

      <div className="header-actions">
        <button
          className="icon-btn"
          title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          onClick={onToggleFullscreen}
        >
          {isFullscreen ? (
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path
                fill="currentColor"
                d="M8 3v3a2 2 0 0 1-2 2H3v2h3a4 4 0 0 0 4-4V3H8zm8 0h-2v3a4 4 0 0 0 4 4h3V8h-3a2 2 0 0 1-2-2V3zm0 18v-3a4 4 0 0 0-4-4h0a4 4 0 0 0 0 8h4zm-8 0v-3a2 2 0 0 0-2-2H3v-2h3a4 4 0 0 1 4 4v3H8z"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path
                fill="currentColor"
                d="M3 9V3h6v2H5v4H3zm12-6h6v6h-2V5h-4V3zM5 15v4h4v2H3v-6h2zm14 4v-4h2v6h-6v-2h4z"
              />
            </svg>
          )}
        </button>

        <button className="icon-btn" title="Toggle theme" onClick={onToggleTheme}>
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path
                fill="currentColor"
                d="M12 4V2m0 20v-2m8-8h2M2 12h2m13.66-6.66 1.41-1.41M4.93 19.07l1.41-1.41M19.07 19.07l-1.41-1.41M4.93 4.93l1.41 1.41M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path
                fill="currentColor"
                d="M12.3 3a9 9 0 1 0 8.7 8.7 7 7 0 0 1-8.7-8.7z"
              />
            </svg>
          )}
        </button>

        <button className="btn btn-outline" onClick={onShare}>
          <svg viewBox="0 0 24 24" width="16" height="16">
            <path
              fill="currentColor"
              d="M18 16.08a2.9 2.9 0 0 0-1.9.7l-6.6-3.85a2.86 2.86 0 0 0 0-1.86l6.53-3.81a3 3 0 1 0-1-1.72l-6.53 3.81a3 3 0 1 0 0 4.3l6.6 3.85a2.9 2.9 0 1 0 2.9-1.42z"
            />
          </svg>
          {shareCopied ? 'Copied!' : 'Share'}
        </button>

        <button className="btn btn-primary" onClick={onRun} disabled={isRunning}>
          {isRunning ? 'Running…' : 'Run'}
        </button>
      </div>
    </div>
  )
}

export default Header
