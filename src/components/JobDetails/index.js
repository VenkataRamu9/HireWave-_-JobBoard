import {useParams, Link} from 'react-router-dom'
import {useEffect, useState} from 'react'
import Header from '../Header'
import './index.css'

const JobDetails = () => {
  const {id} = useParams()
  const [jobDetails, setJobDetails] = useState(null)
  const [apiStatus, setApiStatus] = useState('INITIAL')

  useEffect(() => {
    const getJobDetails = async () => {
      setApiStatus('LOADING')

      const url = 'https://remotive.com/api/remote-jobs'
      const response = await fetch(url)

      if (response.ok) {
        const data = await response.json()
        const selectedJob = data.jobs.find(job => job.id.toString() === id)
        setJobDetails(selectedJob)
        setApiStatus('SUCCESS')
      } else {
        setApiStatus('FAILURE')
      }
    }

    getJobDetails()
  }, [id])

  const renderContent = () => {
    if (apiStatus === 'LOADING') {
      return (
        <p style={{textAlign: 'center', marginTop: '40px'}}>
          Loading job details...
        </p>
      )
    }

    if (apiStatus === 'FAILURE') {
      return (
        <p style={{textAlign: 'center', marginTop: '40px'}}>
          Unable to fetch job details.
        </p>
      )
    }

    if (jobDetails === null) {
      return null
    }

    const onClickSaveJob = () => {
      const storedJobs = localStorage.getItem('saved_jobs')
      const parsedJobs = storedJobs ? JSON.parse(storedJobs) : []

      const isSaved = parsedJobs.some(job => job.id === jobDetails.id)
      const updatedJobs = isSaved
        ? parsedJobs.filter(job => job.id !== jobDetails.id)
        : [...parsedJobs, jobDetails]

      localStorage.setItem('saved_jobs', JSON.stringify(updatedJobs))
      alert(isSaved ? 'Removed from saved jobs' : 'Saved successfully')
    }

    return (
      <div className="job-details-container">
        <div className="job-details-card">
          <h2 className="job-title">{jobDetails.title}</h2>

          <p className="job-meta">
            <b>Company:</b> {jobDetails.company_name} &nbsp;|&nbsp;
            <b>Location:</b> {jobDetails.candidate_required_location}
          </p>

          <div className="job-actions">
            <button type="button" className="save-btn" onClick={onClickSaveJob}>
              Save / Unsave Job
            </button>

            <Link to={`/jobs/${jobDetails.id}/apply`}>
              <button type="button" className="apply-btn">
                Apply Job
              </button>
            </Link>
          </div>

          <div
            className="job-description"
            dangerouslySetInnerHTML={{__html: jobDetails.description}}
          />
        </div>
      </div>
    )
  }

  return (
    <>
      <Header />
      {renderContent()}
    </>
  )
}

export default JobDetails
