import {useEffect, useState} from 'react'
import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const Jobs = () => {
  const [jobs, setJobs] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [locationInput, setLocationInput] = useState('')
  const [apiStatus, setApiStatus] = useState('INITIAL')

  const API_STATUS = {
    initial: 'INITIAL',
    success: 'SUCCESS',
    failure: 'FAILURE',
    loading: 'LOADING',
  }

  useEffect(() => {
  const getJobs = async () => {
    setApiStatus(API_STATUS.loading)
    const url = 'https://remotive.com/api/remote-jobs'
    const response = await fetch(url)

    if (response.ok) {
      const data = await response.json()
      setJobs(data.jobs)
      setApiStatus(API_STATUS.success)
    } else {
      setApiStatus(API_STATUS.failure)
    }
  }

  getJobs()
}, [])


  const getJobs = async () => {
    setApiStatus(API_STATUS.loading)
    const url = 'https://remotive.com/api/remote-jobs'
    const response = await fetch(url)

    if (response.ok) {
      const data = await response.json()
      setJobs(data.jobs)
      setApiStatus(API_STATUS.success)
    } else {
      setApiStatus(API_STATUS.failure)
    }
  }

  const filteredJobs = jobs.filter(eachJob => {
    const titleMatch = eachJob.title
      .toLowerCase()
      .includes(searchInput.toLowerCase())
    const locationMatch = eachJob.candidate_required_location
      .toLowerCase()
      .includes(locationInput.toLowerCase())

    return titleMatch && locationMatch
  })

  const renderLoadingView = () => (
    <p style={{textAlign: 'center', marginTop: '40px'}}>Loading jobs...</p>
  )

  const renderFailureView = () => (
    <p style={{textAlign: 'center', marginTop: '40px'}}>
      Failed to load jobs.
    </p>
  )

  const renderJobsList = () => (
    <ul className="jobs-list">
      {filteredJobs.map(job => (
        <li key={job.id} className="job-card">
          <Link to={`/jobs/${job.id}`}>
            <h3>{job.title}</h3>
          </Link>
          <p>{job.company_name}</p>
          <p>{job.candidate_required_location}</p>
        </li>
      ))}
    </ul>
  )

  const renderJobs = () => {
    switch (apiStatus) {
      case API_STATUS.loading:
        return renderLoadingView()
      case API_STATUS.success:
        return renderJobsList()
      case API_STATUS.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      <div className="jobs-container">
        <h1>Jobs</h1>

        <div className="jobs-filters">
          <input
            type="search"
            placeholder="Search by job title"
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
          />
          <input
            type="search"
            placeholder="Filter by location"
            value={locationInput}
            onChange={e => setLocationInput(e.target.value)}
          />
        </div>

        {renderJobs()}
      </div>
    </>
  )
}

export default Jobs
