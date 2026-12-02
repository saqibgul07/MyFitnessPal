function Brand({ className = '', onClick, ariaLabel }) {
  return (
    <button className={`brand ${className}`.trim()} onClick={onClick} aria-label={ariaLabel}>
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M4 18V6l8 7 8-7v12" />
        </svg>
      </span>
      <span className="brand-name">MyFitnessPal</span>
    </button>
  )
}

export default Brand
