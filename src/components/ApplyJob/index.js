import {useParams} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const ApplyJob = () => {
  const {id} = useParams()

  const onSubmitApplication = event => {
    event.preventDefault()
    alert('Application submitted successfully!')
  }

  return (
    <>
      <Header />
      <div className="apply-container">
        <div className="apply-card">
          <h1 className="apply-title">Apply for Job</h1>
          <p className="apply-job-id">Job ID: {id}</p>

          <form onSubmit={onSubmitApplication}>
            <div className="apply-field">
              <label htmlFor="name">Full Name</label>
              <input id="name" type="text" required />
            </div>

            <div className="apply-field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" required />
            </div>

            <div className="apply-field">
              <label htmlFor="resume">Why should we hire you?</label>
              <textarea id="resume" rows="5" required />
            </div>

            <button type="submit" className="apply-btn">
              Submit Application
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default ApplyJob
