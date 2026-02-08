import React, { useState } from 'react'
import { Plus, Trash2, Users } from 'lucide-react'
import { useCaseStore } from '../store/caseStore'
import { Header } from '../components/layout/Header'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, Textarea, FormField } from '../components/ui/Input'

export const Parties: React.FC = () => {
  const { parties, setParties } = useCaseStore()
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    role: '',
    behavior: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setParties((prev: any[]) => [
      ...prev,
      {
        id: Date.now().toString(),
        ...formData,
        threat_level: '',
        date_added: new Date().toISOString().split('T')[0],
      }
    ])
    setFormData({ name: '', organization: '', role: '', behavior: '' })
    setIsAdding(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Remove this party?')) {
      setParties((prev: any[]) => prev.filter((p: any) => p.id !== id))
    }
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <Header 
        title="Opposing Parties" 
        subtitle="Track adverse parties and their behavior"
        actions={
          <Button onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-1" />
            Add Party
          </Button>
        }
      />

      {/* Add Party Form */}
      {isAdding && (
        <Card className="mb-6">
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormField label="Name">
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Party name"
                />
              </FormField>
              
              <div className="grid grid-cols-2 gap-4">
                <FormField label="Organization">
                  <Input
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="Organization"
                  />
                </FormField>
                <FormField label="Role">
                  <Input
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    placeholder="Role/Position"
                  />
                </FormField>
              </div>
              
              <FormField label="Behavior Observations">
                <Textarea
                  value={formData.behavior}
                  onChange={(e) => setFormData({ ...formData, behavior: e.target.value })}
                  placeholder="Document their behavior in this case..."
                  rows={4}
                />
              </FormField>
              
              <div className="flex gap-2">
                <Button type="submit">Add Party</Button>
                <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </Card>
      )}

      {/* Parties List */}
      <div className="space-y-4">
        {parties.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-white py-16 text-gray-500">
            <Users className="mb-4 h-12 w-12 text-gray-300" />
            <p>No parties added yet</p>
          </div>
        ) : (
          parties.map((party) => (
            <div key={party.id} className="rounded-lg border border-gray-200 bg-white p-4 border-l-4 border-l-violet-500">
              <div className="mb-2 flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{party.name}</h3>
                  {(party.organization || party.role) && (
                    <p className="text-sm text-gray-500">
                      {party.organization}{party.role && ` — ${party.role}`}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleDelete(party.id)}
                  className="text-gray-400 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              
              {party.behavior && (
                <div className="mt-3 rounded bg-gray-50 p-3">
                  <span className="text-xs font-medium text-gray-500 uppercase">Behavior</span>
                  <p className="mt-1 text-sm text-gray-700">{party.behavior}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
