import React from 'react'
import { Target, Check } from 'lucide-react'
import { useCaseStore } from '../store/caseStore'
import { Header } from '../components/layout/Header'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

const strategicActions = [
  { priority: 'high', action: 'Submit FBI FOIA', reason: 'Obtain federal records', status: 'pending' },
  { priority: 'high', action: 'File NH AG complaint', reason: 'Criminal investigation referral', status: 'pending' },
  { priority: 'medium', action: 'File declaratory judgment', reason: 'Void trespass orders in NH Superior Court', status: 'pending' },
  { priority: 'medium', action: 'Subpoena Google for deleted texts', reason: 'Recover exculpatory evidence', status: 'pending' },
  { priority: 'low', action: 'Document oath violations', reason: 'Challenge official authority', status: 'pending' },
]

const priorityColors: Record<string, string> = {
  critical: 'border-l-red-500 bg-red-50',
  high: 'border-l-orange-500 bg-orange-50',
  medium: 'border-l-amber-500 bg-amber-50',
  low: 'border-l-green-500 bg-green-50',
}

const priorityBadges: Record<string, string> = {
  critical: 'bg-red-500',
  high: 'bg-orange-500',
  medium: 'bg-amber-500',
  low: 'bg-green-500',
}

export const Strategy: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <Header 
        title="Strategic Action Plan" 
        subtitle="Prioritized legal strategy"
      />

      {/* Strategy Overview */}
      <div className="mb-6 rounded-lg bg-gradient-to-r from-violet-500 to-violet-600 p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <Target className="h-6 w-6" />
          <h2 className="text-xl font-semibold">Case Strategy</h2>
        </div>
        <p className="opacity-90">
          Focused approach: Federal FOIA first, state AG complaint parallel, NH Superior Court for declaratory relief.
        </p>
      </div>

      {/* Strategic Actions */}
      <div className="space-y-4">
        {strategicActions.map((item, index) => {
          const colors = priorityColors[item.priority] || priorityColors.medium
          const badge = priorityBadges[item.priority] || priorityBadges.medium
          return (
            <div key={index} className={`rounded-lg border border-gray-200 bg-white p-4 ${colors} border-l-4`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`rounded px-2 py-0.5 text-xs font-medium text-white ${badge}`}>
                      {item.priority.toUpperCase()}
                    </span>
                    <h3 className="font-semibold text-gray-900">{item.action}</h3>
                  </div>
                  <p className="text-sm text-gray-600">{item.reason}</p>
                </div>
                <Button variant="ghost" size="sm" className="ml-4">
                  <Check className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Resources */}
      <div className="mt-8">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">Key Resources</h3>
        <div className="grid grid-cols-3 gap-4">
          <Card className="p-4">
            <h4 className="font-medium text-gray-900 mb-2">FBI FOIA</h4>
            <p className="text-sm text-gray-500">
              Request federal investigative files, NCIC records, Guardian/Sentinel database entries.
            </p>
          </Card>
          <Card className="p-4">
            <h4 className="font-medium text-gray-900 mb-2">NH AG Complaint</h4>
            <p className="text-sm text-gray-500">
              Criminal referral for coordinated misconduct by library, board, town, and police.
            </p>
          </Card>
          <Card className="p-4">
            <h4 className="font-medium text-gray-900 mb-2">Declaratory Judgment</h4>
            <p className="text-sm text-gray-500">
              NH Superior Court action to void trespass orders as unconstitutional.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
