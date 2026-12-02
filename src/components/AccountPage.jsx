import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import Brand from './Brand.jsx'

function AccountPage({ mode, setModal, saveProfile, signIn }) {
  const isSignup = mode === 'signup'
  const [photoPreview, setPhotoPreview] = useState('')
  const [photoError, setPhotoError] = useState('')

  useEffect(() => {
    if (!photoPreview) return undefined
    return () => URL.revokeObjectURL(photoPreview)
  }, [photoPreview])

  function handlePhotoChange(event) {
    const file = event.currentTarget.files?.[0]
    if (!file) return

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setPhotoPreview('')
      setPhotoError('Choose a JPG, PNG, or WebP image.')
      event.currentTarget.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setPhotoPreview('')
      setPhotoError('Choose an image smaller than 5 MB.')
      event.currentTarget.value = ''
      return
    }

    setPhotoError('')
    setPhotoPreview(URL.createObjectURL(file))
  }

  return (
    <main className="account-experience">
      <header className="account-topbar">
        <Brand className="account-brand" onClick={() => setModal('')} ariaLabel="Back to MyFitnessPal home" />
        <button className="account-back" onClick={() => setModal('')}>Back to website <Icon name="arrow" size={15} /></button>
      </header>

      <div className="account-layout">
        <section className="account-promo" aria-label="MyFitnessPal introduction">
          <div className="account-promo-photo" />
          <div className="account-promo-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> TRAIN WITH INTENTION</p>
            <h1>A stronger,<br /><span>healthier</span> you.</h1>
            <p className="account-promo-description">Build a routine that feels like yours. Track your training, work toward your goals, and keep showing up.</p>
            <div className="account-benefits">
              <div><span className="account-benefit-icon"><Icon name="trend" size={19} /></span><span>Make progress, one session at a time</span></div>
              <div><span className="account-benefit-icon"><Icon name="flame" size={19} /></span><span>Find a workout that fits your day</span></div>
              <div><span className="account-benefit-icon"><Icon name="check" size={19} /></span><span>Build habits you can stick with</span></div>
            </div>
          </div>
          <span className="account-photo-caption">SHOW UP. GET STRONGER. REPEAT.</span>
        </section>

        <section className="account-panel" aria-labelledby="account-heading">
          <div className="account-panel-inner">
            <div className="account-mark"><Icon name="bolt" size={21} /></div>
            <p className="eyebrow muted-eyebrow">{isSignup ? 'YOUR NEXT CHAPTER' : 'WELCOME BACK'}</p>
            <h2 id="account-heading">{isSignup ? 'Create your account.' : 'Good to have you back.'}</h2>
            <p className="account-intro">{isSignup ? 'Set up your profile and we’ll match you with a coach who fits.' : 'Sign in with the email you used to create your profile.'}</p>

            <form className="account-form" onSubmit={isSignup ? saveProfile : signIn}>
              {isSignup && (
                <label className="account-field">
                  <span>Your name</span>
                  <input name="name" required placeholder="e.g. YOUR NAME" autoComplete="name" />
                </label>
              )}
              <label className="account-field">
                <span>Email address</span>
                <input name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
              </label>

              {isSignup && (
                <>
                  <div className="account-photo-field">
                    <span className="account-photo-label">Profile photo <small>OPTIONAL</small></span>
                    <div className="account-photo-control">
                      <div className="account-photo-preview">
                        {photoPreview ? <img src={photoPreview} alt="Selected profile preview" /> : <Icon name="person" size={24} />}
                      </div>
                      <div className="account-photo-upload-area">
                        <input
                          className="account-photo-input"
                          id="account-avatar"
                          name="avatar"
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handlePhotoChange}
                        />
                        <label className="account-photo-button" htmlFor="account-avatar">Choose photo</label>
                        <p>JPG, PNG, or WebP · up to 5 MB</p>
                      </div>
                    </div>
                    {photoError && <p className="account-photo-error" role="alert">{photoError}</p>}
                  </div>
                  <fieldset className="account-gender">
                    <legend>Choose your coach</legend>
                    <div className="account-gender-options">
                      <label><input type="radio" name="gender" value="male" defaultChecked /><span>Male coach</span></label>
                      <label><input type="radio" name="gender" value="female" /><span>Female coach</span></label>
                    </div>
                  </fieldset>
                  <label className="account-field">
                    <span>Your main goal</span>
                    <select name="goal" defaultValue="Build strength">
                      <option>Build strength</option>
                      <option>Improve fitness</option>
                      <option>Build healthy habits</option>
                      <option>Feel more energized</option>
                    </select>
                  </label>
                </>
              )}

              <button className="button account-submit" type="submit">
                {isSignup ? 'Create my profile' : 'Continue with email'} <Icon name="arrow" size={17} />
              </button>
            </form>

            <p className="account-switch">
              {isSignup ? 'Already have an account?' : 'New to MyFitnessPal?'}
              <button onClick={() => setModal(isSignup ? 'login' : 'signup')}>{isSignup ? 'Sign in' : 'Create account'} <Icon name="arrow" size={14} /></button>
            </p>
            <div className="account-security"><Icon name="check" size={16} /><span>Your profile stays in this browser on this device.</span></div>
            <p className="account-demo-note">Demo account · Email sign-in only · No password or payment details required</p>
          </div>
        </section>
      </div>
    </main>
  )
}

export default AccountPage
