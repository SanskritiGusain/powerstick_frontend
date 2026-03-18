
/**
 * Tag / Badge component used for section highlighting and labels.
 */
const Tag = ({ children, variant = 'dark', className = '', ...props }) => {
  const baseClass = 'section-tag';
  const variantClass = variant === 'light' ? 'light-tag' : '';
  const combinedClass = `${baseClass} ${variantClass} ${className}`.trim();

  return (
    <div className={combinedClass} {...props}>
      {children}
    </div>
  );
};

export default Tag;
