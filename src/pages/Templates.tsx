import React from 'react'
import { BookOpen, Copy, FileText } from 'lucide-react'
import { useCaseStore } from '../store/caseStore'
import { Header } from '../components/layout/Header'
import { Card, CardContent } from '../components/ui/Card'

const defaultTemplates = [
  {
    id: '1',
    name: 'FBI FOIA Request',
    category: 'foia',
    description: 'Comprehensive FBI FOIA request template for federal records',
    content: `[YOUR INFO]
[DATE]

Federal Bureau of Investigation
Record/Information Dissemination Section
170 Marcel Drive
Winchester, VA 22602-4833

Re: Freedom of Information Act Request — {{NAME}}

Dear FOIA Officer:

I am requesting all records in FBI possession regarding me related to incidents at {{LIBRARY}}, {{LOCATION}}, occurring {{DATES}}:

1. INVESTIGATIVE FILES
Any case files, "persons" files, investigative materials, or communications regarding:
- Trespass orders issued against me ({{DATES}})
- {{INCIDENT_TYPE}} dispute at {{LIBRARY}}
- Any investigations initiated based on referrals from {{AGENCIES}}

2. EXCULPATORY EVIDENCE
I have obtained, via local FOIA, certified documentary evidence of serious misconduct...

Sincerely,
{{SIGNATURE}}
{{NAME}}
{{ADDRESS}}
{{EMAIL}}
{{PHONE}}`,
  },
  {
    id: '2',
    name: 'NH AG Complaint',
    category: 'legal',
    description: 'NH Attorney General formal complaint template',
    content: `[YOUR INFO]
[DATE]

New Hampshire Attorney General's Office
Office of the Attorney General
33 Capitol Street
Concord, NH 03301

Re: Formal Complaint — {{TITLE}}

Dear Attorney General:

I am filing a formal complaint regarding {{SUMMARY_OF_MISCONDUCT}}.

**INCIDENT CHRONOLOGY**

{{DETAILED_TIMELINE}}

**EVIDENCE OF CRIMINAL CONDUCT**

{{EVIDENCE_SECTIONS}}

**REQUEST FOR INVESTIGATION**

I request the NH Attorney General's Office investigate...

Respectfully,
{{SIGNATURE}}
{{NAME}}
{{ADDRESS}}
{{PHONE}}
{{EMAIL}}`,
  },
  {
    id: '3',
    name: 'Certified Mail Letter',
    category: 'mail',
    description: 'Template for formal legal correspondence',
    content: `{{NAME}}
{{ADDRESS}}
{{DATE}}

CERTIFIED MAIL
RETURN RECEIPT REQUESTED

{{RECIPIENT_NAME}}
{{RECIPIENT_ADDRESS}}

RE: {{SUBJECT}}

Dear {{RECIPIENT}}:

{{BODY}}

Sincerely,
{{SIGNATURE}}
{{NAME}}
{{CONTACT_INFO}}`,
  },
  {
    id: '4',
    name: 'Motion to Vacate',
    category: 'legal',
    description: 'Motion to vacate void orders',
    content: `IN THE {{COURT}}
COUNTY OF {{COUNTY}}, STATE OF {{STATE}}

{{NAME}},
    Petitioner,

v.
{{RESPONDENT}},
    Respondent.

Case No. {{CASE_NUMBER}}

MOTION TO VACATE

{{NAME}} hereby moves this Court for an Order vacating the [trespass order / finding / judgment] entered on {{DATE}} for the following reasons:

1. The order was obtained through fraud and misrepresentation.

2. The issuing official lacked proper authority.

3. Constitutional violations occurred during the proceedings.

WHEREFORE, Petitioner respectfully requests that this Court:
a) Vacate the aforementioned order;
b) Declare said order null and void; and
c) Grant such other relief as this Court deems just.

Respectfully submitted,
{{SIGNATURE}}
{{NAME}}, Pro Se
{{DATE}}`,
  },
]

export const Templates: React.FC = () => {
  const { templates } = useCaseStore()

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content)
    alert('Template copied to clipboard!')
  }

  const allTemplates = templates.length > 0 ? templates : defaultTemplates

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
      <Header 
        title="Document Templates" 
        subtitle="Pre-built templates for common legal documents"
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {allTemplates.map((template) => (
          <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="pt-4">
              <div className="mb-3 flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-sky-500" />
                  <h3 className="font-semibold text-gray-900">{template.name}</h3>
                </div>
                <button
                  onClick={() => handleCopy((template as any).content || '')}
                  className="text-gray-400 hover:text-blue-500"
                  title="Copy template"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
              
              <p className="mb-3 text-sm text-gray-600">{template.description}</p>
              
              <span className="inline-block rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600 capitalize">
                {template.category}
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
