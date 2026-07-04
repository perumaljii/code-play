import Editor from '@monaco-editor/react'

interface CodeEditorProps {
  language: string
  value: string
  theme: 'dark' | 'light'
  onChange: (value: string) => void
}

function CodeEditor({ language, value, theme, onChange }: CodeEditorProps) {
  return (
    <Editor
      language={language}
      value={value}
      theme={theme === 'dark' ? 'vs-dark' : 'light'}
      onChange={(next) => onChange(next ?? '')}
      options={{
        fontSize: 15,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        automaticLayout: true,
        padding: { top: 16 },
      }}
    />
  )
}

export default CodeEditor
