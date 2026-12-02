import ExerciseVideo from './ExerciseVideo.jsx'
import Icon from './Icon.jsx'
import { initialPlans, workoutTypes } from '../data/workouts.js'

const totalExercises = initialPlans.reduce((total, plan) => total + plan.exercises.length, 0)

function WorkoutsPage({
  filteredPlans,
  filter,
  setFilter,
  workoutSearch,
  setWorkoutSearch,
  activePlan,
  coach,
  coachImage,
  formattedTime,
  setActivePlan,
  finishWorkout,
  setExercise,
  startWorkout,
  profile,
  setModal,
}) {
  const activeExercise = activePlan?.exercises[activePlan.step]
  const canSpeak = typeof window !== 'undefined'
    && 'speechSynthesis' in window
    && 'SpeechSynthesisUtterance' in window

  function readCoachCue() {
    if (!canSpeak || !activeExercise) return

    window.speechSynthesis.cancel()
    const guide = new window.SpeechSynthesisUtterance(
      `${coach} here. ${activeExercise.name}. ${activeExercise.sets}, ${activeExercise.reps}. ${activeExercise.instructions.join('. ')}. Coach tip: ${activeExercise.cue}`,
    )
    guide.lang = 'en-US'
    const voices = window.speechSynthesis.getVoices()
    const preferredVoicePattern = profile?.gender === 'female'
      ? /female|woman|samantha|zira|aria|jenny|ava|victoria/i
      : /male|man|david|mark|daniel|guy|fred/i
    guide.voice = voices.find((voice) => voice.lang.startsWith('en') && preferredVoicePattern.test(voice.name))
      || voices.find((voice) => voice.lang.startsWith('en'))
      || null
    window.speechSynthesis.speak(guide)
  }

  return (
    <section className={activePlan ? 'page-section content-wrap workouts-page has-active-session' : 'page-section content-wrap workouts-page'}>
      <div className="workouts-atmosphere" aria-hidden="true">
        <img src="/images/athlete-collage.jpeg" alt="" />
      </div>
      <div className="page-title-row"><div><p className="eyebrow muted-eyebrow">MOVE WITH PURPOSE</p><h1>Workout library<span>.</span></h1><p className="page-intro">Explore {initialPlans.length} guided programs and {totalExercises} movements across strength, cardio, mobility, core, and HIIT.</p></div><div className="workout-count"><strong>{String(filteredPlans.length).padStart(2, '0')}</strong><span>PROGRAMS<br />TO EXPLORE</span></div></div>
      {activePlan && activeExercise && (
        <div className="session-card">
          <div className="session-video-column">
            <div className="session-video-header">
              <span><i /> MOVEMENT PREVIEW</span>
              <span>STEP {String(activePlan.step + 1).padStart(2, '0')} / {String(activePlan.exercises.length).padStart(2, '0')}</span>
            </div>
            <ExerciseVideo key={activeExercise.videoId || activeExercise.name} exercise={activeExercise} paused={activePlan.paused} coachImage={coachImage} />
            <div className="session-coach-strip">
              <img src={coachImage} alt={coach} />
              <div><span>YOUR {profile?.gender === 'female' ? 'FEMALE' : 'MALE'} COACH</span><strong>{coach}</strong></div>
              <span className="coach-online"><i /> READY TO GUIDE</span>
            </div>
          </div>

          <div className="session-info">
            <p className="eyebrow muted-eyebrow">YOUR SESSION IS LIVE</p>
            <h2>{activeExercise.name}</h2>
            <p className="session-workout-name">{activePlan.title}</p>
            <div className="exercise-prescription">
              <div><span>SETS</span><strong>{activeExercise.sets}</strong></div>
              <div><span>TARGET</span><strong>{activeExercise.reps}</strong></div>
              <div><span>REST</span><strong>{activeExercise.rest}</strong></div>
            </div>
            <div className="session-timer"><Icon name="clock" size={19} /><strong>{formattedTime}</strong><span>SESSION TIME</span></div>
            <div className="session-actions">
              <button className="button button-quiet" onClick={() => setActivePlan((current) => ({ ...current, paused: !current.paused }))}>
                {activePlan.paused ? <><Icon name="play" size={16} /> Resume</> : 'Pause'}
              </button>
              <button className="button" onClick={() => activePlan.step < activePlan.exercises.length - 1 ? setActivePlan((current) => ({ ...current, step: current.step + 1, seconds: current.seconds })) : finishWorkout()}>
                {activePlan.step < activePlan.exercises.length - 1 ? <><Icon name="arrow" size={16} /> Next exercise</> : <><Icon name="check" size={16} /> Finish workout</>}
              </button>
            </div>
            <button className="session-end" onClick={finishWorkout}>Finish workout early</button>
          </div>

          <div className="session-guide">
            <div className="guide-heading">
              <div><span className="guide-label">HOW TO DO IT</span><span className="guide-subtitle">Follow along, one cue at a time</span></div>
              <button className="coach-audio-button" disabled={!canSpeak} onClick={readCoachCue}><Icon name="play" size={14} /> Hear coach cues</button>
            </div>
            <ol className="session-instructions">
              {activeExercise.instructions.map((instruction) => <li key={instruction}>{instruction}</li>)}
            </ol>
            <div className="coach-tip"><span className="coach-tip-mark"><Icon name="bolt" size={16} /></span><p><strong>{coach}&apos;s form tip</strong>{activeExercise.cue}</p></div>
          </div>
        </div>
      )}
      <div className="filter-row">
        <label className="workout-search">
          <span className="filter-label">FIND A WORKOUT</span>
          <input value={workoutSearch} onChange={(event) => setWorkoutSearch(event.target.value)} placeholder="Search workouts or exercises" aria-label="Search workouts or exercises" />
        </label>
        <div className="workout-filters" aria-label="Filter workouts by type">
          <span className="filter-label">FILTER BY</span>
          {workoutTypes.map((option) => <button key={option} className={filter === option ? 'filter-chip selected' : 'filter-chip'} onClick={() => setFilter(option)} aria-pressed={filter === option}>{option}</button>)}
        </div>
      </div>
      <div className="workout-grid">
        {filteredPlans.map((plan, index) => (
          <article className="workout-card" key={plan.title}>
            <button className="workout-image" onClick={() => setExercise(plan)} aria-label={`View ${plan.title}`}>
              <img src={plan.image} alt={`${plan.title} workout`} loading="lazy" />
              <span className="image-number">{String(index + 1).padStart(2, '0')}</span><span className="image-play"><Icon name="play" size={16} /></span>
            </button>
            <div className="workout-card-body"><div className="workout-meta"><span>{plan.type}</span><span><Icon name="clock" size={14} /> {plan.duration}</span></div><h3>{plan.title}</h3><div className="workout-card-bottom"><span>{plan.level} · {plan.exercises.length} movements</span><button className="card-arrow" onClick={() => setExercise(plan)} aria-label={`Details for ${plan.title}`}><Icon name="arrow" size={17} /></button></div></div>
          </article>
        ))}
      </div>
      {filteredPlans.length === 0 && <div className="workout-empty-state"><strong>No workouts match that search.</strong><span>Try a different exercise name or choose another category.</span><button className="text-button" onClick={() => { setWorkoutSearch(''); setFilter('All') }}>Show all workouts <Icon name="arrow" size={16} /></button></div>}
      <div className="coach-banner"><div className="coach-banner-icon"><Icon name="bolt" size={22} /></div><div><span className="card-kicker">A LITTLE EXTRA MOTIVATION</span><h3>Your coach moves with you.</h3><p>Create your profile and we’ll match your training guide to you.</p></div><button className="button button-outline" onClick={() => profile ? startWorkout() : setModal('signup')}>{profile ? `Train with ${coach}` : 'Meet your coach'} <Icon name="arrow" size={16} /></button></div>
    </section>
  )
}

export default WorkoutsPage
