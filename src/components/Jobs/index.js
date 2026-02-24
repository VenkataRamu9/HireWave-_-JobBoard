import {useEffect, useState} from 'react'
import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const Jobs = () => {
  const [jobs, setJobs] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [locationInput, setLocationInput] = useState('')
  const [apiStatus, setApiStatus] = useState('INITIAL')

  useEffect(() => {
    const getJobs = async () => {
      setApiStatus('LOADING')
      const url = 'https://remotive.com/api/remote-jobs'
      const response = await fetch(url)

      if (response.ok) {
        const data = await response.json()
        setJobs(data.jobs)
        setApiStatus('SUCCESS')
      } else {
        setApiStatus('FAILURE')
      }
    }

    getJobs()
  }, [])

  const filteredJobs = jobs.filter(eachJob => {
    const titleMatch = eachJob.title
      .toLowerCase()
      .includes(searchInput.toLowerCase())
    const locationMatch = eachJob.candidate_required_location
      .toLowerCase()
      .includes(locationInput.toLowerCase())

    return titleMatch && locationMatch
  })

  const renderJobs = () => {
    if (apiStatus === 'LOADING') {
      return (
        <p style={{textAlign: 'center', marginTop: '40px'}}>Loading jobs...</p>
      )
    }

    if (apiStatus === 'FAILURE') {
      return (
        <p style={{textAlign: 'center', marginTop: '40px'}}>
          Failed to load jobs.
        </p>
      )
    }

    if (filteredJobs.length === 0) {
      return (
        <p style={{textAlign: 'center', marginTop: '40px', color: '#64748b'}}>
          No jobs found. Try a different search.
        </p>
      )
    }

    return (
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