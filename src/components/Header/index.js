import Cookies from 'js-cookie'
import {useNavigate, NavLink} from 'react-router-dom'
import './index.css'

const Header = () => {
  const navigate = useNavigate()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }

  return (
    <nav className="header">
      <h3 className="logo">HireWave</h3>

      <NavLink to="/" className="nav-link">
        Home
      </NavLink>

      <NavLink to="/jobs" className="nav-link">
        Jobs
      </NavLink>

      <NavLink to="/saved-jobs" className="nav-link">
        Saved Jobs
      </NavLink>

      <span className="logout-link" onClick={onClickLogout}>
        Logout
      </span>
    </nav>
  )
}

export default Header
