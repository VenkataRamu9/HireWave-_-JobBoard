import {useParams, Link} from 'react-router-dom'
import {useEffect, useState} from 'react'
import Header from '../Header'
import './index.css'

const JobDetails = () => {
  const {id} = useParams()
  const [jobDetails, setJobDetails] = useState(null)
  const [apiStatus, setApiStatus] = useState('INITIAL')

  const API_STATUS = {
    initial: 'INITIAL',
    success: 'SUCCESS',
    failure: 'FAILURE',
    loading: 'LOADING',
  }

  useEffect(() => {
  const getJobDetails = async () => {
    setApiStatus(API_STATUS.loading)

    const url = 'https://remotive.com/api/remote-jobs'
    const response = await fetch(url)

    if (response.ok) {
      const data = await response.json()
      const selectedJob = data.jobs.find(job => job.id.toString() === id)
      setJobDetails(selectedJob)
      setApiStatus(API_STATUS.success)
    } else {
      setApiStatus(API_STATUS.failure)
    }
  }

  getJobDetails()
}, [id])

  const getJobDetails = async () => {
    setApiStatus(API_STATUS.loading)

    const url = 'https://remotive.com/api/remote-jobs'
    const response = await fetch(url)

    if (response.ok) {
      const data = await response.json()
      const selectedJob = data.jobs.find(job => job.id.toString() === id)
      setJobDetails(selectedJob)
      setApiStatus(API_STATUS.success)
    } else {
      setApiStatus(API_STATUS.failure)
    }
  }

  const renderLoadingView = () => (
    <p style={{textAlign: 'center', marginTop: '40px'}}>
      Loading job details...
    </p>
  )

  const renderFailureView = () => (
    <p style={{textAlign: 'center', marginTop: '40px'}}>
      Unable to fetch job details.
    </p>
  )

  const renderSuccessView = () => {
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
            <button className="save-btn" onClick={onClickSaveJob}>
              Save / Unsave Job
            </button>

            <Link to={`/jobs/${jobDetails.id}/apply`}>
              <button className="apply-btn">Apply Job</button>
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

  const renderJobDetails = () => {
    switch (apiStatus) {
      case API_STATUS.loading:
        return renderLoadingView()
      case API_STATUS.success:
        return renderSuccessView()
      case API_STATUS.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      {renderJobDetails()}
    </>
  )
}

export default JobDetails
