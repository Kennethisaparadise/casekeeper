import React, { useState } from 'react'
import { Plus, Trash2, Mail } from 'lucide-react'
import { useCaseStore } from '../store/caseStore'
import { useMailForm } from '../hooks/useForms'
import { Header } from '../components/layout/Header'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, FormField, Select } from '../components/ui/Input'

const statusColors: Record<string, string> = {
  preparing: 'bg-amber-100 text-amber-700',
  sent: 'bg-blue-100 text-blue-700',
  delivered: 'bg-green-100 text-green-700',
  returned: 'bg-red-100 text-red-700',
  rejected: 'bg-red-100 text-red-700',
}

export const Mail: React.FC = () => {
  const { certifiedMail, setCertifiedMail } = useCaseStore()
  const { submit: addMail } = useMailForm()
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    recipient_name: '',
    tracking_number: '',
    status: 'preparing' as const,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addMail(formData)
    setFormData({
      recipient_name: '',
      tracking_number: '',
      status: 'preparing',
    })
    setIsAdding(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Delete this mail record?')) {
      setCertifiedMail((prev: any[]) => prev.filter((m: any) => m.id !== id))
    }
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <Header 
        title="Certified Mail" 
        subtitle="Track certified mail correspondence"
        actions={
          <Button onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-1" />
            Add Mail
          </Button>
        }
      />

      {/* Add Mail Form */}
      {isAdding && (
        <Card className="mb-6">
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormField label="Recipient Name">
                <Input
                  value={formData.recipient_name}
                  onChange={(e) => setFormData({ ...formData, recipient_name: e.target.value })}
                  placeholder="Full name of recipient"
                />
              </FormField>
              
              <FormField label="Tracking Number">
                <Input
                  value={formData.tracking_number}
                  onChange={(e) => setFormData({ ...formData, tracking_number: e.target.value })}
                  placeholder="Tracking number (if applicable)"
                />
              </FormField>
              
              <FormField label="Status">
                <Select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                >
                  <option value="preparing">Preparing</option>
                  <option value="sent">Sent</option>
                  <option value="delivered">Delivered</option>
                  <option value="returned">Returned</option>
                  <option value="rejected">Rejected</option>
                </Select>
              </FormField>
              
              <div className="flex gap-2">
                <Button type="submit">Add Mail</Button>
                <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </Card>
      )}

      {/* Mail Records List */}
      <div className="space-y-3">
        {certifiedMail.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-white py-16 text-gray-500">
            <Mail className="mb-4 h-12 w-12 text-gray-300" />
            <p>No certified mail records yet</p>
          </div>
        ) : (
          certifiedMail.map((mail) => (
            <div key={mail.id} className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4">
              <div>
                <h4 className="font-medium text-gray-900">{mail.recipient_name}</h4>
                {mail.tracking_number && (
                  <p className="text-sm text-gray-600">Tracking: {mail.tracking_number}</p>
                )}
                <div className="mt-1 flex items-center gap-2">
                  <span className={`rounded px-2 py-0.5 text-xs ${statusColors[mail.status] || statusColors.preparing}`}>
                    {mail.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleDelete(mail.id)}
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
