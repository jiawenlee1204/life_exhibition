import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import CreatePage from './pages/CreatePage'
import ExhibitionPage from './pages/ExhibitionPage'
import HistoryPage from './pages/HistoryPage'
import Editor from './components/Editor'
import SettingsModal from './components/SettingsModal'

function App() {
  const [showSettings, setShowSettings] = useState(false)
  const [hasApiKey, setHasApiKey] = useState(false)

  useEffect(() => {
    const apiKey = localStorage.getItem('deepseek_api_key')
    setHasApiKey(!!apiKey)
  }, [])

  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<CreatePage onShowSettings={() => setShowSettings(true)} />} />
          <Route path="/create" element={<Editor />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/exhibition/:id" element={<ExhibitionPage />} />
        </Routes>

        {showSettings && (
          <SettingsModal
            onClose={() => setShowSettings(false)}
            onSave={() => {
              const apiKey = localStorage.getItem('deepseek_api_key')
              setHasApiKey(!!apiKey)
              setShowSettings(false)
            }}
          />
        )}

        {!hasApiKey && null}
      </div>
    </Router>
  )
}

export default App
