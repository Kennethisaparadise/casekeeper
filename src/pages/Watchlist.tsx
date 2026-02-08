import React, { useState } from 'react'
import { Plus, Trash2, Eye } from 'lucide-react'
import { useCaseStore } from '../store/caseStore'
import { usePartyForm } from '../hooks/useForms'
import { Header } from '../components/layout/Header'
import { Card, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, Textarea, Label, FormField, Select } from '../components/ui/Input'

const threatColors: Record<string, string> = {
  critical: 'bg-red-500',
  high: 'bg-orange-500',
  medium: 'bg-amber-500',
  low: 'bg-green-500',
}

export const Watchlist: React.FC = () => {
  const { watchlist, setWatchlist } = useCaseStore()
  const { submit: addPerson } = usePartyForm()
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    role: '',
    behavior: '',
    threat_level: 'medium' as const,
    reasons: '',
    indicators: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const indicators = formData.indicators.split(',').map(i => i.trim()).filter(i => i)
    
    const result = addPerson({
      name: formData.name,
      organization: formData.organization,
      role: formData.role,
      behavior: formData.behavior + '\n\nReasons: ' + formData.reasons,
      threat_level: formData.threat_level,
    })
    
    if (result) {
      setFormData({
        name: '',
        organization: '',
        role: '',
        behavior: '',
        threat_level: 'medium',
        reasons: '',
        indicators: '',
      })
      setIsAdding(false)
      setErrors({})
    }
  }

  const handleDelete = (id: string) => {
    if (confirm('Remove from watchlist?')) {
      setWatchlist((prev: any[]) => prev.filter((p: any) => p.id !== id))
    }
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <Header 
        title="Watch List" 
        subtitle="Monitor persons of interest"
        actions={
          <Button onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-1" />
            Add Person
          </Button>
        }
      />

      {/* Add Person Form */}
      {isAdding && (
        <Card className="mb-6">
          <CardContent className="pt-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField label="Name" error={errors.name}>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Person name"
                    error={!!errors.name}
                  />
                </FormField>
                <FormField label="Organization">
                  <Input
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="Organization"
                  />
                </FormField>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <FormField label="Role">
                  <Input
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    placeholder="Role/Position"
                  />
                </FormField>
                <FormField label="Threat Level">
                  <Select
                    value={formData.threat_level}
                    onChange={(e) => setFormData({ ...formData, threat_level: e.target.value as any })}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </Select>
                </FormField>
              </div>
              
              <FormField label="Behavior Observations">
                <Textarea
                  value={formData.behavior}
                  onChange={(e) => setFormData({ ...formData, behavior: e.target.value })}
                  placeholder="Describe suspicious behavior..."
                  rows={3}
                />
              </FormField>
              
              <FormField label="Reasons for Concern">
                <Textarea
                  value={formData.reasons}
                  onChange={(e) => setFormData({ ...formData, reasons: e.target.value })}
                  placeholder="Why this person is being watched..."
                  rows={2}
                />
              </FormField>
              
              <FormField label="Red Flags (comma separated)">
                <Input
                  value={formData.indicators}
                  onChange={(e) => setFormData({ ...formData, indicators: e.target.value })}
                  placeholder="e.g., inconsistent statements, documented lies"
                />
              </FormField>
              
              <div className="flex gap-2">
                <Button type="submit">Add to Watchlist</Button>
                <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Watchlist Items */}
      <div className="space-y-4">
        {watchlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-white py-16 text-gray-500">
            <Eye className="mb-4 h-12 w-12 text-gray-300" />
            <p>No one on the watchlist yet</p>
          </div>
        ) : (
          watchlist.map((person) => {
            const color = threatColors[person.suspicion_level] || threatColors.medium
            return (
              <div
                key={person.id}
                className="rounded-lg border border-gray-200 bg-white p-4 border-l-4"
                style={{ borderLeftColor: color.replace('bg-', '').replace('-500', '') }}
              >
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">{person.name}</h3>
                    {(person.organization || person.role) && (
                      <p className="text-sm text-gray-500">
                        {person.organization}{person.role && ` — ${person.role}`}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium text-white ${color}`}>
                      {person.suspicion_level.toUpperCase()}
                    </span>
                    <button
                      onClick={() => handleDelete(person.id)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                {person.behavior && (
                  <p className="mb-3 text-sm text-gray-600">{person.behavior}</p>
                )}
                
                {person.reasons && (
                  <p className="mb-3 text-sm text-gray-600">{person.reasons}</p>
                )}
                
                {person.indicators && person.indicators.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {person.indicators.map((ind: string, i: number) => (
                      <span
                        key={i}
                        className="rounded bg-red-50 px-2 py-0.5 text-xs text-red-600"
                      >
                        {ind}
                      </span>
                    ))}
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
