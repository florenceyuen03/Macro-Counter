import StatisticLine from './StatisticLine'

// protein, carbs, and veggies=number of taps
// grams = how much grams one tap adds
const Statistics = ({ protein, carbs, veggies, grams }) => {
  const total = protein + carbs + veggies

  // if nothing logged then it will show a message instead of zeros
  if (total === 0) {
    return <p className="empty">Nothing logged yet today.</p>
  }

  // which food group ranks the most grams so far?
  const groups = { Protein: protein, Carbs: carbs, Veggies: veggies }
  const most = Object.keys(groups).reduce((a, b) => (groups[a] >= groups[b] ? a : b))

  return (
    <table className="stats">
      <tbody>
        <StatisticLine text="Protein" value={`${protein * grams} g`} />
        <StatisticLine text="Carbs" value={`${carbs * grams} g`} />
        <StatisticLine text="Veggies" value={`${veggies * grams} g`} />
        <StatisticLine text="Most eaten" value={most} />
        <StatisticLine text="Total" value={`${total * grams} g`} />
      </tbody>
    </table>
  )
}

export default Statistics
