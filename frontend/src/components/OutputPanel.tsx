interface OutputPanelProps {
  output: string
  error: string
  isRunning: boolean
  onClear: () => void
}

function OutputPanel({ output, error, isRunning, onClear }: OutputPanelProps) {
  const hasContent = output || error

  return (
    <div className="output-panel">
      <div className="output-header">
        <span>Output</span>
        <button className="btn btn-text" onClick={onClear}>
          Clear
        </button>
      </div>
      <div className="output-body">
        {isRunning && <span className="output-status">Running your code…</span>}
        {!isRunning && !hasContent && (
          <span className="output-placeholder">Click "Run" to see the output here.</span>
        )}
        {!isRunning && output && <pre className="output-text">{output}</pre>}
        {!isRunning && error && <pre className="output-text output-error">{error}</pre>}
      </div>
    </div>
  )
}

export default OutputPanel
