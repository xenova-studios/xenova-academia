import './Card.css'

export default function Card({
  children,
  as: Tag = 'div',
  padding = 'md',
  hover = false,
  className = '',
  ...rest
}) {
  const classes = [
    'xv-card',
    `xv-card--pad-${padding}`,
    hover ? 'xv-card--hover' : '',
    className,
  ].filter(Boolean).join(' ')

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  )
}
