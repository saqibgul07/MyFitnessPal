import Brand from './Brand.jsx'
import Icon from './Icon.jsx'
import { navigation } from '../data/workouts.js'

function Header({ page, profile, navigate, setModal }) {
  return (
    <header className="topbar">
      <Brand onClick={() => navigate('home')} ariaLabel="MyFitnessPal home" />
      <nav className="main-nav" aria-label="Main navigation">
        {navigation.map(([id, label]) => (
          <button key={id} className={page === id ? 'nav-link active' : 'nav-link'} onClick={() => navigate(id)}>{label}</button>
        ))}
      </nav>
      <div className="header-actions">
        {profile ? (
          <button className="profile-chip" onClick={() => navigate('profile')}>
            <span className="avatar-mini">
              {profile.avatar ? <img src={profile.avatar} alt="" /> : profile.name.charAt(0).toUpperCase()}
            </span>
            <span>{profile.name.split(' ')[0]}</span>
          </button>
        ) : (
          <button className="login-link" onClick={() => setModal('login')}>Log in</button>
        )}
        <button className="button button-small" onClick={() => profile ? navigate('profile') : setModal('signup')}>
          {profile ? 'My profile' : 'Join for free'}
        </button>
        <button className="mobile-menu" onClick={() => setModal('menu')} aria-label="Open menu"><Icon name="menu" /></button>
      </div>
    </header>
  )
}

export default Header
