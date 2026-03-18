
/**
 * Common Button component for consistency.
 * Supports primary and ghost variants, and full-width options.
 */
const Button = ({ children, variant = 'primary', className = '', fullWidth = false, icon, href, ...props }) => {
  const baseClass = 'btn';
  const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-ghost';
  const fullWidthClass = fullWidth ? 'btn-full' : '';
  const combinedClass = `${baseClass} ${variantClass} ${fullWidthClass} ${className}`.trim();

  // If href is provided, render as anchor
  if (href) {
    return (
      <a href={href} className={combinedClass} {...props}>
        {children}
        {icon && <span className="btn-icon-wrapper">{icon}</span>}
      </a>
    );
  }

  // Otherwise, render as button
  return (
    <button className={combinedClass} {...props}>
      {children}
      {icon && <span className="btn-icon-wrapper">{icon}</span>}
    </button>
  );
};

export default Button;
