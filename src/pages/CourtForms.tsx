import React from 'react'
import { Gavel, FileText, Download } from 'lucide-react'
import { Header } from '../components/layout/Header'
import { Card, CardContent } from '../components/ui/Card'

const courtForms = [
  {
    id: '1',
    name: 'Motion to Vacate',
    description: 'Motion to vacate void orders entered without proper jurisdiction',
    jurisdiction: 'NH Superior Court',
    type: 'motion',
  },
  {
    id: '2',
    name: 'Declaratory Judgment',
    description: 'Request for declaratory relief regarding constitutional violations',
    jurisdiction: 'NH Superior Court',
    type: 'pleading',
  },
  {
    id: '3',
    name: 'FOIA Appeal',
    description: 'Appeal denied or delayed FOIA requests',
    jurisdiction: 'Federal/State',
    type: 'appeal',
  },
  {
    id: '4',
    name: 'Complaint Letter',
    description: 'Formal complaint to AG regarding criminal conduct',
    jurisdiction: 'NH AG Office',
    type: 'complaint',
  },
  {
    id: '5',
    name: 'Affidavit of Truth',
    description: 'Sworn statement documenting facts',
    jurisdiction: 'Any Court',
    type: 'affidavit',
  },
  {
    id: '6',
    name: 'Discovery Request',
    description: 'Request for production of documents',
    jurisdiction: 'Federal/State',
    type: 'discovery',
  },
]

export const CourtForms: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <Header 
        title="Court Forms" 
        subtitle="Common court forms and legal documents"
      />

      {/* Quick Reference */}
      <div className="mb-6 rounded-lg bg-gradient-to-r from-violet-500 to-violet-600 p-4 text-white">
        <h3 className="font-semibold mb-2">Quick Reference: Kilton Library Case</h3>
        <div className="text-sm opacity-90">
          <p>• Primary: NH Superior Court declaratory judgment</p>
          <p>• Parallel: NH AG criminal complaint</p>
          <p>• Federal: FBI FOIA for records</p>
        </div>
      </div>

      {/* Forms Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {courtForms.map((form) => (
          <Card key={form.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-4">
              <div className="mb-3 flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <Gavel className="h-5 w-5 text-violet-500" />
                  <h3 className="font-semibold text-gray-900">{form.name}</h3>
                </div>
                <button
                  className="text-gray-400 hover:text-blue-500"
                  title="Download form"
                >
                  <Download className="h-4 w-4" />
                </button>
              </div>
              
              <p className="mb-3 text-sm text-gray-600">{form.description}</p>
              
              <div className="flex items-center gap-2">
                <span className="inline-block rounded-full bg-violet-100 px-2 py-1 text-xs font-medium text-violet-700 capitalize">
                  {form.type}
                </span>
                <span className="text-xs text-gray-500">• {form.jurisdiction}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filing Tips */}
      <div className="mt-8">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">Filing Tips</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="p-4">
            <h4 className="font-medium text-gray-900 mb-2">State Court (NH)</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• File with Clerk of Court</li>
              <li>• Include all supporting documentation</li>
              <li>• Request hearing date</li>
              <li>• Serve all parties</li>
            </ul>
          </Card>
          <Card className="p-4">
            <h4 className="font-medium text-gray-900 mb-2">Federal (FOIA/AG)</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• FBI: gamma-api.polymarket.com</li>
              <li>• Fee waiver justification required</li>
              <li>• Document all correspondence</li>
              <li>• Track response deadlines</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  )
}
