import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import './PatientChat.css'

const PatientChat = () => {
  const { patientId } = useParams()
  const navigate = useNavigate()
  
  const [patient, setPatient] = useState(null)
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    fetchChatHistory()
  }, [patientId])

  const fetchChatHistory = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await api.getChatHistory(patientId)
      setPatient(response.data.patient)
      setMessages(response.data.messages)
    } catch (err) {
      setError(err.message || 'Failed to load chat history')
    } finally {
      setLoading(false)
    }
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    
    if (!inputMessage.trim() || sending) {
      return
    }

    const userMessage = inputMessage.trim()
    setInputMessage('')
    setSending(true)

    // Optimistically add user message
    const tempUserMsg = {
      id: Date.now(),
      message: userMessage,
      role: 'user',
      created_at: new Date().toISOString()
    }
    setMessages(prev => [...prev, tempUserMsg])

    try {
      const response = await api.sendMessage(parseInt(patientId), userMessage)
      
      // Remove temp message and add real messages
      setMessages(prev => [
        ...prev.filter(m => m.id !== tempUserMsg.id),
        response.data.userMessage,
        response.data.aiMessage
      ])
    } catch (err) {
      setError(err.message || 'Failed to send message')
      // Remove temp message on error
      setMessages(prev => prev.filter(m => m.id !== tempUserMsg.id))
    } finally {
      setSending(false)
    }
  }

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    )
  }

  if (error && !patient) {
    return (
      <div className="error-container">
        <div className="error-message">{error}</div>
        <button onClick={() => navigate('/dashboard')} className="btn btn-primary">
          Back to Dashboard
        </button>
      </div>
    )
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <button onClick={() => navigate('/dashboard')} className="back-button">
          ← Back
        </button>
        <div className="chat-patient-info">
          <h2>{patient?.name}</h2>
          <span className="patient-id-badge">Patient ID: {patient?.id}</span>
        </div>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <div className="empty-icon">💬</div>
            <h3>Start a conversation</h3>
            <p>Ask the AI assistant anything about dental care for {patient?.name}</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`message ${msg.role === 'user' ? 'message-user' : 'message-assistant'}`}
            >
              <div className="message-avatar">
                {msg.role === 'user' ? '👤' : '🤖'}
              </div>
              <div className="message-content">
                <div className="message-text">{msg.message}</div>
                <div className="message-time">{formatTime(msg.created_at)}</div>
              </div>
            </div>
          ))
        )}
        {sending && (
          <div className="message message-assistant">
            <div className="message-avatar">🤖</div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {error && <div className="chat-error">{error}</div>}

      <form onSubmit={handleSendMessage} className="chat-input-form">
        <input
          type="text"
          className="chat-input"
          placeholder="Type your message..."
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          disabled={sending}
        />
        <button
          type="submit"
          className="chat-send-button"
          disabled={!inputMessage.trim() || sending}
        >
          {sending ? '⏳' : '➤'}
        </button>
      </form>
    </div>
  )
}

export default PatientChat

