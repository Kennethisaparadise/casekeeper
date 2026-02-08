import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Sidebar } from './components/layout/Sidebar'
import { Dashboard } from './pages/Dashboard'
import { Journal } from './pages/Journal'
import { Timeline } from './pages/Timeline'
import { Watchlist } from './pages/Watchlist'
import { Forensics } from './pages/Forensics'
import { Risks } from './pages/Risks'
import { Parties } from './pages/Parties'
import { Strategy } from './pages/Strategy'
import { Documents } from './pages/Documents'
import { useCaseStore } from './store/caseStore'
import { createCssVariables, getThemeColors } from './lib/theme'

// Import other pages as needed
const FOIA = React.lazy(() => import('./pages/FOIA'))
const Mail = React.lazy(() => import('./pages/Mail'))
const Evidence = React.lazy(() => import('./pages/Evidence'))
const Templates = React.lazy(() => import('./pages/Templates'))
const CourtForms = React.lazy(() => import('./pages/CourtForms'))

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme, addCase } = useCaseStore()
  const colors = getThemeColors(theme)
  
  React.useEffect(() => {
    document.documentElement.style.cssText = createCssVariables(colors)
  }, [theme, colors])

  const handleAddCase = () => {
    const name = prompt('Case name:')
    if (name) {
      addCase({ name, description: '', status: 'active' })
    }
  }

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: colors.background }}>
      <Sidebar onAddCase={handleAddCase} />
      <div className="flex-1 overflow-hidden flex flex-col">
        {children}
      </div>
    </div>
  )
}

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout><Dashboard /></AppLayout>} />
        <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
        <Route path="/journal" element={<AppLayout><Journal /></AppLayout>} />
        <Route path="/timeline" element={<AppLayout><Timeline /></AppLayout>} />
        <Route path="/watchlist" element={<AppLayout><Watchlist /></AppLayout>} />
        <Route path="/forensics" element={<AppLayout><Forensics /></AppLayout>} />
        <Route path="/risks" element={<AppLayout><Risks /></AppLayout>} />
        <Route path="/parties" element={<AppLayout><Parties /></AppLayout>} />
        <Route path="/strategy" element={<AppLayout><Strategy /></AppLayout>} />
        <Route path="/documents" element={<AppLayout><Documents /></AppLayout>} />
        
        {/* Lazy-loaded routes */}
        <Route 
          path="/foia" 
          element={
            <React.Suspense fallback={<div>Loading...</div>}>
              <AppLayout><FOIA /></AppLayout>
            </React.Suspense>
          } 
        />
        <Route 
          path="/mail" 
          element={
            <React.Suspense fallback={<div>Loading...</div>}>
              <AppLayout><Mail /></AppLayout>
            </React.Suspense>
          } 
        />
        <Route 
          path="/evidence" 
          element={
            <React.Suspense fallback={<div>Loading...</div>}>
              <AppLayout><Evidence /></AppLayout>
            </React.Suspense>
          } 
        />
        <Route 
          path="/templates" 
          element={
            <React.Suspense fallback={<div>Loading...</div>}>
              <AppLayout><Templates /></AppLayout>
            </React.Suspense>
          } 
        />
        <Route 
          path="/courtforms" 
          element={
            <React.Suspense fallback={<div>Loading...</div>}>
              <AppLayout><CourtForms /></AppLayout>
            </React.Suspense>
          } 
        />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
