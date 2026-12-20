import './Alert.css'

export default function Alert({
  children,
  variant = 'info',
  title,
  className = '',
  ...rest
}) {
  const classes = [
    'xv-alert',
    `xv-alert--${variant}`,
    className,
  ].filter(Boolean).join(' ')

  return (
    <div className={classes} role="alert" {...rest}>
      {title && <p className="xv-alert__title">{title}</p>}
      <div className="xv-alert__body">{children}</div>
    </div>
  )
}
