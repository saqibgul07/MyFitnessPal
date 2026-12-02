import Icon from './Icon.jsx'

function NutritionPage({ water, setWater, meal, setMeal, meals, logMeal }) {
  return (
    <div className="nutrition-page-shell">
      <div className="nutrition-backdrop" aria-hidden="true">
        <img className="nutrition-background-gym" src="/images/about-hero.jpg" alt="" />
        <img className="nutrition-background-food" src="/images/nutrition-food.jpg" alt="" />
      </div>
      <section className="page-section content-wrap nutrition-page">
      <div className="page-title-row"><div><p className="eyebrow muted-eyebrow">FUEL THE WORK</p><h1>Nutrition<span>.</span></h1><p className="page-intro">Small, consistent choices add up. Keep a simple eye on today’s fuel.</p></div><div className="workout-count"><strong>01</strong><span>DAY AT A<br />TIME</span></div></div>
      <div className="nutrition-grid">
        <section className="nutrition-main panel-card"><div className="panel-title"><span>TODAY’S OVERVIEW</span><span className="date-label">TODAY</span></div><div className="nutrition-kcal"><strong>1,460</strong><span>kcal logged</span><span className="nutrition-target">of 2,200 kcal goal</span></div><div className="calorie-track"><span /></div><div className="macro-row"><div><span>PROTEIN</span><strong>82 <small>/ 140g</small></strong><i><b style={{ width: '59%' }} /></i></div><div><span>CARBS</span><strong>156 <small>/ 230g</small></strong><i><b style={{ width: '68%' }} /></i></div><div><span>FATS</span><strong>48 <small>/ 70g</small></strong><i><b style={{ width: '69%' }} /></i></div></div><div className="nutrition-tip"><span className="tip-mark">✳</span><p><strong>A note from Forge</strong> Consistent meals and hydration support your training. There’s no need to chase perfection.</p></div></section>
        <section className="water-card"><div className="panel-title"><span>HYDRATION</span><Icon name="water" size={18} /></div><div className="water-count">{water}<small> / 8 glasses</small></div><p>Keep a bottle nearby today.</p><div className="water-glasses">{Array.from({ length: 8 }, (_, index) => <button key={index} aria-label={`${index < water ? 'Remove' : 'Add'} glass ${index + 1}`} className={index < water ? 'glass filled' : 'glass'} onClick={() => setWater(index < water ? Math.max(0, water - 1) : Math.min(8, water + 1))}><Icon name="water" size={17} /></button>)}</div><button className="button button-small" onClick={() => setWater((count) => Math.min(count + 1, 8))}><Icon name="plus" size={15} /> Log a glass</button></section>
        <section className="meal-card panel-card"><div className="panel-title"><span>FOOD JOURNAL</span><span className="date-label">{meals.length + 3} ENTRIES</span></div><form className="meal-form" onSubmit={logMeal}><input value={meal} onChange={(event) => setMeal(event.target.value)} placeholder="Add a meal or snack..." aria-label="Meal or snack" /><button className="button button-small" type="submit"><Icon name="plus" size={15} /> Add</button></form><div className="meal-list"><div className="meal-entry"><span className="meal-dot" /><div><strong>Breakfast</strong><small>Oatmeal, berries & Greek yogurt</small></div><span>420 kcal</span></div><div className="meal-entry"><span className="meal-dot" /><div><strong>Lunch</strong><small>Grilled chicken & quinoa bowl</small></div><span>610 kcal</span></div><div className="meal-entry"><span className="meal-dot" /><div><strong>Snack</strong><small>Almonds & an apple</small></div><span>240 kcal</span></div>{meals.map((entry, index) => <div className="meal-entry" key={`${entry}-${index}`}><span className="meal-dot new-dot" /><div><strong>Added today</strong><small>{entry}</small></div><span>Logged</span></div>)}</div></section>
      </div>
      </section>
    </div>
  )
}

export default NutritionPage
