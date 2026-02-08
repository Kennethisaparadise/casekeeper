import React from 'react'
import { useCaseStore } from '../../store/caseStore'

interface HeaderProps {
  title?: string
  subtitle?: string
  actions?: React.ReactNode
}

export const Header: React.FC<HeaderProps> = ({ 
  title, 
  subtitle, 
  actions 
}) => {
  const { getActiveCase, timelineEvents } = useCaseStore()
  const activeCase = getActiveCase()

  const timelineConflicts = React.useMemo(() => {
    const events = timelineEvents
    const conflicts: typeof events = []
    for (let i = 0; i < events.length; i++) {
      for (let j = i + 1; j < events.length; j++) {
        const e1 = events[i], e2 = events[j]
        if (e1.date === e2.date && 
            ((e1.title.toLowerCase().includes('exit') || e1.title.toLowerCase().includes('left')) &&
             (e2.title.toLowerCase().includes('present') || e2.title.toLowerCase().includes('stay')))) {
          conflicts.push(e1, e2)
        }
      }
    }
    return [...new Set(conflicts)]
  }, [timelineEvents])

  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
      <div>
        <h1 className="text-lg font-semibold text-gray-900">
          {activeCase?.name || 'No Case Selected'} / {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-gray-500">{subtitle}</p>
        )}
      </div>
      
      <div className="flex items-center gap-3">
        {timelineConflicts.length > 0 && (
          <span className="flex items-center gap-1.5 rounded-md bg-red-50 px-3 py-1 text-xs font-medium text-red-600">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            {timelineConflicts.length} conflict{timelineConflicts.length !== 1 ? 's' : ''} detected
          </span>
        )}
        {actions}
      </div>
    </header>
  )
}
