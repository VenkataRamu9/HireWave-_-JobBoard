import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const NotFound = () => (
  <>
    <Header />
    <div className="notfound-container">
      <h1 className="notfound-title">404</h1>
      <p className="notfound-text">Page not found</p>
      <Link to="/">
        <button type="button">Go to Home</button>
      </Link>
    </div>
  </>
)

export default NotFound
