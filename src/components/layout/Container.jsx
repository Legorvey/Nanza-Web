export function Container({ as: Component = 'div', className = '', children, ...props }) {
  const classes = className ? `container ${className}` : 'container';
  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
