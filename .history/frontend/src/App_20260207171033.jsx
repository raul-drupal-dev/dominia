import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppShell from './layouts/AppShell'
import Home from './pages/Home'
import Subject from './pages/Subject'
import ExamBuilder from './pages/ExamBuilder'
import Exams from './pages/Exams'
import Settings from './pages/Settings'

function App() {
  const preferredLanguage = useMemo(() => {
    const lang = navigator.language?.toLowerCase() || 'en'
    return lang.startsWith('es') ? 'es' : 'en'
  }, [])

  const [language, setLanguage] = useState(preferredLanguage)
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const storedTheme = localStorage.getItem('dominia-theme')
    if (storedTheme) {
      setTheme(storedTheme)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('dominia-theme', theme)
  }, [theme])

  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                language={language}
                onLanguageChange={setLanguage}
                theme={theme}
                onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              />
            }
          />
          <Route
            path="/subject/:id"
            element={
              <Subject
                language={language}
                onLanguageChange={setLanguage}
                theme={theme}
                onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              />
            }
          />
          <Route
            path="/subject/:id/exam/new"
            element={
              <ExamBuilder
                language={language}
                onLanguageChange={setLanguage}
                theme={theme}
                onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              />
            }
          />
          <Route
            path="/subject/:id/exams"
            element={
              <Exams
                language={language}
                onLanguageChange={setLanguage}
                theme={theme}
                onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              />
            }
          />
          <Route
            path="/settings"
            element={
              <Settings
                language={language}
                onLanguageChange={setLanguage}
                theme={theme}
                onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              />
            }
          />
        </Routes>
      </AppShell>
    </BrowserRouter>
  )
}

export default App
