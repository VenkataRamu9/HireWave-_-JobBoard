import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const Home = () => (
  <>
    <Header />
    <div className="home-hero">
      <div className="home-overlay">
        <h1 className="home-brand">HireWave</h1>
        <p className="home-tagline">A NxtWave Product</p>

        <p className="home-subtitle">
          Browse thousands of remote and global job opportunities. Save jobs, apply easily, and track your favorites.
        </p>

        <Link to="/jobs">
          <button type="button" className="home-cta">
            Browse Jobs
          </button>
        </Link>
      </div>
    </div>
  </>
)

export default Home
