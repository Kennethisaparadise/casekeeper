import React, { useState } from 'react'
import { Plus, Trash2, AlertOctagon } from 'lucide-react'
import { useCaseStore } from '../store/caseStore'
import { Header } from '../components/layout/Header'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, Textarea, FormField, Select } from '../components/ui/Input'

const levelColors: Record<string, string> = {
  critical: 'border-l-red-500 bg-red-50',
  high: 'border-l-orange-500 bg-orange-50',
  medium: 'border-l-amber-500 bg-amber-50',
  low: 'border-l-green-500 bg-green-50',
}

const levelBadges: Record<string, string> = {
  critical: 'bg-red-500',
  high: 'bg-orange-500',
  medium: 'bg-amber-500',
  low: 'bg-green-500',
}

export const Risks: React.FC = () => {
  const { risks, setRisks } = useCaseStore()
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    level: 'medium' as const,
    description: '',
    mitigation: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setRisks((prev: any[]) => [
      ...prev,
      {
        id: Date.now().toString(),
        ...formData,
        date_added: new Date().toISOString().split('T')[0],
      }
    ])
    setFormData({ title: '', level: 'medium', description: '', mitigation: '' })
    setIsAdding(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Delete this risk?')) {
      setRisks((prev: any[]) => prev.filter((r: any) => r.id !== id))
    }
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <Header 
        title="Risk Assessment" 
        subtitle="Identify and track case risks"
        actions={
          <Button onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-1" />
            Add Risk
          </Button>
        }
      />

      {/* Add Risk Form */}
      {isAdding && (
        <Card className="mb-6">
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField label="Risk Title">
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., Statute of Limitations"
                  />
                </FormField>
                <FormField label="Severity">
                  <Select
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value as any })}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </Select>
                </FormField>
              </div>
              
              <FormField label="Description">
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the risk..."
                  rows={3}
                />
              </FormField>
              
              <FormField label="Mitigation Strategy">
                <Textarea
                  value={formData.mitigation}
                  onChange={(e) => setFormData({ ...formData, mitigation: e.target.value })}
                  placeholder="How to mitigate this risk..."
                  rows={2}
                />
              </FormField>
              
              <div className="flex gap-2">
                <Button type="submit">Add Risk</Button>
                <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </Card>
      )}

      {/* Risk Summary */}
      <div className="mb-6 grid grid-cols-4 gap-4">
        {['critical', 'high', 'medium', 'low'].map((level) => {
          const count = risks.filter((r) => r.level === level).length
          const colors = levelBadges[level]
          return (
            <div key={level} className={`rounded-lg p-4 text-center ${levelColors[level]}`}>
              <div className="text-2xl font-bold">{count}</div>
              <div className="text-xs capitalize">{level}</div>
            </div>
          )
        })}
      </div>

      {/* Risk Items */}
      <div className="space-y-4">
        {risks.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-white py-16 text-gray-500">
            <AlertOctagon className="mb-4 h-12 w-12 text-gray-300" />
            <p>No risks identified yet</p>
          </div>
        ) : (
          [...risks].sort((a, b) => {
            const order = { critical: 0, high: 1, medium: 2, low: 3 }
            return (order[a.level as keyof typeof order] || 3) - (order[b.level as keyof typeof order] || 3)
          }).map((risk) => {
            const colors = levelColors[risk.level] || levelColors.medium
            const badge = levelBadges[risk.level] || levelBadges.medium
            return (
              <div key={risk.id} className={`rounded-lg border border-gray-200 bg-white p-4 ${colors} border-l-4`}>
                <div className="mb-2 flex items-start justify-between">
                  <h3 className="font-semibold text-gray-900">{risk.title}</h3>
                  <div className="flex items-center gap-2">
                    <span className={`rounded px-2 py-0.5 text-xs font-medium text-white ${badge}`}>
                      {risk.level.toUpperCase()}
                    </span>
                    <button
                      onClick={() => handleDelete(risk.id)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                {risk.description && (
                  <p className="mb-2 text-sm text-gray-600">{risk.description}</p>
                )}
                
                {risk.mitigation && (
                  <div className="rounded bg-white/50 p-2">
                    <span className="text-xs font-medium text-green-600">→ </span>
                    <span className="text-sm text-gray-700">{risk.mitigation}</span>
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
