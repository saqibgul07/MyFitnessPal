import Icon from './Icon.jsx'

function getExerciseImage(name, fallback) {
  if (/squat|lunge|step-up/i.test(name)) return '/images/profile-lunge-training.png'
  if (/press|row|deadlift|dumbbell|hinge|carry/i.test(name)) return '/images/profile-training-weights.png'
  if (/plank|bridge|dead bug|bird dog|core/i.test(name)) return '/images/athlete-flex.jpeg'
  if (/walk|march|cardio|jack|climber|interval/i.test(name)) return '/images/profile-battle-ropes.png'
  if (/stretch|mobility|rotation|cat-cow|hip opener|calf/i.test(name)) return '/images/gym-floor.jpg'
  return fallback
}

function ExerciseModal({ exercise, setExercise, startWorkout }) {
  if (!exercise) return null

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setExercise(null)}>
      <section className="exercise-modal" role="dialog" aria-modal="true" aria-labelledby="exercise-heading">
        <button className="modal-close" onClick={() => setExercise(null)} aria-label="Close workout details"><Icon name="close" size={19} /></button>
        <div className="exercise-image"><img src={exercise.image} alt={`${exercise.title} training`} /></div>
        <div className="exercise-copy">
          <span className="card-kicker">{exercise.type.toUpperCase()} · {exercise.duration.toUpperCase()}</span>
          <h2 id="exercise-heading">{exercise.title}</h2>
          <p>{exercise.description}</p>
          <span className="exercise-list-label">IN THIS SESSION · {exercise.exercises.length} MOVEMENTS</span>
          <ol className="exercise-list">{exercise.exercises.map((item, index) => (
            <li className="exercise-list-card" key={item.name}>
              <img src={getExerciseImage(item.name, exercise.image)} alt="" loading="lazy" />
              <span className="exercise-list-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="exercise-list-copy"><strong>{item.name}</strong><small>{item.sets} · {item.reps} · {item.rest}</small></span>
            </li>
          ))}</ol>
          <button className="button" onClick={() => startWorkout(exercise)}>Start this workout <Icon name="arrow" size={16} /></button>
        </div>
      </section>
    </div>
  )
}

export default ExerciseModal
