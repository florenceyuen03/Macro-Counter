// row of stat table
const StatisticLine = ({ text, value }) => (
  <tr>
    <td>{text}</td>
    <td className="value">{value}</td>
  </tr>
)

export default StatisticLine
