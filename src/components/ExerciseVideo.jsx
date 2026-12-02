import Icon from './Icon.jsx'

function getMovement(exerciseName) {
  const name = exerciseName.toLowerCase()
  if (/squat|lunge|step-up/.test(name)) return 'squat'
  if (/deadlift|hinge|row|hip opener|bird dog/.test(name)) return 'hinge'
  if (/press/.test(name)) return 'press'
  if (/plank|bridge|push-up|breathing|dead bug|cat-cow|rotation/.test(name)) return 'hold'
  return 'walk'
}

function ExerciseVideo({ exercise, paused, coachImage }) {
  const movement = getMovement(exercise.name)

  return (
    <div>
      <div className="exercise-video-wrap motion-demo" role="img" aria-label={`Illustrated ${exercise.name} movement preview`}>
        <img className="motion-demo-backdrop" src={coachImage} alt="" />
        <div className="motion-demo-shade" />
        <div className="motion-demo-heading"><span>ILLUSTRATED MOVEMENT PREVIEW</span><span className="motion-demo-live"><i /> ANIMATED PREVIEW</span></div>
        <svg className={`motion-figure motion-${movement}${paused ? ' is-paused' : ''}`} viewBox="0 0 640 360" aria-hidden="true">
          <g className="motion-legs">
            <path d="M320 204 L278 258 L267 319 M320 204 L362 258 L373 319" />
            <path d="M249 322 L267 319 M373 319 L392 322" />
          </g>
          <g className="motion-upper">
            <circle className="motion-head" cx="320" cy="82" r="24" />
            <path d="M320 111 L320 205" />
            <g className="motion-arms">
              <path d="M320 133 L270 165 L246 197 M320 133 L370 165 L394 197" />
              <circle className="motion-joint" cx="270" cy="165" r="5" />
              <circle className="motion-joint" cx="370" cy="165" r="5" />
            </g>
          </g>
          <circle className="motion-joint" cx="320" cy="205" r="6" />
          <g className="motion-weight">
            <path d="M238 190 L238 204 M231 194 L245 200" />
            <path d="M402 190 L402 204 M395 200 L409 194" />
          </g>
        </svg>
        <div className="motion-demo-floor" />
        <div className="motion-demo-caption"><span className="video-live-dot" /> {exercise.name.toUpperCase()} <span>FOLLOW CUES BELOW</span></div>
      </div>
      {exercise.videoId && (
        <a className="video-fallback-link" href={`https://www.youtube.com/watch?v=${exercise.videoId}`} target="_blank" rel="noreferrer">
          <Icon name="play" size={13} /> Open full video on YouTube <Icon name="arrow" size={13} />
        </a>
      )}
    </div>
  )
}

export default ExerciseVideo
