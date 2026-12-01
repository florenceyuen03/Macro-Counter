import { useState } from 'react'
import Button from './components/Button'
import Statistics from './components/Statistics'

const GRAMS_PER_TAP = 5 // each press = add 5g

const App = () => {
  // one counter per food group (per tap)
  const [protein, setProtein] = useState(0)
  const [carbs, setCarbs] = useState(0)
  const [veggies, setVeggies] = useState(0)

  // event handlers
  const addProtein = () => setProtein(protein + 1)
  const addCarbs = () => setCarbs(carbs + 1)
  const addVeggies = () => setVeggies(veggies + 1)

  const resetDay = () => {
    setProtein(0)
    setCarbs(0)
    setVeggies(0)
  }

  return (
    <div className="app">
      <h1>Macro Counter</h1>
      <p className="date">
        {new Date().toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        })}
      </p>

      <div className="buttons">
        <Button handleClick={addProtein} text={`+${GRAMS_PER_TAP} g Protein`} emoji="🍗" />
        <Button handleClick={addCarbs} text={`+${GRAMS_PER_TAP} g Carbs`} emoji="🍞" />
        <Button handleClick={addVeggies} text={`+${GRAMS_PER_TAP} g Veggies`} emoji="🥦" />
      </div>

      <Statistics
        protein={protein}
        carbs={carbs}
        veggies={veggies}
        grams={GRAMS_PER_TAP}
      />

      <button className="reset" onClick={resetDay}>
        Reset
      </button>
    </div>
  )
}

export default App
