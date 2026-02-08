import React, { useState, useEffect } from 'react'
import { Scale, Book, Eye, Clock, AlertTriangle, AlertOctagon, Users, Target, FileText, Search, Mail, Plus, Trash2, Gavel, FileSearch, BookOpen } from 'lucide-react'

interface Case { id: string; name: string; description: string; status: string; start_date: string }
interface JournalEntry { id: string; title: string; category: string; content: string; tags: string[]; date: string }
interface TimelineEvent { id: string; title: string; date: string; event_type: string; description: string }
interface WatchlistItem { id: string; name: string; organization: string; role: string; suspicion_level: string; reasons: string; indicators: string[]; date_added: string }
interface RiskItem { id: string; title: string; level: string; description: string; mitigation: string; date_added: string }
interface PartyItem { id: string; name: string; organization: string; role: string; behavior: string; threat_level: string; date_added: string }
interface Document { id: string; title: string; type: string; created_at: string; case_id: string }
interface FOIA { id: string; agency: string; subject: string; status: string; date_sent: string; case_id: string }
interface MailItem { id: string; recipient_name: string; tracking_number: string; status: string; case_id: string }
interface EvidenceItem { id: string; title: string; type: string; significance: string; description: string; case_id: string }
interface Forensic { id: string; doc_title: string; findings: string; tampered: boolean; metadata: string; date_analyzed: string }

const STORAGE_KEYS = {
  CASES: 'casekeeper_cases', DOCUMENTS: 'casekeeper_documents', FOIAS: 'casekeeper_foias',
  MAIL: 'casekeeper_mail', TIMELINE: 'casekeeper_timeline', EVIDENCE: 'casekeeper_evidence',
  JOURNAL: 'casekeeper_journal', WATCHLIST: 'casekeeper_watchlist',
  FORENSICS: 'casekeeper_forensics', RISKS: 'casekeeper_risks', PARTIES: 'casekeeper_parties',
}

const generateId = (): string => Date.now().toString(36) + Math.random().toString(36).substr(2)
const saveData = (key: string, data: unknown[]): void => { localStorage.setItem(key, JSON.stringify(data)) }
const loadData = <T,>(key: string): T[] => { try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : [] } catch { return [] } }

const styles: Record<string, React.CSSProperties> = {
  container: { display: 'flex', height: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' },
  sidebar: { width: '280px', background: '#0f172a', color: 'white', display: 'flex', flexDirection: 'column' as const },
  main: { flex: 1, display: 'flex', flexDirection: 'column' as const, overflow: 'hidden' },
  content: { flex: 1, overflow: 'auto', padding: '24px', background: '#f1f5f9' },
  card: { background: 'white', borderRadius: '8px', padding: '16px', marginBottom: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  cardClick: { background: 'white', borderRadius: '8px', padding: '16px', marginBottom: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', cursor: 'pointer', transition: 'transform 0.1s' },
  btn: { padding: '10px 16px', borderRadius: '6px', border: 'none', background: '#0ea5e9', color: 'white', cursor: 'pointer', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' },
  btnDanger: { padding: '6px 10px', borderRadius: '4px', border: 'none', background: '#ef4444', color: 'white', cursor: 'pointer', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' },
  stat: { background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)', borderRadius: '8px', padding: '16px', textAlign: 'center' as const, color: 'white' },
  statDanger: { background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', borderRadius: '8px', padding: '16px', textAlign: 'center' as const, color: 'white' },
  sectionTitle: { fontSize: '18px', fontWeight: '600', color: '#1e293b', marginBottom: '16px', paddingBottom: '8px', borderBottom: '2px solid #0ea5e9' },
}

export default function App() {
  const [view, setView] = useState('dashboard')
  const [cases, setCases] = useState<Case[]>(() => loadData<Case>(STORAGE_KEYS.CASES))
  const [activeId, setActiveId] = useState<string | null>(() => loadData<Case>(STORAGE_KEYS.CASES)[0]?.id || null)
  const [documents, setDocuments] = useState<Document[]>(() => loadData<Document>(STORAGE_KEYS.DOCUMENTS))
  const [foias, setFoias] = useState<FOIA[]>(() => loadData<FOIA>(STORAGE_KEYS.FOIAS))
  const [mailItems, setMailItems] = useState<MailItem[]>(() => loadData<MailItem>(STORAGE_KEYS.MAIL))
  const [timeline, setTimeline] = useState<TimelineEvent[]>(() => loadData<TimelineEvent>(STORAGE_KEYS.TIMELINE))
  const [evidence, setEvidence] = useState<EvidenceItem[]>(() => loadData<EvidenceItem>(STORAGE_KEYS.EVIDENCE))
  const [journal, setJournal] = useState<JournalEntry[]>(() => loadData<JournalEntry>(STORAGE_KEYS.JOURNAL))
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>(() => loadData<WatchlistItem>(STORAGE_KEYS.WATCHLIST))
  const [forensics, setForensics] = useState<Forensic[]>(() => loadData<Forensic>(STORAGE_KEYS.FORENSICS))
  const [risks, setRisks] = useState<RiskItem[]>(() => loadData<RiskItem>(STORAGE_KEYS.RISKS))
  const [parties, setParties] = useState<PartyItem[]>(() => loadData<PartyItem>(STORAGE_KEYS.PARTIES))

  useEffect(() => {
    saveData(STORAGE_KEYS.CASES, cases); saveData(STORAGE_KEYS.DOCUMENTS, documents); saveData(STORAGE_KEYS.FOIAS, foias)
    saveData(STORAGE_KEYS.MAIL, mailItems); saveData(STORAGE_KEYS.TIMELINE, timeline); saveData(STORAGE_KEYS.EVIDENCE, evidence)
    saveData(STORAGE_KEYS.JOURNAL, journal); saveData(STORAGE_KEYS.WATCHLIST, watchlist); saveData(STORAGE_KEYS.FORENSICS, forensics)
    saveData(STORAGE_KEYS.RISKS, risks); saveData(STORAGE_KEYS.PARTIES, parties)
  }, [cases, documents, foias, mailItems, timeline, evidence, journal, watchlist, forensics, risks, parties])

  const activeCase = cases.find((c: Case) => c.id === activeId)
  const addCase = (name: string): void => {
    const nc: Case = { id: generateId(), name, description: '', status: 'active', start_date: new Date().toISOString().split('T')[0] }
    setCases(prev => [...prev, nc]); setActiveId(nc.id)
  }
  const addTimelineEvent = (title: string, type: string, desc: string): void => {
    if (!activeId) return
    setTimeline(prev => [...prev, { id: generateId(), case_id: activeId, title, event_type: type, description: desc, date: new Date().toISOString().split('T')[0] }])
  }
  const detectConflicts = () => {
    const conflicts: any[] = []
    for (let i = 0; i < timeline.length; i++) {
      for (let j = i + 1; j < timeline.length; j++) {
        const e1 = timeline[i], e2 = timeline[j]
        if (e1.date === e2.date && ((e1.title.toLowerCase().includes('exit') || e1.title.toLowerCase().includes('left')) && (e2.title.toLowerCase().includes('present') || e2.title.toLowerCase().includes('stay')))) {
          conflicts.push({ description: `Contradiction: "${e1.title}" vs "${e2.title}"` })
        }
      }
    }
    return conflicts
  }
  const timelineConflicts = detectConflicts()
  const getLevelColor = (level: string) => {
    const colors: Record<string, string> = { critical: '#dc2626', high: '#ef4444', medium: '#f59e0b', low: '#22c55e', draft: '#f59e0b', pending: '#0ea5e9', active: '#22c55e' }
    return colors[level] || '#6b7280'
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Scale },
    { id: 'journal', label: 'Journal', icon: Book },
    { id: 'timeline', label: 'Timeline', icon: Clock, badge: timelineConflicts.length },
    { id: 'watchlist', label: 'Watch List', icon: Eye },
    { id: 'forensics', label: 'Forensics', icon: FileSearch },
    { id: 'risks', label: 'Risk Assessment', icon: AlertOctagon },
    { id: 'parties', label: 'Opposing Parties', icon: Users },
    { id: 'strategy', label: 'Strategy', icon: Target },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'foia', label: 'FOIA Requests', icon: Search },
    { id: 'mail', label: 'Certified Mail', icon: Mail },
    { id: 'evidence', label: 'Evidence', icon: AlertTriangle },
    { id: 'templates', label: 'Templates', icon: BookOpen },
    { id: 'courtforms', label: 'Court Forms', icon: Gavel },
  ]

  const renderNavItem = (item: typeof navItems[0]) => {
    const isActive = view === item.id
    return (
      <div key={item.id} onClick={() => setView(item.id)}
        style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 16px', cursor: 'pointer',
          color: isActive ? '#38bdf8' : '#94a3b8', background: isActive ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
          borderLeft: isActive ? '3px solid #38bdf8' : '3px solid transparent' }}>
        <item.icon size={18} /><span style={{ fontSize: '14px', flex: 1 }}>{item.label}</span>
        {item.badge && item.badge > 0 && <span style={{ background: '#ef4444', color: 'white', padding: '2px 8px', borderRadius: '10px', fontSize: '11px' }}>{item.badge}</span>}
      </div>
    )
  }

  const renderDashboard = () => (
    <div>
      <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>{activeCase?.name || 'No Case Selected'}</h1>
      <p style={{ color: '#64748b', marginBottom: '24px' }}>{activeCase?.description || 'Select or create a case'}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '12px', marginBottom: '24px' }}>
        <div style={styles.stat}><div style={{ fontSize: '32px', fontWeight: 'bold' }}>{documents.length}</div><div style={{ fontSize: '12px', opacity: 0.9 }}>Documents</div></div>
        <div style={styles.stat}><div style={{ fontSize: '32px', fontWeight: 'bold' }}>{foias.length}</div><div style={{ fontSize: '12px', opacity: 0.9 }}>FOIA</div></div>
        <div style={styles.stat}><div style={{ fontSize: '32px', fontWeight: 'bold' }}>{evidence.length}</div><div style={{ fontSize: '12px', opacity: 0.9 }}>Evidence</div></div>
        <div style={styles.statDanger}><div style={{ fontSize: '32px', fontWeight: 'bold' }}>{timelineConflicts.length}</div><div style={{ fontSize: '12px', opacity: 0.9 }}>Conflicts</div></div>
        <div style={styles.statDanger}><div style={{ fontSize: '32px', fontWeight: 'bold' }}>{risks.filter(r => r.level === 'critical').length}</div><div style={{ fontSize: '12px', opacity: 0.9 }}>Critical</div></div>
        <div style={styles.stat}><div style={{ fontSize: '32px', fontWeight: 'bold' }}>{parties.length}</div><div style={{ fontSize: '12px', opacity: 0.9 }}>Parties</div></div>
      </div>
      <h2 style={styles.sectionTitle}>Quick Actions</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '24px' }}>
        <div onClick={() => setView('foia')} style={styles.cardClick}><Search size={24} style={{ color: '#0ea5e9', marginBottom: '8px' }} /><h3 style={{ fontSize: '14px', fontWeight: '600' }}>New FOIA</h3></div>
        <div onClick={() => setView('mail')} style={styles.cardClick}><Mail size={24} style={{ color: '#22c55e', marginBottom: '8px' }} /><h3 style={{ fontSize: '14px', fontWeight: '600' }}>Certified Mail</h3></div>
        <div onClick={() => setView('evidence')} style={styles.cardClick}><AlertTriangle size={24} style={{ color: '#f59e0b', marginBottom: '8px' }} /><h3 style={{ fontSize: '14px', fontWeight: '600' }}>Add Evidence</h3></div>
        <div onClick={() => setView('strategy')} style={styles.cardClick}><Target size={24} style={{ color: '#8b5cf6', marginBottom: '8px' }} /><h3 style={{ fontSize: '14px', fontWeight: '600' }}>Strategy</h3></div>
      </div>
    </div>
  )

  const renderJournal = () => {
    const addEntry = () => {
      const title = window.prompt('Title:')
      if (!title) return
      const category = window.prompt('Category (surveillance/staged/coincidence/pattern/other):') || 'other'
      const content = window.prompt('Description:')
      if (!content) return
      const tags = window.prompt('Tags (comma):')?.split(',').map(t => t.trim()).filter(t => t) || []
      setJournal(prev => [...prev, { id: generateId(), title, category, content, tags, date: new Date().toISOString().split('T')[0] }])
    }
    const catColor = (cat: string) => ({ surveillance: '#f59e0b', staged: '#ef4444', coincidence: '#10b981', pattern: '#8b5cf6', other: '#6b7280' })[cat] || '#6b7280'
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={styles.sectionTitle}>Journal</h2>
          <button onClick={addEntry} style={styles.btn}><Plus size={16} />Add</button>
        </div>
        {journal.length === 0 ? (
          <div style={{ ...styles.card, textAlign: 'center', padding: '60px', color: '#64748b' }}><Book size={64} style={{ opacity: 0.5 }} /><p>No entries</p></div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '16px' }}>
            {[...journal].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(entry => (
              <div key={entry.id} onDoubleClick={() => window.confirm('Delete?') && setJournal(prev => prev.filter(e => e.id !== entry.id))}
                style={{ ...styles.cardClick, borderLeft: `4px solid ${catColor(entry.category)}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <h3 style={{ fontWeight: '600', margin: 0 }}>{entry.title}</h3>
                  <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '9999px', background: catColor(entry.category), color: 'white', textTransform: 'capitalize' }}>{entry.category}</span>
                </div>
                <p style={{ margin: '0 0 12px 0', color: '#475569' }}>{entry.content}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {entry.tags.map((tag, i) => <span key={i} style={{ fontSize: '10px', padding: '2px 6px', borderRadius: '9999px', background: '#f3f4f6' }}>#{tag}</span>)}
                  </div>
                  <span style={{ fontSize: '12px', color: '#94a3b8' }}>{entry.date}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  const renderTimeline = () => {
    const addEvent = () => { const t = window.prompt('Event:'); if (t) addTimelineEvent(t, 'incident', '') }
    const sorted = [...timeline].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={styles.sectionTitle}>Timeline</h2>
          <button onClick={addEvent} style={styles.btn}><Plus size={16} />Add</button>
        </div>
        {timelineConflicts.length > 0 && (
          <div style={{ marginBottom: '20px', padding: '16px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
            <h3 style={{ color: '#dc2626', marginBottom: '12px' }}>Contradiction(s) Detected</h3>
            {timelineConflicts.map((c: any, i: number) => <div key={i} style={{ padding: '12px', background: 'white', borderRadius: '6px', marginBottom: '8px', borderLeft: '3px solid #dc2626' }}><div style={{ fontWeight: '500', color: '#dc2626' }}>{c.description}</div></div>)}
          </div>
        )}
        {sorted.map((e: TimelineEvent) => (
          <div key={e.id} style={{ ...styles.card, borderLeft: '4px solid #0ea5e9', display: 'flex', gap: '16px' }}>
            <div style={{ fontSize: '12px', color: '#64748b', whiteSpace: 'nowrap', minWidth: '100px' }}>{e.date}</div>
            <div><div style={{ fontWeight: '600' }}>{e.title}</div><div style={{ fontSize: '13px', color: '#64748b', textTransform: 'capitalize' }}>{e.event_type}</div></div>
          </div>
        ))}
      </div>
    )
  }

  const renderWatchlist = () => {
    const addPerson = () => {
      const name = window.prompt('Person name:')
      if (!name) return
      const org = window.prompt('Organization:') || ''
      const role = window.prompt('Role:') || ''
      const level = window.prompt('Level (low/medium/high/critical):') || 'medium'
      const reasons = window.prompt('Reasons:')
      if (!reasons) return
      const indicators = window.prompt('Red flags (comma):')?.split(',').map(i => i.trim()).filter(i => i) || []
      setWatchlist(prev => [...prev, { id: generateId(), name, organization: org, role, suspicion_level: level, reasons, indicators, date_added: new Date().toISOString().split('T')[0] }])
    }
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={styles.sectionTitle}>Watch List</h2>
          <button onClick={addPerson} style={styles.btn}><Plus size={16} />Add</button>
        </div>
        {watchlist.map(person => {
          const color = getLevelColor(person.suspicion_level)
          return (
            <div key={person.id} style={{ ...styles.card, borderLeft: `4px solid ${color}`, background: `${color}10` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div><h3 style={{ fontWeight: '600', margin: 0 }}>{person.name}</h3>{(person.organization || person.role) && <div style={{ fontSize: '13px', color: '#64748b' }}>{person.organization}{person.role && ` — ${person.role}`}</div>}</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', padding: '4px 10px', borderRadius: '9999px', background: color, color: 'white', fontWeight: '600', textTransform: 'uppercase' }}>{person.suspicion_level}</span>
                  <button onClick={() => setWatchlist(prev => prev.filter(p => p.id !== person.id))} style={styles.btnDanger}><Trash2 size={14} /></button>
                </div>
              </div>
              <p style={{ margin: '0 0 12px 0', color: '#475569' }}>{person.reasons}</p>
              {person.indicators.length > 0 && <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>{person.indicators.map((ind, i) => <span key={i} style={{ fontSize: '11px', padding: '4px 8px', borderRadius: '9999px', background: 'rgba(220, 38, 38, 0.1)', color: '#dc2626' }}>{ind}</span>)}</div>}
            </div>
          )
        })}
      </div>
    )
  }

  const renderForensics = () => {
    const addAnalysis = () => {
      const doc = window.prompt('Document:')
      if (!doc) return
      const findings = window.prompt('Findings:') || ''
      const tampered = window.confirm('Tampered?')
      const meta = window.prompt('Metadata:') || ''
      setForensics(prev => [...prev, { id: generateId(), doc_title: doc, findings, tampered, metadata: meta, date_analyzed: new Date().toISOString().split('T')[0] }])
    }
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={styles.sectionTitle}>Document Forensics</h2>
          <button onClick={addAnalysis} style={styles.btn}><FileSearch size={16} />Analyze</button>
        </div>
        {forensics.map(f => (
          <div key={f.id} style={{ ...styles.card, borderLeft: `4px solid ${f.tampered ? '#ef4444' : '#22c55e'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <h3 style={{ fontWeight: '600', margin: 0 }}>{f.doc_title}</h3>
              <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '9999px', background: f.tampered ? '#ef4444' : '#22c55e', color: 'white' }}>{f.tampered ? 'TAMPERED' : 'CLEAN'}</span>
            </div>
            <p style={{ margin: 0, color: '#475569' }}>{f.findings}</p>
          </div>
        ))}
      </div>
    )
  }

  const renderRisks = () => {
    const addRisk = () => {
      const title = window.prompt('Risk:')
      if (!title) return
      const level = window.prompt('Level (low/medium/high/critical):') || 'medium'
      const desc = window.prompt('Description:') || ''
      const mitig = window.prompt('Mitigation:') || ''
      setRisks(prev => [...prev, { id: generateId(), title, level, description: desc, mitigation: mitig, date_added: new Date().toISOString().split('T')[0] }])
    }
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={styles.sectionTitle}>Risk Assessment</h2>
          <button onClick={addRisk} style={styles.btn}><Plus size={16} />Add</button>
        </div>
        {risks.map(r => {
          const color = getLevelColor(r.level)
          return (
            <div key={r.id} style={{ ...styles.card, borderLeft: `4px solid ${color}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <h3 style={{ fontWeight: '600', margin: 0 }}>{r.title}</h3>
                <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '9999px', background: color, color: 'white', textTransform: 'uppercase' }}>{r.level}</span>
              </div>
              <p style={{ margin: '0 0 8px 0', color: '#475569' }}>{r.description}</p>
              <div style={{ fontSize: '12px', color: '#22c55e' }}>→ {r.mitigation}</div>
            </div>
          )
        })}
      </div>
    )
  }

  const renderParties = () => {
    const addParty = () => {
      const name = window.prompt('Name:')
      if (!name) return
      const org = window.prompt('Organization:') || ''
      const role = window.prompt('Role:') || ''
      const behavior = window.prompt('Behavior:') || ''
      setParties(prev => [...prev, { id: generateId(), name, organization: org, role, behavior, threat_level: '', date_added: new Date().toISOString().split('T')[0] }])
    }
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={styles.sectionTitle}>Opposing Parties</h2>
          <button onClick={addParty} style={styles.btn}><Plus size={16} />Add</button>
        </div>
        {parties.map(p => (
          <div key={p.id} style={{ ...styles.card, borderLeft: '4px solid #6366f1' }}>
            <h3 style={{ fontWeight: '600', margin: 0 }}>{p.name}</h3>
            {(p.organization || p.role) && <div style={{ fontSize: '13px', color: '#64748b' }}>{p.organization}{p.role && ` — ${p.role}`}</div>}
            <div style={{ marginTop: '12px', padding: '12px', background: '#f8fafc', borderRadius: '6px' }}>
              <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase' }}>Behavior</div>
              <p style={{ margin: 0, color: '#475569', fontSize: '14px' }}>{p.behavior}</p>
            </div>
          </div>
        ))}
      </div>
    )
  }

  const renderStrategy = () => {
    const actions = [
      { priority: 'high', action: 'Submit FBI FOIA', reason: 'Obtain federal records' },
      { priority: 'high', action: 'File NH AG complaint', reason: 'Criminal investigation' },
      { priority: 'medium', action: 'File declaratory judgment', reason: 'Void trespass orders' },
    ]
    return (
      <div>
        <h2 style={styles.sectionTitle}>Strategic Action Plan</h2>
        {actions.map((r, i) => {
          const color = getLevelColor(r.priority)
          return (
            <div key={i} style={{ ...styles.card, borderLeft: `4px solid ${color}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h3 style={{ fontWeight: '600', margin: 0 }}>{r.action}</h3>
                <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '9999px', background: color, color: 'white', textTransform: 'uppercase' }}>{r.priority}</span>
              </div>
              <p style={{ margin: '8px 0 0 0', color: '#64748b', fontSize: '14px' }}>{r.reason}</p>
            </div>
          )
        })}
      </div>
    )
  }

  const renderDocuments = () => {
    const addDoc = () => {
      const title = window.prompt('Title:')
      if (!title) return
      const type = window.prompt('Type (pleading/motion/letter/other):') || 'other'
      setDocuments(prev => [...prev, { id: generateId(), title, type, created_at: new Date().toISOString(), case_id: activeId || '' }])
    }
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={styles.sectionTitle}>Documents</h2>
          <button onClick={addDoc} style={styles.btn}><Plus size={16} />Add</button>
        </div>
        {documents.map(d => <div key={d.id} style={styles.card}><div style={{ fontWeight: '500' }}>{d.title}</div><div style={{ fontSize: '13px', color: '#64748b' }}>{d.type} • {d.created_at.split('T')[0]}</div></div>)}
      </div>
    )
  }

  const renderFOIA = () => {
    const addFOIA = () => {
      const agency = window.prompt('Agency (FBI/NH AG/etc):')
      if (!agency) return
      const subject = window.prompt('Subject:') || ''
      setFoias(prev => [...prev, { id: generateId(), agency, subject, status: 'draft', date_sent: new Date().toISOString().split('T')[0], case_id: activeId || '' }])
    }
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={styles.sectionTitle}>FOIA Requests</h2>
          <button onClick={addFOIA} style={styles.btn}><Plus size={16} />Add</button>
        </div>
        {foias.map(f => (
          <div key={f.id} style={{ ...styles.card, borderLeft: `4px solid ${getLevelColor(f.status)}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h3 style={{ fontWeight: '600', margin: 0 }}>{f.agency}</h3>
              <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '9999px', background: getLevelColor(f.status), color: 'white', textTransform: 'uppercase' }}>{f.status}</span>
            </div>
            <div style={{ fontSize: '13px', color: '#64748b' }}>{f.subject} • {f.date_sent}</div>
          </div>
        ))}
      </div>
    )
  }

  const renderMail = () => {
    const addMail = () => {
      const recipient = window.prompt('Recipient:')
      if (!recipient) return
      const tracking = window.prompt('Tracking #:') || ''
      setMailItems(prev => [...prev, { id: generateId(), recipient_name: recipient, tracking_number: tracking, status: 'preparing', case_id: activeId || '' }])
    }
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={styles.sectionTitle}>Certified Mail</h2>
          <button onClick={addMail} style={styles.btn}><Plus size={16} />Add</button>
        </div>
        {mailItems.map(m => (
          <div key={m.id} style={styles.card}>
            <div style={{ fontWeight: '500' }}>{m.recipient_name}</div>
            <div style={{ fontSize: '13px', color: '#64748b' }}>{m.tracking_number} • {m.status}</div>
          </div>
        ))}
      </div>
    )
  }

  const renderEvidence = () => {
    const addEvidence = () => {
      const title = window.prompt('Title:')
      if (!title) return
      const type = window.prompt('Type (document/recording/photo/testimony):') || 'document'
      const significance = window.prompt('Significance (critical/high/medium/low):') || 'medium'
      const desc = window.prompt('Description:') || ''
      setEvidence(prev => [...prev, { id: generateId(), title, type, significance, description: desc, case_id: activeId || '' }])
    }
    const getSigColor = (sig: string) => ({ critical: '#dc2626', high: '#ef4444', medium: '#f59e0b', low: '#22c55e' })[sig] || '#6b7280'
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={styles.sectionTitle}>Evidence</h2>
          <button onClick={addEvidence} style={styles.btn}><Plus size={16} />Add</button>
        </div>
        {evidence.map(e => (
          <div key={e.id} style={{ ...styles.card, borderLeft: `4px solid ${getSigColor(e.significance)}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <h3 style={{ fontWeight: '600', margin: 0 }}>{e.title}</h3>
              <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '9999px', background: getSigColor(e.significance), color: 'white', textTransform: 'uppercase' }}>{e.significance}</span>
            </div>
            <p style={{ margin: 0, color: '#475569' }}>{e.description}</p>
          </div>
        ))}
      </div>
    )
  }

  const renderTemplates = () => (
    <div>
      <h2 style={styles.sectionTitle}>Document Templates</h2>
      <div style={styles.card}><h3 style={{ fontWeight: '600' }}>FOIA Request Template</h3><p style={{ color: '#64748b' }}>Standard template for Freedom of Information Act requests</p></div>
      <div style={styles.card}><h3 style={{ fontWeight: '600' }}>Certified Mail Letter</h3><p style={{ color: '#64748b' }}>Template for formal legal correspondence</p></div>
      <div style={styles.card}><h3 style={{ fontWeight: '600' }}>Complaint Letter</h3><p style={{ color: '#64748b' }}>Formal complaint template</p></div>
    </div>
  )

  const renderCourtForms = () => (
    <div>
      <h2 style={styles.sectionTitle}>Court Forms</h2>
      <div style={styles.card}><h3 style={{ fontWeight: '600' }}>Motion to Vacate</h3><p style={{ color: '#64748b' }}>Motion to vacate void orders</p></div>
      <div style={styles.card}><h3 style={{ fontWeight: '600' }}>Declaratory Judgment</h3><p style={{ color: '#64748b' }}>Request for declaratory relief</p></div>
      <div style={styles.card}><h3 style={{ fontWeight: '600' }}> FOIA Appeal</h3><p style={{ color: '#64748b' }}>Appeal denied FOIA requests</p></div>
    </div>
  )

  const renderContent = () => {
    switch (view) {
      case 'dashboard': return renderDashboard()
      case 'journal': return renderJournal()
      case 'timeline': return renderTimeline()
      case 'watchlist': return renderWatchlist()
      case 'forensics': return renderForensics()
      case 'risks': return renderRisks()
      case 'parties': return renderParties()
      case 'strategy': return renderStrategy()
      case 'documents': return renderDocuments()
      case 'foia': return renderFOIA()
      case 'mail': return renderMail()
      case 'evidence': return renderEvidence()
      case 'templates': return renderTemplates()
      case 'courtforms': return renderCourtForms()
      default: return renderDashboard()
    }
  }

  const handleCaseSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setActiveId(e.target.value || null)
  }

  const handleAddCase = () => {
    const name = window.prompt('Case name:')
    if (name) addCase(name)
  }

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <h1 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}><Scale size={20} />CaseKeeper Pro</h1>
          <p style={{ fontSize: '12px', color: '#94a3b8' }}>Legal Case Management</p>
        </div>
        <div style={{ padding: '16px' }}>
          <select value={activeId || ''} onChange={handleCaseSelect} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: 'none', marginBottom: '12px', fontSize: '14px' }}>
            <option value="">-- Select Case --</option>
            {cases.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <button onClick={handleAddCase} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px dashed rgba(255,255,255,0.3)', background: 'transparent', color: '#94a3b8', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}><Plus size={14} />New Case</button>
        </div>
        <div style={{ flex: 1, overflow: 'auto' }}>{navItems.map(renderNavItem)}</div>
      </div>
      <div style={styles.main}>
        <div style={{ padding: '16px 24px', background: 'white', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: '14px', color: '#64748b' }}>{activeCase?.name || 'No Case'} / {view.charAt(0).toUpperCase() + view.slice(1)}</div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <span style={{ fontSize: '12px', padding: '4px 8px', borderRadius: '4px', background: timelineConflicts.length > 0 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(34, 197, 94, 0.1)', color: timelineConflicts.length > 0 ? '#dc2626' : '#22c55e' }}>
              {timelineConflicts.length} conflict{timelineConflicts.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
        <div style={styles.content}>{renderContent()}</div>
      </div>
    </div>
  )
}
