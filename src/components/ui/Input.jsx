import { useId } from 'react'
import './Input.css'

export default function Input({
  label,
  error,
  helper,
  id,
  type = 'text',
  required = false,
  className = '',
  ...rest
}) {
  const autoId = useId()
  const inputId = id || autoId
  const describedBy = [
    error ? `${inputId}-error` : null,
    helper ? `${inputId}-helper` : null,
  ].filter(Boolean).join(' ') || undefined

  const inputClasses = [
    'xv-input',
    error ? 'xv-input--error' : '',
    className,
  ].filter(Boolean).join(' ')

  return (
    <div className="xv-field">
      {label && (
        <label htmlFor={inputId} className="xv-field__label">
          {label}
          {required && <span className="xv-field__required" aria-hidden="true"> *</span>}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        className={inputClasses}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        required={required}
        {...rest}
      />
      {helper && !error && (
        <p id={`${inputId}-helper`} className="xv-field__helper">{helper}</p>
      )}
      {error && (
        <p id={`${inputId}-error`} className="xv-field__error" role="alert">{error}</p>
      )}
    </div>
  )
}
