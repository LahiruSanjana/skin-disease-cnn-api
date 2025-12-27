import { useState } from 'react'
import './App.css'
import ImageUpload from './components/ImageUpload'
import ResultDisplay from './components/ResultDisplay'
import Recommendation from './components/Recommendation'

function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [uploadVersion, setUploadVersion] = useState(0)

  const handleAnalyze = async (file) => {
    setLoading(true)
    setError(null)
    setResult(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      // Assuming backend runs on 8000
      const response = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Prediction failed')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      console.error(err)
      setError('Failed to analyze image. Ensure backend is running.')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setResult(null)
    setError(null)
    setLoading(false)
    setUploadVersion((prev) => prev + 1)
  }

  return (
    <div className="app-shell">
      <div className="gradient-bg" aria-hidden />

      <header className="app-header">
        <div>
          <p className="eyebrow">DermAI • Early Insight</p>
          <h1>AI Skin Disease Detection</h1>
          <p className="subtitle">Upload a clear photo to get a fast, AI-assisted risk read</p>
        </div>
        {/* <button className="ghost-button" onClick={handleReset} disabled={loading}>
          Refresh
        </button> */}
      </header>

      <main className="main-grid">
        <section className="panel">
          <ImageUpload key={uploadVersion} onAnalyze={handleAnalyze} onReset={handleReset} isLoading={loading} />
          {error && <div className="banner error">{error}</div>}
        </section>

        <section className="panel results-panel">
          {result ? (
            <>
              <ResultDisplay result={result} />
              <Recommendation risk={result.risk} condition={result.condition} />
              <button className="ghost-button" onClick={handleReset} disabled={loading}>
                New Analysis
              </button>
            </>
          ) : (
            <div className="empty-state">
              <p className="empty-title">No analysis yet</p>
              <p className="empty-copy">Upload an image to see condition, confidence, and risk guidance.</p>
            </div>
          )}
        </section>
      </main>

      <footer className="app-footer">
        <p>Disclaimer: Educational preview only. Always consult a healthcare professional for medical advice.</p>
      </footer>
    </div>
  )
}

export default App
