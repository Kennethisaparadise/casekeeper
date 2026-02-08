import React, { useState } from 'react'
import { Plus, FileSearch, Check, X } from 'lucide-react'
import { useCaseStore } from '../store/caseStore'
import { useEvidenceForm } from '../hooks/useForms'
import { Header } from '../components/layout/Header'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, Textarea, FormField, Select } from '../components/ui/Input'

const significanceColors: Record<string, string> = {
  critical: 'border-l-red-500',
  high: 'border-l-orange-500',
  medium: 'border-l-amber-500',
  low: 'border-l-green-500',
}

const significanceBadges: Record<string, string> = {
  critical: 'bg-red-500',
  high: 'bg-orange-500',
  medium: 'bg-amber-500',
  low: 'bg-green-500',
}

export const Forensics: React.FC = () => {
  const { analyses, setAnalyses } = useCaseStore()
  const { submit: addAnalysis } = useEvidenceForm()
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [formData, setFormData] = useState({
    doc_title: '',
    findings: '',
    tampered: false,
    metadata: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addAnalysis({
      ...formData,
      significance: formData.tampered ? 'critical' : 'low',
      type: 'document',
      description: formData.findings,
      source: formData.metadata,
    })
    setFormData({ doc_title: '', findings: '', tampered: false, metadata: '' })
    setIsAnalyzing(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Delete this analysis?')) {
      setAnalyses((prev: any[]) => prev.filter((a: any) => a.id !== id))
    }
  }

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <Header 
        title="Document Forensics" 
        subtitle="Analyze and track document authenticity"
        actions={
          <Button onClick={() => setIsAnalyzing(true)}>
            <FileSearch className="h-4 w-4 mr-1" />
            Analyze Document
          </Button>
        }
      />

      {/* Analysis Form */}
      {isAnalyzing && (
        <Card className="mb-6">
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormField label="Document Title">
                <Input
                  value={formData.doc_title}
                  onChange={(e) => setFormData({ ...formData, doc_title: e.target.value })}
                  placeholder="Document name or title"
                />
              </FormField>
              
              <FormField label="Findings">
                <Textarea
                  value={formData.findings}
                  onChange={(e) => setFormData({ ...formData, findings: e.target.value })}
                  placeholder="Analysis findings..."
                  rows={4}
                />
              </FormField>
              
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.tampered}
                    onChange={(e) => setFormData({ ...formData, tampered: e.target.checked })}
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  <span className="text-sm font-medium">Tampered / Suspicious</span>
                </label>
                
                {formData.tampered && (
                  <span className="flex items-center gap-1 rounded bg-red-100 px-2 py-1 text-xs font-medium text-red-700">
                    <X className="h-3 w-3" />
                    Flagged as Tampered
                  </span>
                )}
              </div>
              
              <FormField label="Metadata">
                <Input
                  value={formData.metadata}
                  onChange={(e) => setFormData({ ...formData, metadata: e.target.value })}
                  placeholder="Document metadata (dates, sources, etc.)"
                />
              </FormField>
              
              <div className="flex gap-2">
                <Button type="submit">Save Analysis</Button>
                <Button type="button" variant="outline" onClick={() => setIsAnalyzing(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </Card>
      )}

      {/* Analysis Results */}
      <div className="space-y-4">
        {analyses.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-white py-16 text-gray-500">
            <FileSearch className="mb-4 h-12 w-12 text-gray-300" />
            <p>No document analyses yet</p>
          </div>
        ) : (
          analyses.map((analysis) => {
            const borderColor = significanceColors[analysis.significance] || significanceColors.medium
            const badgeColor = significanceBadges[analysis.significance] || significanceBadges.medium
            return (
              <div
                key={analysis.id}
                className={`rounded-lg border border-gray-200 bg-white p-4 ${borderColor} border-l-4`}
              >
                <div className="mb-2 flex items-start justify-between">
                  <h3 className="font-semibold text-gray-900">{analysis.doc_title}</h3>
                  <div className="flex items-center gap-2">
                    <span className={`rounded px-2 py-0.5 text-xs font-medium text-white ${badgeColor}`}>
                      {analysis.tampered ? 'TAMPERED' : 'CLEAN'}
                    </span>
                    <button
                      onClick={() => handleDelete(analysis.id)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                {analysis.findings && (
                  <p className="text-sm text-gray-600">{analysis.findings}</p>
                )}
                
                {analysis.metadata && (
                  <p className="mt-2 text-xs text-gray-500">Metadata: {analysis.metadata}</p>
                )}
                
                <p className="mt-2 text-xs text-gray-400">
                  Analyzed: {analysis.date_analyzed || analysis.created_at?.split('T')[0]}
                </p>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
