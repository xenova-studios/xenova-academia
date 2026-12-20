import './Button.css'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  loading = false,
  fullWidth = false,
  className = '',
  ...rest
}) {
  const classes = [
    'xv-btn',
    `xv-btn--${variant}`,
    `xv-btn--${size}`,
    fullWidth ? 'xv-btn--full' : '',
    loading ? 'xv-btn--loading' : '',
    className,
  ].filter(Boolean).join(' ')

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <span className="xv-btn__spinner" aria-hidden="true" />}
      <span className="xv-btn__label">{children}</span>
    </button>
  )
}
