import { useEffect, useRef, useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import CodeEditor from './components/CodeEditor'
import OutputPanel from './components/OutputPanel'
import { languages, getLanguage } from './languages'
import { runCode } from './api'

const initialCode = Object.fromEntries(
  languages.map((lang) => [lang.id, lang.defaultCode]),
)

function App() {
  const [activeLanguage, setActiveLanguage] = useState(languages[0].id)
  const [codeByLanguage, setCodeByLanguage] = useState<Record<string, string>>(initialCode)
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [shareCopied, setShareCopied] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  const language = getLanguage(activeLanguage)
  const code = codeByLanguage[activeLanguage]

  const handleCodeChange = (value: string) => {
    setCodeByLanguage((prev) => ({ ...prev, [activeLanguage]: value }))
  }

  const handleRun = async () => {
    setIsRunning(true)
    setError('')
    try {
      const result = await runCode(activeLanguage, code)
      setOutput(result.output)
      setError(result.error)
    } catch (err) {
      setOutput('')
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setIsRunning(false)
    }
  }

  const handleClear = () => {
    setOutput('')
    setError('')
  }

  const handleToggleFullscreen = async () => {
    if (!containerRef.current) return

    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen()
    } else {
      await document.exitFullscreen()
    }
  }

  const handleShare = async () => {
    await navigator.clipboard.writeText(code)
    setShareCopied(true)
    setTimeout(() => setShareCopied(false), 1500)
  }

  return (
    <div className="app" data-theme={theme} ref={containerRef}>
      <Sidebar activeLanguage={activeLanguage} onSelect={setActiveLanguage} />

      <div className="main">
        <Header
          fileName={language.fileName}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          onToggleFullscreen={handleToggleFullscreen}
          isFullscreen={isFullscreen}
          onShare={handleShare}
          onRun={handleRun}
          isRunning={isRunning}
          shareCopied={shareCopied}
        />

        <div className="workspace">
          <div className="editor-pane">
            <CodeEditor
              language={language.monacoLang}
              value={code}
              theme={theme}
              onChange={handleCodeChange}
            />
          </div>
          <OutputPanel
            output={output}
            error={error}
            isRunning={isRunning}
            onClear={handleClear}
          />
        </div>
      </div>
    </div>
  )
}

export default App
