import Icon from './Icon.jsx'

function ProgressPage({ workouts }) {
  return (
    <div className="progress-page-shell">
      <div className="progress-backdrop" aria-hidden="true">
        <img className="progress-background-main" src="/images/profile-training-weights.png" alt="" />
        <img className="progress-background-accent" src="/images/profile-battle-ropes.png" alt="" />
      </div>
      <section className="page-section content-wrap progress-page">
      <div className="page-title-row"><div><p className="eyebrow muted-eyebrow">EVERY REP ADDS UP</p><h1>Your progress<span>.</span></h1><p className="page-intro">Celebrate the work you’ve put in. Progress is more than a number.</p></div><div className="workout-count"><strong>W24</strong><span>YOUR CURRENT<br />STREAK</span></div></div>
      <div className="progress-stats"><div className="progress-stat panel-card"><span>WORKOUTS THIS WEEK</span><strong>{workouts}<small> sessions</small></strong><em><Icon name="trend" size={15} /> KEEP IT GOING</em></div><div className="progress-stat panel-card"><span>ACTIVE TIME</span><strong>3.4<small> hours</small></strong><em><Icon name="clock" size={15} /> THIS WEEK</em></div><div className="progress-stat panel-card"><span>CALORIES BURNED</span><strong>1,840<small> kcal</small></strong><em><Icon name="flame" size={15} /> YOU SHOWED UP</em></div></div>
      <section className="chart-card panel-card"><div className="chart-heading"><div><span className="card-kicker">YOUR ACTIVITY</span><h2>Training consistency</h2></div><span className="chart-period">LAST 7 DAYS</span></div><div className="chart-wrap"><div className="chart-y-labels"><span>5</span><span>4</span><span>3</span><span>2</span><span>1</span><span>0</span></div><div className="chart-plot"><div className="chart-grid-lines"><i /><i /><i /><i /><i /><i /></div><svg viewBox="0 0 720 200" preserveAspectRatio="none" role="img" aria-label="Workout activity chart for the last seven days"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#ff2020" stopOpacity=".25" /><stop offset="100%" stopColor="#ff2020" stopOpacity="0" /></linearGradient></defs><path className="chart-area" d="M0,150 C35,150 48,112 102,112 S166,160 205,128 S274,87 308,100 S370,143 410,93 S474,80 512,105 S580,48 615,70 S685,42 720,25 L720,200 L0,200Z" /><path className="chart-line" d="M0,150 C35,150 48,112 102,112 S166,160 205,128 S274,87 308,100 S370,143 410,93 S474,80 512,105 S580,48 615,70 S685,42 720,25" /><circle cx="720" cy="25" r="5" /></svg><div className="chart-x-labels"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div></div></div></section>
      <div className="consistency-note"><span className="tip-mark">✳</span><p><strong>Showing up is the win.</strong> Three sessions this week means you’re building a rhythm. Keep listening to your body and take rest days when you need them.</p></div>
      </section>
    </div>
  )
}

export default ProgressPage
