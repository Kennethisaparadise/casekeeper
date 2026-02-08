import React, { useState } from 'react'
import { Plus, Trash2, FileText } from 'lucide-react'
import { useCaseStore } from '../store/caseStore'
import { Header } from '../components/layout/Header'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, FormField, Select } from '../components/ui/Input'

export const Documents: React.FC = () => {
  const { documents, setDocuments } = useCaseStore()
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    type: 'other' as const,
    description: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setDocuments((prev: any[]) => [
      ...prev,
      {
        id: Date.now().toString(),
        ...formData,
        created_at: new Date().toISOString(),
        case_id: '',
      }
    ])
    setFormData({ title: '', type: 'other', description: '' })
    setIsAdding(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Delete this document?')) {
      setDocuments((prev: any[]) => prev.filter((d: any) => d.id !== id))
    }
  }

  const typeColors: Record<string, string> = {
    pleading: 'bg-blue-100 text-blue-700',
    motion: 'bg-violet-100 text-violet-700',
    letter: 'bg-green-100 text-green-700',
    evidence: 'bg-amber-100 text-amber-700',
    correspondence: 'bg-sky-100 text-sky-700',
    other: 'bg-gray-100 text-gray-700',
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <Header 
        title="Documents" 
        subtitle="Manage case documents"
        actions={
          <Button onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-1" />
            Add Document
          </Button>
        }
      />

      {/* Add Document Form */}
      {isAdding && (
        <Card className="mb-6">
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormField label="Title">
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Document title"
                />
              </FormField>
              
              <FormField label="Type">
                <Select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                >
                  <option value="other">Other</option>
                  <option value="pleading">Pleading</option>
                  <option value="motion">Motion</option>
                  <option value="letter">Letter</option>
                  <option value="evidence">Evidence</option>
                  <option value="correspondence">Correspondence</option>
                </Select>
              </FormField>
              
              <FormField label="Description">
                <Input
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description"
                />
              </FormField>
              
              <div className="flex gap-2">
                <Button type="submit">Add Document</Button>
                <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </Card>
      )}

      {/* Documents List */}
      <div className="space-y-3">
        {documents.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-white py-16 text-gray-500">
            <FileText className="mb-4 h-12 w-12 text-gray-300" />
            <p>No documents yet</p>
          </div>
        ) : (
          documents.map((doc) => (
            <div key={doc.id} className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-gray-400" />
                <div>
                  <h4 className="font-medium text-gray-900">{doc.title}</h4>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span className={`rounded px-2 py-0.5 text-xs ${typeColors[doc.type] || typeColors.other}`}>
                      {doc.type}
                    </span>
                    <span>•</span>
                    <span>{doc.created_at?.split('T')[0] || 'Unknown date'}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleDelete(doc.id)}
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
