import React, { useState } from 'react'
import { Plus, Trash2, Edit2, Book } from 'lucide-react'
import { useCaseStore } from '../store/caseStore'
import { useJournalForm } from '../hooks/useForms'
import { Header } from '../components/layout/Header'
import { Card, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, Textarea, Label, FormField } from '../components/ui/Input'

const categoryColors: Record<string, string> = {
  surveillance: 'border-l-amber-500 bg-amber-50',
  staged: 'border-l-red-500 bg-red-50',
  coincidence: 'border-l-emerald-500 bg-emerald-50',
  pattern: 'border-l-violet-500 bg-violet-50',
  other: 'border-l-gray-400 bg-gray-50',
}

const categoryLabels: Record<string, { label: string; color: string }> = {
  surveillance: { label: 'Surveillance', color: 'bg-amber-500' },
  staged: { label: 'Staged', color: 'bg-red-500' },
  coincidence: { label: 'Coincidence', color: 'bg-emerald-500' },
  pattern: { label: 'Pattern', color: 'bg-violet-500' },
  other: { label: 'Other', color: 'bg-gray-400' },
}

export const Journal: React.FC = () => {
  const { journal, setJournal } = useCaseStore()
  const { submit: addEntry } = useJournalForm()
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    category: 'other' as const,
    content: '',
    tags: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const sortedJournal = [...journal].sort(
    (a, b) => new Date(b.date || b.created_at).getTime() - new Date(a.date || a.created_at).getTime()
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const tags = formData.tags.split(',').map(t => t.trim()).filter(t => t)
    
    const result = addEntry({
      ...formData,
      tags,
      date: new Date().toISOString().split('T')[0],
    })
    
    if (result) {
      setFormData({ title: '', category: 'other', content: '', tags: '' })
      setIsAdding(false)
      setErrors({})
    }
  }

  const handleDelete = (id: string) => {
    if (confirm('Delete this entry?')) {
      setJournal((prev: any[]) => prev.filter((e: any) => e.id !== id))
    }
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <Header 
        title="Journal" 
        subtitle="Track observations and evidence"
        actions={
          <Button onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-1" />
            Add Entry
          </Button>
        }
      />

      {/* Add Entry Form */}
      {isAdding && (
        <Card className="mb-6">
          <CardContent className="pt-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormField label="Title" error={errors.title}>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Entry title"
                  error={!!errors.title}
                />
              </FormField>
              
              <FormField label="Category" error={errors.category}>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                  className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="other">Other</option>
                  <option value="surveillance">Surveillance</option>
                  <option value="staged">Staged</option>
                  <option value="coincidence">Coincidence</option>
                  <option value="pattern">Pattern</option>
                </select>
              </FormField>
              
              <FormField label="Description" error={errors.content}>
                <Textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Describe your observation..."
                  rows={4}
                  error={!!errors.content}
                />
              </FormField>
              
              <FormField label="Tags (comma separated)">
                <Input
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="e.g., witness, document, timeline"
                />
              </FormField>
              
              <div className="flex gap-2">
                <Button type="submit">Save Entry</Button>
                <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Journal Entries */}
      {sortedJournal.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-white py-16 text-gray-500">
          <Book className="mb-4 h-12 w-12 text-gray-300" />
          <p>No journal entries yet</p>
        </div>
      ) : (
        <div className="grid auto-rows-max grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sortedJournal.map((entry) => {
            const cat = categoryLabels[entry.category] || categoryLabels.other
            return (
              <div
                key={entry.id}
                className={`relative rounded-lg border border-gray-200 bg-white p-4 ${categoryColors[entry.category] || categoryColors.other}`}
              >
                <div className="mb-2 flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">{entry.title}</h3>
                    <span className={`inline-block rounded-full px-2 py-0.5 text-xs text-white ${cat.color}`}>
                      {cat.label}
                    </span>
                  </div>
                  <button
                    onClick={() => handleDelete(entry.id)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                
                <p className="mb-3 text-sm text-gray-600">{entry.content}</p>
                
                <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
                  {entry.tags && entry.tags.length > 0 && (
                    <div className="flex gap-1">
                      {entry.tags.map((tag: string, i: number) => (
                        <span key={i} className="rounded bg-gray-100 px-2 py-0.5">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="ml-auto">{entry.date || entry.created_at?.split('T')[0]}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
