import './Badge.css'

export default function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  className = '',
  ...rest
}) {
  const classes = [
    'xv-badge',
    `xv-badge--${variant}`,
    `xv-badge--${size}`,
    className,
  ].filter(Boolean).join(' ')

  return (
    <span className={classes} {...rest}>{children}</span>
  )
}
