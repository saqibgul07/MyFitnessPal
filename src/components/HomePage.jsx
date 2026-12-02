import Icon from './Icon.jsx'
import { initialPlans } from '../data/workouts.js'

function HomePage({ profile, coachImage, workouts, navigate, startWorkout, setModal }) {
  return (
    <>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line" /> TRAIN WITH INTENTION</div>
          <h1>BUILT FOR<br /><span>MORE.</span></h1>
          <p>Real progress starts with showing up. Your plan, your pace, your stronger self.</p>
          <div className="hero-actions">
            <button className="button" onClick={() => profile ? startWorkout() : setModal('signup')}>
              {profile ? 'Start your workout' : 'Start your journey'} <Icon name="arrow" size={18} />
            </button>
            <button className="text-button" onClick={() => navigate('workouts')}>Explore workouts <Icon name="chevron" size={16} /></button>
          </div>
          <div className="hero-proof"><span className="proof-dot" /> YOUR TRAINING. YOUR WAY. <span>01 — 04</span></div>
        </div>
        <div className="hero-side-note">STRENGTH IS BUILT, NOT GIVEN</div>
        <div className="hero-bottom-fade" />
      </section>

      <section className="home-content content-wrap">
        <div className="section-heading">
          <div><p className="eyebrow muted-eyebrow">YOUR NEXT REP STARTS HERE</p><h2>{profile ? `Good to see you, ${profile.name.split(' ')[0]}.` : 'Make today count.'}</h2></div>
          <button className="text-button" onClick={() => navigate('workouts')}>View all workouts <Icon name="arrow" size={16} /></button>
        </div>
        <div className="home-grid">
          <div className="featured-workout">
            <img src="/images/strength.jpg" alt="Athlete training with free weights in a gym" />
            <div className="image-shade" />
            <div className="featured-label"><span className="live-dot" /> TODAY’S PICK</div>
            <div className="featured-copy">
              <span className="card-kicker">STRENGTH · 45 MIN</span>
              <h3>Strength &<br />conditioning</h3>
              <button className="circle-button" aria-label="Start strength and conditioning" onClick={() => startWorkout(initialPlans[0])}><Icon name="play" size={19} /></button>
            </div>
          </div>
          <aside className="today-panel">
            <div className="panel-title"><span>DAILY SNAPSHOT</span><span className="date-label">TODAY</span></div>
            <div className="snapshot-score"><div><strong>{workouts}</strong><span>workouts this week</span></div><div className="score-ring"><span>68<small>%</small></span></div></div>
            <div className="metric-row"><div className="metric-icon red-icon"><Icon name="flame" size={17} /></div><div className="metric-copy"><strong>1,840 <small>kcal</small></strong><span>Calories burned</span></div><span className="metric-change">+12%</span></div>
            <div className="metric-row"><div className="metric-icon"><Icon name="clock" size={17} /></div><div className="metric-copy"><strong>3h 25m</strong><span>Time moving</span></div><span className="metric-change">THIS WEEK</span></div>
            <button className="panel-link" onClick={() => navigate('progress')}>See your progress <Icon name="arrow" size={16} /></button>
          </aside>
          <div className="coach-promo">
            <div className="coach-photo"><img src={profile ? coachImage : '/images/athlete-woman.jpg'} alt="MyFitnessPal personal training coach" /></div>
            <div className="coach-promo-content">
              <span className="card-kicker">YOUR TRAINING PARTNER</span>
              <h3>Never train<br />alone again.</h3>
              <p>One-on-one guidance, made personal to you.</p>
              <button className="text-button" onClick={() => profile ? startWorkout() : setModal('signup')}>Meet your coach <Icon name="arrow" size={16} /></button>
            </div>
            <span className="coach-spark">✳</span>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
