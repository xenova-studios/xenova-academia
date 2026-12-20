import './Container.css'

export default function Container({
  children,
  as: Tag = 'div',
  size = 'default',
  className = '',
  ...rest
}) {
  const classes = [
    'xv-container',
    `xv-container--${size}`,
    className,
  ].filter(Boolean).join(' ')

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  )
}
