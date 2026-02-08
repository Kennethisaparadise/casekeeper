import React, { useState } from 'react'
import { Plus, Trash2, AlertTriangle } from 'lucide-react'
import { useCaseStore } from '../store/caseStore'
import { useEvidenceForm } from '../hooks/useForms'
import { Header } from '../components/layout/Header'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, Textarea, FormField, Select } from '../components/ui/Input'

const significanceColors: Record<string, string> = {
  critical: 'bg-red-500',
  high: 'bg-orange-500',
  medium: 'bg-amber-500',
  low: 'bg-green-500',
}

const typeIcons: Record<string, string> = {
  document: '📄',
  recording: '🎙️',
  photo: '📷',
  testimony: '👤',
  other: '📋',
}

export const Evidence: React.FC = () => {
  const { evidence, setEvidence } = useCaseStore()
  const { submit: addEvidence } = useEvidenceForm()
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    type: 'document' as const,
    significance: 'medium' as const,
    description: '',
    source: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addEvidence({
      ...formData,
    })
    setFormData({
      title: '',
      type: 'document',
      significance: 'medium',
      description: '',
      source: '',
    })
    setIsAdding(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Delete this evidence?')) {
      setEvidence((prev: any[]) => prev.filter((e: any) => e.id !== id))
    }
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <Header 
        title="Evidence" 
        subtitle="Manage case evidence"
        actions={
          <Button onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-1" />
            Add Evidence
          </Button>
        }
      />

      {/* Add Evidence Form */}
      {isAdding && (
        <Card className="mb-6">
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormField label="Title">
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Evidence title"
                />
              </FormField>
              
              <div className="grid grid-cols-2 gap-4">
                <FormField label="Type">
                  <Select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                  >
                    <option value="document">Document</option>
                    <option value="recording">Recording</option>
                    <option value="photo">Photo</option>
                    <option value="testimony">Testimony</option>
                    <option value="other">Other</option>
                  </Select>
                </FormField>
                <FormField label="Significance">
                  <Select
                    value={formData.significance}
                    onChange={(e) => setFormData({ ...formData, significance: e.target.value as any })}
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
                  placeholder="Describe the evidence..."
                  rows={3}
                />
              </FormField>
              
              <FormField label="Source">
                <Input
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  placeholder="Where was this obtained?"
                />
              </FormField>
              
              <div className="flex gap-2">
                <Button type="submit">Add Evidence</Button>
                <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </Card>
      )}

      {/* Evidence Summary */}
      <div className="mb-6 grid grid-cols-4 gap-4">
        {['critical', 'high', 'medium', 'low'].map((level) => {
          const count = evidence.filter((e) => e.significance === level).length
          return (
            <div key={level} className={`rounded-lg p-4 text-center text-white ${significanceColors[level] || 'bg-gray-500'}`}>
              <div className="text-2xl font-bold">{count}</div>
              <div className="text-xs capitalize">{level}</div>
            </div>
          )
        })}
      </div>

      {/* Evidence List */}
      <div className="space-y-3">
        {evidence.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-white py-16 text-gray-500">
            <AlertTriangle className="mb-4 h-12 w-12 text-gray-300" />
            <p>No evidence added yet</p>
          </div>
        ) : (
          evidence.map((item) => {
            const badgeColor = significanceColors[item.significance] || significanceColors.medium
            return (
              <div key={item.id} className="flex items-start justify-between rounded-lg border border-gray-200 bg-white p-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{typeIcons[item.type] || '📋'}</span>
                  <div>
                    <h4 className="font-medium text-gray-900">{item.title}</h4>
                    <div className="mt-1 flex items-center gap-2">
                      <span className={`rounded px-2 py-0.5 text-xs font-medium text-white ${badgeColor}`}>
                        {item.significance.toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-500">• {item.type}</span>
                    </div>
                    {item.description && (
                      <p className="mt-2 text-sm text-gray-600">{item.description}</p>
                    )}
                    {item.source && (
                      <p className="mt-1 text-xs text-gray-500">Source: {item.source}</p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-gray-400 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
