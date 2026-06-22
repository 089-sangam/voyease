import { useState } from 'react'
import { Link } from 'react-router-dom'
import './AIChatbotButton.css'

export default function AIChatbotButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        className="ai-chatbot-btn"
        onClick={() => setOpen(!open)}
        aria-label="Ask your AI Tour Guide"
      >
        <span className="ai-icon">🤖</span>
        <span className="ai-label">Ask your AI Tour Guide</span>
      </button>

      {open && (
        <div className="ai-chat-panel">
          <div className="ai-chat-header">
            <strong>AI Tour Guide</strong>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close">×</button>
          </div>
          <div className="ai-chat-body">
            <p>Hi! I&apos;m your AI Tour Guide — coming soon to help you plan trips, find local shops, and discover hidden gems.</p>
            <Link to="/ask-ai-tour-guide" className="btn btn-primary" onClick={() => setOpen(false)}>
              Learn More
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
