import {useState} from 'react'
import Header from '../Header'
import './index.css'

const ApplyJob = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const onSubmitForm = e => {
    e.preventDefault()

    alert('Application submitted successfully!')

    // ✅ Clear form after successful submit
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <>
  <Header />
  <div className="apply-job-container">
    <div className="apply-job-form-card">
      <h1 className="apply-job-title">Apply for Job</h1>

      <form className="apply-job-form" onSubmit={onSubmitForm}>
        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <label htmlFor="message">Why should we hire you?</label>
        <textarea
          id="message"
          rows="4"
          value={message}
          onChange={e => setMessage(e.target.value)}
          required
        />

        <button type="submit" className="apply-job-submit-btn">
          Apply
        </button>
      </form>
    </div>
  </div>
</>
  )
}

export default ApplyJob