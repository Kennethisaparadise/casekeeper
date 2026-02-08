import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { 
  Scale, Book, Clock, Eye, FileSearch, AlertOctagon, 
  Users, Target, FileText, Search, Mail, AlertTriangle,
  BookOpen, Gavel, Plus, ChevronDown
} from 'lucide-react'
import { useCaseStore } from '../../store/caseStore'
import { Button } from '../ui/Button'
import { Select } from '../ui/Input'
import { cn } from '../../lib/utils'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Scale },
  { id: 'journal', label: 'Journal', icon: Book },
  { id: 'timeline', label: 'Timeline', icon: Clock },
  { id: 'watchlist', label: 'Watch List', icon: Eye },
  { id: 'forensics', label: 'Forensics', icon: FileSearch },
  { id: 'risks', label: 'Risk Assessment', icon: AlertOctagon },
  { id: 'parties', label: 'Opposing Parties', icon: Users },
  { id: 'strategy', label: 'Strategy', icon: Target },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'foia', label: 'FOIA Requests', icon: Search },
  { id: 'mail', label: 'Certified Mail', icon: Mail },
  { id: 'evidence', label: 'Evidence', icon: AlertTriangle },
  { id: 'templates', label: 'Templates', icon: BookOpen },
  { id: 'courtforms', label: 'Court Forms', icon: Gavel },
]

interface SidebarProps {
  onAddCase?: () => void
}

export const Sidebar: React.FC<SidebarProps> = ({ onAddCase }) => {
  const { cases, activeCaseId, setActiveCase, theme, setTheme } = useCaseStore()
  const location = useLocation()
  const currentView = location.pathname.split('/')[1] || 'dashboard'

  return (
    <div className="flex h-full w-64 flex-col bg-slate-900 text-white">
      {/* Header */}
      <div className="border-b border-slate-700 p-4">
        <h1 className="flex items-center gap-2 text-lg font-semibold">
          <Scale className="h-5 w-5" />
          CaseKeeper Pro
        </h1>
        <p className="text-xs text-slate-400">Legal Case Management</p>
      </div>

      {/* Case Selector */}
      <div className="border-b border-slate-700 p-4">
        <Select
          value={activeCaseId || ''}
          onChange={(e) => setActiveCase(e.target.value || null)}
          className="mb-3 bg-slate-800 text-sm"
        >
          <option value="">-- Select Case --</option>
          {cases.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
        <Button
          variant="outline"
          size="sm"
          onClick={onAddCase}
          className="w-full border-dashed border-slate-600 text-slate-300 hover:bg-slate-800"
        >
          <Plus className="h-4 w-4 mr-1" />
          New Case
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2">
        {navItems.map((item) => {
          const isActive = currentView === item.id
          return (
            <NavLink
              key={item.id}
              to={`/${item.id}`}
              className={cn(
                'flex items-center gap-3 px-4 py-2.5 text-sm transition-colors',
                isActive
                  ? 'bg-sky-500/10 text-sky-400 border-l-2 border-sky-400'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              )}
            >
              <item.icon className="h-4 w-4" />
              <span className="flex-1">{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      {/* Footer - Theme Toggle */}
      <div className="border-t border-slate-700 p-4">
        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white"
        >
          <div className="h-4 w-4 rounded-full bg-slate-600" />
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    </div>
  )
}
