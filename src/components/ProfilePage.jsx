import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'

const profileBackgrounds = [
  { src: '/images/profile-training-weights.png', description: 'Athletes training with free weights' },
  { src: '/images/profile-lunge-training.png', description: 'Athletes performing a strength exercise' },
  { src: '/images/profile-battle-ropes.png', description: 'Athletes training with battle ropes' },
]

function ProfilePage({ profile, coach, coachImage, startWorkout, setModal, signOut, updateProfileAvatar }) {
  const [backgroundIndex, setBackgroundIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const interval = window.setInterval(() => {
      setBackgroundIndex((current) => (current + 1) % profileBackgrounds.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  function showBackground(index) {
    setBackgroundIndex((index + profileBackgrounds.length) % profileBackgrounds.length)
  }

  function handleProfilePhoto(event) {
    const file = event.currentTarget.files?.[0]
    event.currentTarget.value = ''
    if (file) updateProfileAvatar(file)
  }

  const activeBackground = profileBackgrounds[backgroundIndex]

  return (
    <section className={`page-section content-wrap profile-page${profile ? '' : ' profile-page-empty'}`}>
      <div className="profile-background">
        <button
          className="profile-background-trigger"
          onClick={() => showBackground(backgroundIndex + 1)}
          aria-label={`Show next profile background. Current image: ${activeBackground.description}`}
        >
          <img key={activeBackground.src} src={activeBackground.src} alt="" />
        </button>
        <div className="profile-background-shade" />
        <div className="profile-background-controls" role="group" aria-label="Profile background controls">
          <span>{String(backgroundIndex + 1).padStart(2, '0')} / {String(profileBackgrounds.length).padStart(2, '0')}</span>
          <button className="profile-background-arrow previous" onClick={() => showBackground(backgroundIndex - 1)} aria-label="Previous background image">
            <Icon name="arrow" size={15} />
          </button>
          {profileBackgrounds.map((background, index) => (
            <button
              key={background.src}
              className={`profile-background-dot${index === backgroundIndex ? ' active' : ''}`}
              onClick={() => showBackground(index)}
              aria-label={`Show background ${index + 1}: ${background.description}`}
              aria-pressed={index === backgroundIndex}
            />
          ))}
          <button className="profile-background-arrow" onClick={() => showBackground(backgroundIndex + 1)} aria-label="Next background image">
            <Icon name="arrow" size={15} />
          </button>
        </div>
      </div>

      <div className={`profile-page-content ${profile ? 'has-profile' : 'no-profile'}`}>
        <div
          className="profile-credit-marquee"
          role="note"
          aria-label="This website was designed and developed by Saqib Gul using React."
        >
          <div className="profile-credit-track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <span className="profile-credit-copy" key={copy}>
                MYFITNESSPAL <i /> THIS WEBSITE WAS DESIGNED &amp; DEVELOPED BY <strong>SAQIB GUL</strong> USING <strong>REACT</strong>
              </span>
            ))}
          </div>
        </div>
        <div className="page-title-row">
          <div>
            <p className="eyebrow muted-eyebrow">YOUR SPACE</p>
            <h1>Your profile<span>.</span></h1>
            <p className="page-intro">Your goals, your plan, and a coach in your corner.</p>
          </div>
        </div>
        {profile ? (
          <div className="profile-card panel-card">
            <div className="profile-avatar-column">
              <div className="profile-avatar">
                {profile.avatar
                  ? <img src={profile.avatar} alt={`${profile.name}'s profile`} />
                  : profile.name.charAt(0).toUpperCase()}
              </div>
              <input
                className="profile-avatar-input"
                id="profile-avatar-update"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleProfilePhoto}
              />
              <label className="profile-avatar-change" htmlFor="profile-avatar-update">Change photo</label>
            </div>
            <div className="profile-details">
              <span className="card-kicker">MYFITNESSPAL MEMBER</span>
              <h2>{profile.name}</h2>
              <p>{profile.email}</p>
              <div className="profile-pills">
                <span>Gender · {profile.gender === 'female' ? 'Female' : 'Male'}</span>
                <span>Coach · {coach}</span>
                <span>Goal · {profile.goal}</span>
              </div>
              <div className="profile-coach-row">
                <img src={coachImage} alt={`Your coach ${coach}`} />
                <div>
                  <span>YOUR PERSONAL COACH</span>
                  <strong>{coach}</strong>
                  <small>Ready for a training session</small>
                </div>
                <button className="button button-small" onClick={() => startWorkout()}>
                  Train together <Icon name="arrow" size={15} />
                </button>
              </div>
              <button className="signout-button" onClick={signOut}>Sign out</button>
            </div>
          </div>
        ) : (
          <div className="empty-account panel-card">
            <div className="empty-icon"><Icon name="person" size={26} /></div>
            <h2>Your training starts with you.</h2>
            <p>Create a free profile so we can match you with the right coach and keep your progress together.</p>
            <button className="button" onClick={() => setModal('signup')}>
              Create your profile <Icon name="arrow" size={16} />
            </button>
            <button className="text-button" onClick={() => setModal('login')}>Already have a profile? Log in</button>
          </div>
        )}
        <div className="profile-privacy">Your profile is saved only in this browser on this device. This demo does not send account data to a server.</div>
      </div>
    </section>
  )
}

export default ProfilePage
