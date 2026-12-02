import Icon from './Icon.jsx'

function AboutPage({ navigate }) {
  return (
    <div className="about-page">
      <section className="about-hero">
        <img className="about-hero-image" src="/images/about-hero.jpg" alt="" aria-hidden="true" />
        <div className="about-hero-shade" />
        <div className="about-hero-content">
          <p className="eyebrow"><span className="eyebrow-line" /> ABOUT MYFITNESSPAL</p>
          <h1>Build strength.<br /><span>Find your pace.</span></h1>
          <p className="about-hero-description">
            Guided workouts, everyday nutrition habits, and progress tools—all in one place to help you keep showing up.
          </p>
          <button className="button" onClick={() => navigate('workouts')}>
            Explore workouts <Icon name="arrow" size={18} />
          </button>
        </div>
        <a className="about-image-credit" href="https://unsplash.com/license" target="_blank" rel="noreferrer">
          Photo via Unsplash
        </a>
      </section>

      <section className="about-story content-wrap">
        <div className="about-story-image">
          <img src="/images/profile-training-weights.png" alt="Training partners building strength together" />
          <span className="about-image-tag">YOUR ROUTINE. YOUR PROGRESS.</span>
        </div>
        <div className="about-story-copy">
          <p className="eyebrow muted-eyebrow">FITNESS THAT FITS REAL LIFE</p>
          <h2>Make every part of your routine count.</h2>
          <p className="about-story-intro">
            MyFitnessPal brings the pieces of a consistent routine together, so it is easier to choose a workout, build healthy habits, and see how far you have come.
          </p>
          <div className="about-features">
            <article className="about-feature">
              <span>01</span>
              <div>
                <h3>Guided workouts</h3>
                <p>Explore strength, cardio, and mobility sessions with clear exercise instructions.</p>
              </div>
            </article>
            <article className="about-feature">
              <span>02</span>
              <div>
                <h3>Nutrition & hydration</h3>
                <p>Log meals and keep track of your daily water intake in one simple place.</p>
              </div>
            </article>
            <article className="about-feature">
              <span>03</span>
              <div>
                <h3>Progress that motivates</h3>
                <p>Review your weekly workout activity and keep your profile on this device.</p>
              </div>
            </article>
          </div>
          <button className="button button-outline about-story-button" onClick={() => navigate('workouts')}>
            Find your next workout <Icon name="arrow" size={17} />
          </button>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
