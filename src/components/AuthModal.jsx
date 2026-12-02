import Icon from './Icon.jsx'
import { navigation } from '../data/workouts.js'
import AccountPage from './AccountPage.jsx'

function AuthModal({ modal, setModal, navigate, profile, saveProfile, signIn }) {
  if (!modal) return null
  if (modal !== 'menu') return <AccountPage mode={modal} setModal={setModal} saveProfile={saveProfile} signIn={signIn} />

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setModal('')}>
      <section className="auth-modal menu-modal" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
        <button className="modal-close" onClick={() => setModal('')} aria-label="Close dialog"><Icon name="close" size={19} /></button>
        <div className="modal-brand"><span className="brand-mark"><Icon name="bolt" /></span></div>
        <h2 id="modal-heading">Find your next rep.</h2>
        <div className="mobile-nav-list">{navigation.map(([id, label]) => <button key={id} onClick={() => { setModal(''); navigate(id) }}>{label}<Icon name="arrow" size={16} /></button>)}</div>
        {profile ? <button className="button" onClick={() => { setModal(''); navigate('profile') }}>My profile</button> : <button className="button" onClick={() => setModal('signup')}>Join for free <Icon name="arrow" size={16} /></button>}
      </section>
    </div>
  )
}

export default AuthModal
