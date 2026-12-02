import { useEffect, useMemo, useState } from 'react'
import './App.css'
import AboutPage from './components/AboutPage.jsx'
import AuthModal from './components/AuthModal.jsx'
import ExerciseModal from './components/ExerciseModal.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import HomePage from './components/HomePage.jsx'
import NutritionPage from './components/NutritionPage.jsx'
import ProfilePage from './components/ProfilePage.jsx'
import ProgressPage from './components/ProgressPage.jsx'
import Toast from './components/Toast.jsx'
import WorkoutsPage from './components/WorkoutsPage.jsx'
import { initialPlans } from './data/workouts.js'

function createProfileImage(file) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    const imageUrl = URL.createObjectURL(file)

    image.onload = () => {
      URL.revokeObjectURL(imageUrl)
      const canvas = document.createElement('canvas')
      const size = 320
      const context = canvas.getContext('2d')

      if (!context) {
        reject(new Error('Your browser could not prepare this profile image.'))
        return
      }

      canvas.width = size
      canvas.height = size
      context.fillStyle = '#111111'
      context.fillRect(0, 0, size, size)
      const cropSize = Math.min(image.naturalWidth, image.naturalHeight)
      const cropX = (image.naturalWidth - cropSize) / 2
      const cropY = (image.naturalHeight - cropSize) / 2
      context.drawImage(image, cropX, cropY, cropSize, cropSize, 0, 0, size, size)

      try {
        resolve(canvas.toDataURL('image/jpeg', 0.82))
      } catch {
        reject(new Error('Your browser could not save this profile image.'))
      }
    }

    image.onerror = () => {
      URL.revokeObjectURL(imageUrl)
      reject(new Error('The selected file could not be opened as an image.'))
    }

    image.src = imageUrl
  })
}

function App() {
  const [page, setPage] = useState('home')
  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('forge-profile') || 'null')
    } catch {
      return null
    }
  })
  const [modal, setModal] = useState('')
  const [toast, setToast] = useState('')
  const [activePlan, setActivePlan] = useState(null)
  const [pendingPlan, setPendingPlan] = useState(null)
  const [exercise, setExercise] = useState(null)
  const [filter, setFilter] = useState('All')
  const [workoutSearch, setWorkoutSearch] = useState('')
  const [water, setWater] = useState(4)
  const [meal, setMeal] = useState('')
  const [meals, setMeals] = useState([])
  const [workouts, setWorkouts] = useState(3)

  useEffect(() => {
    if (!activePlan || activePlan.paused) return undefined
    const timer = window.setInterval(() => {
      setActivePlan((current) => current ? { ...current, seconds: current.seconds + 1 } : null)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [activePlan?.paused])

  useEffect(() => {
    if (!toast) return undefined
    const timeout = window.setTimeout(() => setToast(''), 2800)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const filteredPlans = useMemo(() => {
    const query = workoutSearch.trim().toLowerCase()
    return initialPlans.filter((plan) => {
      const matchesType = filter === 'All' || plan.type === filter
      const searchableText = [
        plan.title,
        plan.type,
        plan.level,
        plan.description,
        ...plan.exercises.map((item) => item.name),
      ].join(' ').toLowerCase()
      return matchesType && (!query || searchableText.includes(query))
    })
  }, [filter, workoutSearch])

  const coach = profile?.gender === 'female' ? 'Maya' : 'Marcus'
  const coachImage = profile?.gender === 'female' ? '/images/athlete-woman.jpg' : '/images/man-training.jpg'

  function navigate(nextPage) {
    setPage(nextPage)
    setExercise(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function startWorkout(plan = initialPlans[0]) {
    if (!profile) {
      setPendingPlan(plan)
      setModal('signup')
      setToast('Create your free profile to start your first coached session.')
      return
    }
    launchWorkout(plan)
  }

  function launchWorkout(plan) {
    setExercise(null)
    setActivePlan({ ...plan, seconds: 0, paused: false, step: 0 })
    navigate('workouts')
  }

  function finishWorkout() {
    setActivePlan(null)
    setWorkouts((count) => count + 1)
    setToast('Session complete. Great work showing up today.')
  }

  async function saveProfile(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const avatarFile = formData.get('avatar')
    let avatar = ''

    if (avatarFile instanceof File && avatarFile.size > 0) {
      if (!avatarFile.type.startsWith('image/')) {
        setToast('Choose a valid image for your profile photo.')
        return
      }
      if (avatarFile.size > 5 * 1024 * 1024) {
        setToast('Choose a profile photo smaller than 5 MB.')
        return
      }
      try {
        avatar = await createProfileImage(avatarFile)
      } catch (error) {
        setToast(error.message)
        return
      }
    }

    const nextProfile = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim().toLowerCase(),
      gender: String(formData.get('gender') || 'male'),
      goal: String(formData.get('goal') || 'Build strength'),
      avatar,
    }
    if (!nextProfile.name || !nextProfile.email) return
    try {
      localStorage.setItem('forge-profile', JSON.stringify(nextProfile))
    } catch (error) {
      if (error instanceof DOMException && ['QuotaExceededError', 'NS_ERROR_DOM_QUOTA_REACHED'].includes(error.name)) {
        setToast('Browser storage is full. Choose a smaller photo or clear some browser storage.')
        return
      }
      throw error
    }
    setProfile(nextProfile)
    setModal('')
    if (pendingPlan) {
      const planToStart = pendingPlan
      setPendingPlan(null)
      launchWorkout(planToStart)
    }
    setToast(`Welcome in, ${nextProfile.name.split(' ')[0]}. ${nextProfile.gender === 'female' ? 'Maya' : 'Marcus'} is ready when you are.`)
  }

  async function updateProfileAvatar(file) {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setToast('Choose a valid image for your profile photo.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setToast('Choose a profile photo smaller than 5 MB.')
      return
    }

    let avatar
    try {
      avatar = await createProfileImage(file)
    } catch (error) {
      setToast(error.message)
      return
    }

    const nextProfile = { ...profile, avatar }
    try {
      localStorage.setItem('forge-profile', JSON.stringify(nextProfile))
    } catch (error) {
      if (error instanceof DOMException && ['QuotaExceededError', 'NS_ERROR_DOM_QUOTA_REACHED'].includes(error.name)) {
        setToast('Browser storage is full. Choose a smaller photo or clear some browser storage.')
        return
      }
      throw error
    }
    setProfile(nextProfile)
    setToast('Profile photo updated.')
  }

  function signIn(event) {
    event.preventDefault()
    const email = String(new FormData(event.currentTarget).get('email') || '').trim().toLowerCase()
    try {
      const saved = JSON.parse(localStorage.getItem('forge-profile') || 'null')
      if (saved?.email === email) {
        setProfile(saved)
        setModal('')
        if (pendingPlan) {
          const planToStart = pendingPlan
          setPendingPlan(null)
          launchWorkout(planToStart)
        }
        setToast(`Welcome back, ${saved.name.split(' ')[0]}.`)
      } else {
        setToast('No saved profile for that email on this device. Create a profile to get started.')
      }
    } catch {
      setToast('We couldn’t read your saved profile. Please create a new one.')
    }
  }

  function signOut() {
    setProfile(null)
    setActivePlan(null)
    setToast('You have been signed out.')
  }

  function logMeal(event) {
    event.preventDefault()
    const value = meal.trim()
    if (!value) return
    setMeals((items) => [...items, value])
    setMeal('')
    setToast('Meal added to today’s food log.')
  }

  const formattedTime = activePlan
    ? `${String(Math.floor(activePlan.seconds / 60)).padStart(2, '0')}:${String(activePlan.seconds % 60).padStart(2, '0')}`
    : '00:00'

  return (
    <div className="app-shell">
      <Header page={page} profile={profile} navigate={navigate} setModal={setModal} />
      <main>
        {page === 'home' && <HomePage profile={profile} coachImage={coachImage} workouts={workouts} navigate={navigate} startWorkout={startWorkout} setModal={setModal} />}
        {page === 'workouts' && <WorkoutsPage filteredPlans={filteredPlans} filter={filter} setFilter={setFilter} workoutSearch={workoutSearch} setWorkoutSearch={setWorkoutSearch} activePlan={activePlan} coach={coach} coachImage={coachImage} formattedTime={formattedTime} setActivePlan={setActivePlan} finishWorkout={finishWorkout} setExercise={setExercise} startWorkout={startWorkout} profile={profile} setModal={setModal} />}
        {page === 'nutrition' && <NutritionPage water={water} setWater={setWater} meal={meal} setMeal={setMeal} meals={meals} logMeal={logMeal} />}
        {page === 'progress' && <ProgressPage workouts={workouts} />}
        {page === 'profile' && <ProfilePage profile={profile} coach={coach} coachImage={coachImage} startWorkout={startWorkout} setModal={setModal} signOut={signOut} updateProfileAvatar={updateProfileAvatar} />}
        {page === 'about' && <AboutPage navigate={navigate} />}
      </main>
      <Footer navigate={navigate} />
      <AuthModal modal={modal} setModal={setModal} navigate={navigate} profile={profile} saveProfile={saveProfile} signIn={signIn} />
      <ExerciseModal exercise={exercise} setExercise={setExercise} startWorkout={startWorkout} />
      <Toast message={toast} />
    </div>
  )
}

export default App
