import { languages } from '../languages'

interface SidebarProps {
  activeLanguage: string
  onSelect: (id: string) => void
}

function Sidebar({ activeLanguage, onSelect }: SidebarProps) {
  return (
    <nav className="sidebar">
      {languages.map((lang) => {
        const Icon = lang.icon
        return (
          <button
            key={lang.id}
            className={`sidebar-item ${lang.id === activeLanguage ? 'active' : ''}`}
            title={lang.label}
            onClick={() => onSelect(lang.id)}
          >
            <Icon size={22} color={lang.color} />
          </button>
        )
      })}
    </nav>
  )
}

export default Sidebar
