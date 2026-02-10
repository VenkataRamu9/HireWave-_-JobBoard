import {useEffect, useState} from 'react'
import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const SavedJobs = () => {
  const [savedJobs, setSavedJobs] = useState([])

  useEffect(() => {
    const storedJobs = localStorage.getItem('saved_jobs')
    if (storedJobs !== null) {
      setSavedJobs(JSON.parse(storedJobs))
    }
  }, [])

  return (
    <>
      <Header />
      <div className="saved-jobs-container">
        <h1 className="saved-jobs-title">Saved Jobs</h1>

        {savedJobs.length === 0 ? (
          <div className="saved-jobs-empty">
            <p>You have not saved any jobs yet.</p>
          </div>
        ) : (
          <ul className="saved-jobs-list">
            {savedJobs.map(job => (
              <li key={job.id} className="saved-job-card">
                <Link to={`/jobs/${job.id}`}>
                  <h3>{job.title}</h3>
                </Link>
                <p>{job.company_name}</p>
                <p>{job.candidate_required_location}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

export default SavedJobs
