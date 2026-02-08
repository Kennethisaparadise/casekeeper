import React, { useState } from 'react'
import { Plus, Trash2, Search } from 'lucide-react'
import { useCaseStore } from '../store/caseStore'
import { useFOIAForm } from '../hooks/useForms'
import { Header } from '../components/layout/Header'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, Textarea, FormField, Select } from '../components/ui/Input'

const statusColors: Record<string, string> = {
  draft: 'bg-amber-100 text-amber-700',
  pending: 'bg-sky-100 text-sky-700',
  submitted: 'bg-blue-100 text-blue-700',
  under_review: 'bg-indigo-100 text-indigo-700',
  approved: 'bg-green-100 text-green-700',
  denied: 'bg-red-100 text-red-700',
  appealed: 'bg-purple-100 text-purple-700',
}

export const FOIA: React.FC = () => {
  const { foiaRequests, setFOIARequests } = useCaseStore()
  const { submit: addFOIA } = useFOIAForm()
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    agency: '',
    subject: '',
    status: 'draft' as const,
    date_sent: new Date().toISOString().split('T')[0],
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addFOIA(formData)
    setFormData({
      agency: '',
      subject: '',
      status: 'draft',
      date_sent: new Date().toISOString().split('T')[0],
    })
    setIsAdding(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Delete this FOIA request?')) {
      setFOIARequests((prev: any[]) => prev.filter((r: any) => r.id !== id))
    }
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <Header 
        title="FOIA Requests" 
        subtitle="Freedom of Information Act requests"
        actions={
          <Button onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-1" />
            New FOIA
          </Button>
        }
      />

      {/* Add FOIA Form */}
      {isAdding && (
        <Card className="mb-6">
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormField label="Agency">
                <Input
                  value={formData.agency}
                  onChange={(e) => setFormData({ ...formData, agency: e.target.value })}
                  placeholder="e.g., FBI, NH AG, etc."
                />
              </FormField>
              
              <FormField label="Subject">
                <Input
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Request subject"
                />
              </FormField>
              
              <div className="grid grid-cols-2 gap-4">
                <FormField label="Status">
                  <Select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  >
                    <option value="draft">Draft</option>
                    <option value="pending">Pending Review</option>
                    <option value="submitted">Submitted</option>
                    <option value="under_review">Under Review</option>
                    <option value="approved">Approved</option>
                    <option value="denied">Denied</option>
                    <option value="appealed">Appealed</option>
                  </Select>
                </FormField>
                <FormField label="Date Sent">
                  <Input
                    type="date"
                    value={formData.date_sent}
                    onChange={(e) => setFormData({ ...formData, date_sent: e.target.value })}
                  />
                </FormField>
              </div>
              
              <div className="flex gap-2">
                <Button type="submit">Save FOIA</Button>
                <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </Card>
      )}

      {/* FOIA Requests List */}
      <div className="space-y-3">
        {foiaRequests.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-white py-16 text-gray-500">
            <Search className="mb-4 h-12 w-12 text-gray-300" />
            <p>No FOIA requests yet</p>
          </div>
        ) : (
          foiaRequests.map((req) => (
            <div key={req.id} className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4">
              <div>
                <h4 className="font-medium text-gray-900">{req.agency}</h4>
                <p className="text-sm text-gray-600">{req.subject}</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className={`rounded px-2 py-0.5 text-xs ${statusColors[req.status] || statusColors.draft}`}>
                    {req.status.replace('_', ' ')}
                  </span>
                  <span className="text-xs text-gray-500">• {req.date_sent}</span>
                </div>
              </div>
              <button
                onClick={() => handleDelete(req.id)}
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
