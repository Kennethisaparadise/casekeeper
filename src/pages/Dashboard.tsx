import React from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Search, Mail, AlertTriangle, Target, FileText, 
  Scale, Book, Clock, Eye, FileSearch, AlertOctagon,
  Users
} from 'lucide-react'
import { useCaseStore } from '../store/caseStore'
import { Header } from '../components/layout/Header'
import { Card, CardContent } from '../components/ui/Card'
import { cn } from '../lib/utils'

export const Dashboard: React.FC = () => {
  const navigate = useNavigate()
  const { 
    cases, documents, foiaRequests, evidence, 
    parties, risks, timelineEvents, getActiveCase 
  } = useCaseStore()
  
  const activeCase = getActiveCase()
  const timelineConflicts = React.useMemo(() => {
    const events = timelineEvents.filter(e => e.case_id === activeCase?.id)
    const conflicts: typeof events = []
    for (let i = 0; i < events.length; i++) {
      for (let j = i + 1; j < events.length; j++) {
        const e1 = events[i], e2 = events[j]
        if (e1.date === e2.date && 
            ((e1.title.toLowerCase().includes('exit')) &&
             (e2.title.toLowerCase().includes('present') || e2.title.toLowerCase().includes('stay')))) {
          conflicts.push(e1, e2)
        }
      }
    }
    return [...new Set(conflicts)]
  }, [timelineEvents, activeCase?.id])

  const stats = [
    { label: 'Documents', value: documents.length, icon: FileText, color: 'bg-blue-500' },
    { label: 'FOIA', value: foiaRequests.length, icon: Search, color: 'bg-sky-500' },
    { label: 'Evidence', value: evidence.length, icon: AlertTriangle, color: 'bg-amber-500' },
    { label: 'Conflicts', value: timelineConflicts.length, icon: AlertOctagon, color: 'bg-red-500', danger: true },
    { label: 'Critical', value: risks.filter(r => r.level === 'critical').length, icon: AlertTriangle, color: 'bg-red-500', danger: true },
    { label: 'Parties', value: parties.length, icon: Users, color: 'bg-violet-500' },
  ]

  const quickActions = [
    { id: 'foia', label: 'New FOIA', icon: Search, color: 'text-sky-500', bg: 'bg-sky-50' },
    { id: 'mail', label: 'Certified Mail', icon: Mail, color: 'text-green-500', bg: 'bg-green-50' },
    { id: 'evidence', label: 'Add Evidence', icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-50' },
    { id: 'strategy', label: 'Strategy', icon: Target, color: 'text-violet-500', bg: 'bg-violet-50' },
  ]

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {activeCase?.name || 'No Case Selected'}
        </h1>
        <p className="text-gray-500">
          {activeCase?.description || 'Select or create a case to get started'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="mb-6 grid grid-cols-6 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={cn(
              'rounded-lg p-4 text-center',
              stat.danger 
                ? 'bg-gradient-to-br from-red-500 to-red-600 text-white' 
                : 'bg-gradient-to-br from-sky-500 to-sky-600 text-white'
            )}
          >
            <div className="text-3xl font-bold">{stat.value}</div>
            <div className="mt-1 text-xs opacity-90">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-6">
        <h2 className="mb-3 text-lg font-semibold text-gray-900">Quick Actions</h2>
        <div className="grid grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <div
              key={action.id}
              onClick={() => navigate(`/${action.id}`)}
              className={cn(
                'cursor-pointer rounded-lg border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md',
                action.bg
              )}
            >
              <action.icon className={cn('mb-2 h-6 w-6', action.color)} />
              <h3 className="text-sm font-medium text-gray-900">{action.label}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardContent className="pt-4">
            <h3 className="mb-3 font-semibold text-gray-900">Recent Documents</h3>
            {documents.length === 0 ? (
              <p className="text-sm text-gray-500">No documents yet</p>
            ) : (
              <div className="space-y-2">
                {documents.slice(0, 5).map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between rounded bg-gray-50 p-2">
                    <span className="text-sm font-medium">{doc.title}</span>
                    <span className="text-xs text-gray-500">{doc.type}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <h3 className="mb-3 font-semibold text-gray-900">Active FOIA Requests</h3>
            {foiaRequests.length === 0 ? (
              <p className="text-sm text-gray-500">No FOIA requests yet</p>
            ) : (
              <div className="space-y-2">
                {foiaRequests.filter(f => f.status !== 'approved' && f.status !== 'denied').slice(0, 5).map((foia) => (
                  <div key={foia.id} className="flex items-center justify-between rounded bg-gray-50 p-2">
                    <span className="text-sm font-medium">{foia.agency}</span>
                    <span className={cn(
                      'rounded px-2 py-0.5 text-xs',
                      foia.status === 'draft' && 'bg-amber-100 text-amber-700',
                      foia.status === 'pending' && 'bg-sky-100 text-sky-700',
                      foia.status === 'submitted' && 'bg-blue-100 text-blue-700'
                    )}>
                      {foia.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
