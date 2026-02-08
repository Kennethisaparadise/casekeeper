import React, { useState } from 'react'
import { Plus, Trash2, AlertTriangle } from 'lucide-react'
import { useCaseStore } from '../store/caseStore'
import { useTimelineForm } from '../hooks/useForms'
import { Header } from '../components/layout/Header'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, Textarea, Label, FormField } from '../components/ui/Input'

export const Timeline: React.FC = () => {
  const { timelineEvents, timelineConflicts: conflicts, setTimelineEvents } = useCaseStore()
  const { submit: addEvent } = useTimelineForm()
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    date: new Date().toISOString().split('T')[0],
    event_type: 'incident',
    description: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const sortedEvents = [...timelineEvents].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  )

  const detectedConflicts = React.useMemo(() => {
    const events = sortedEvents
    const conflicts: typeof events = []
    for (let i = 0; i < events.length; i++) {
      for (let j = i + 1; j < events.length; j++) {
        const e1 = events[i], e2 = events[j]
        if (e1.date === e2.date && 
            ((e1.title.toLowerCase().includes('exit') || e1.title.toLowerCase().includes('left')) &&
             (e2.title.toLowerCase().includes('present') || e2.title.toLowerCase().includes('stay') || e2.title.toLowerCase().includes('was there')))) {
          conflicts.push(e1, e2)
        }
      }
    }
    return [...new Set(conflicts)]
  }, [sortedEvents])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const result = addEvent(formData)
    
    if (result) {
      setFormData({
        title: '',
        date: new Date().toISOString().split('T')[0],
        event_type: 'incident',
        description: '',
      })
      setIsAdding(false)
      setErrors({})
    }
  }

  const handleDelete = (id: string) => {
    if (confirm('Delete this event?')) {
      setTimelineEvents((prev: any[]) => prev.filter((e: any) => e.id !== id))
    }
  }

  const isConflict = (event: any) => 
    detectedConflicts.some((c: any) => c.id === event.id)

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <Header 
        title="Timeline" 
        subtitle="Track case chronology"
        actions={
          <Button onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-1" />
            Add Event
          </Button>
        }
      />

      {/* Conflicts Alert */}
      {detectedConflicts.length > 0 && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <h3 className="font-semibold text-red-800">
              Contradiction{detectedConflicts.length !== 1 ? 's' : ''} Detected
            </h3>
          </div>
          <div className="space-y-2">
            {detectedConflicts.map((event: any) => (
              <div key={event.id} className="flex items-center gap-2 rounded bg-white p-2 border-l-4 border-red-500">
                <span className="text-sm font-medium">{event.title}</span>
                <span className="text-xs text-gray-500">{event.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Event Form */}
      {isAdding && (
        <Card className="mb-6">
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField label="Title" error={errors.title}>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Event title"
                    error={!!errors.title}
                  />
                </FormField>
                <FormField label="Date" error={errors.date}>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    error={!!errors.date}
                  />
                </FormField>
              </div>
              
              <FormField label="Event Type">
                <select
                  value={formData.event_type}
                  onChange={(e) => setFormData({ ...formData, event_type: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="incident">Incident</option>
                  <option value="document">Document</option>
                  <option value="communication">Communication</option>
                  <option value="legal">Legal</option>
                  <option value="other">Other</option>
                </select>
              </FormField>
              
              <FormField label="Description">
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Event details..."
                  rows={3}
                />
              </FormField>
              
              <div className="flex gap-2">
                <Button type="submit">Save Event</Button>
                <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </Card>
      )}

      {/* Timeline Events */}
      <div className="space-y-3">
        {sortedEvents.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-white py-16 text-gray-500">
            <p>No timeline events yet</p>
          </div>
        ) : (
          sortedEvents.map((event) => (
            <div
              key={event.id}
              className={`flex gap-4 rounded-lg border border-gray-200 bg-white p-4 ${
                isConflict(event) ? 'border-l-4 border-l-red-500' : 'border-l-4 border-l-sky-500'
              }`}
            >
              <div className="flex-shrink-0 text-sm text-gray-500 min-w-[100px]">
                {event.date}
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{event.title}</h4>
                <p className="text-sm text-gray-600 capitalize">{event.event_type}</p>
                {event.description && (
                  <p className="mt-1 text-sm text-gray-500">{event.description}</p>
                )}
              </div>
              <button
                onClick={() => handleDelete(event.id)}
                className="text-gray-400 hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
