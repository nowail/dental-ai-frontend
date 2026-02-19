import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import PatientForm from '../components/PatientForm'
import './Dashboard.css'

const Dashboard = () => {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [editingPatient, setEditingPatient] = useState(null)
  
  const navigate = useNavigate()

  const fetchPatients = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await api.getPatients(page, 10, search)
      setPatients(response.data.patients)
      setPagination(response.data.pagination)
    } catch (err) {
      setError(err.message || 'Failed to load patients')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPatients()
  }, [page, search])

  const handleSearch = (e) => {
    setSearch(e.target.value)
    setPage(1)
  }

  const handleAddPatient = () => {
    setEditingPatient(null)
    setShowModal(true)
  }

  const handleEditPatient = (patient) => {
    setEditingPatient(patient)
    setShowModal(true)
  }

  const handleDeletePatient = async (id) => {
    if (!confirm('Are you sure you want to delete this patient?')) {
      return
    }

    try {
      await api.deletePatient(id)
      fetchPatients()
    } catch (err) {
      alert(err.message || 'Failed to delete patient')
    }
  }

  const handleFormSuccess = () => {
    setShowModal(false)
    setEditingPatient(null)
    fetchPatients()
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h2 className="dashboard-title">Patients</h2>
          <p className="dashboard-subtitle">
            {pagination ? `${pagination.total} total patients` : 'Loading...'}
          </p>
        </div>
        <button onClick={handleAddPatient} className="btn btn-primary">
          + Add Patient
        </button>
      </div>

      <div className="dashboard-filters">
        <input
          type="text"
          className="input search-input"
          placeholder="Search patients by name, email, or phone..."
          value={search}
          onChange={handleSearch}
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
        </div>
      ) : patients.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No patients found</h3>
          <p>
            {search
              ? 'Try adjusting your search criteria'
              : 'Get started by adding your first patient'}
          </p>
          {!search && (
            <button onClick={handleAddPatient} className="btn btn-primary">
              Add First Patient
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="patients-grid">
            {patients.map((patient) => (
              <div key={patient.id} className="patient-card">
                <div className="patient-card-header">
                  <h3 className="patient-name">{patient.name}</h3>
                  <span className="patient-id">ID: {patient.id}</span>
                </div>
                
                <div className="patient-info">
                  {patient.email && (
                    <div className="info-row">
                      <span className="info-label">📧 Email:</span>
                      <span className="info-value">{patient.email}</span>
                    </div>
                  )}
                  {patient.phone && (
                    <div className="info-row">
                      <span className="info-label">📱 Phone:</span>
                      <span className="info-value">{patient.phone}</span>
                    </div>
                  )}
                  {patient.date_of_birth && (
                    <div className="info-row">
                      <span className="info-label">🎂 DOB:</span>
                      <span className="info-value">{formatDate(patient.date_of_birth)}</span>
                    </div>
                  )}
                  {patient.medical_notes && (
                    <div className="info-row">
                      <span className="info-label">📝 Notes:</span>
                      <span className="info-value truncate">{patient.medical_notes}</span>
                    </div>
                  )}
                </div>

                <div className="patient-card-footer">
                  <button
                    onClick={() => navigate(`/chat/${patient.id}`)}
                    className="btn btn-primary btn-sm"
                  >
                    💬 Chat
                  </button>
                  <button
                    onClick={() => handleEditPatient(patient)}
                    className="btn btn-secondary btn-sm"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDeletePatient(patient.id)}
                    className="btn btn-danger btn-sm"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {pagination && pagination.totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setPage(page - 1)}
                disabled={!pagination.hasPrev}
                className="btn btn-secondary btn-sm"
              >
                ← Previous
              </button>
              <span className="pagination-info">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                onClick={() => setPage(page + 1)}
                disabled={!pagination.hasNext}
                className="btn btn-secondary btn-sm"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}

      {showModal && (
        <PatientForm
          patient={editingPatient}
          onSuccess={handleFormSuccess}
          onClose={() => {
            setShowModal(false)
            setEditingPatient(null)
          }}
        />
      )}
    </div>
  )
}

export default Dashboard

