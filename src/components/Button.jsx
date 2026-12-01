const Button = ({ handleClick, text, emoji }) => (
  <button className="drink-button" onClick={handleClick}>
    <span className="emoji">{emoji}</span>
    {text}
  </button>
)

export default Button
