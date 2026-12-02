import Icon from './Icon.jsx'

function Toast({ message }) {
  if (!message) return null

  return (
    <div className="toast-message">
      <span className="toast-mark"><Icon name="check" size={15} /></span>
      {message}
    </div>
  )
}

export default Toast
