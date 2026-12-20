import './Spinner.css'

export default function Spinner({ size = 'md', label = 'Loading' }) {
  return (
    <span
      className={`xv-spinner xv-spinner--${size}`}
      role="status"
      aria-label={label}
    />
  )
}
