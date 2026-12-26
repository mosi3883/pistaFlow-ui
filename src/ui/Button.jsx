import { Link } from 'react-router';

function Button({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  type = 'button',
  onClick,
  model,
  to,
  ...props
}) {
  const variants = {
    primary: 'bg-primary hover:bg-sidebar text-white',
    secondary: 'bg-muted hover:bg-slate-800 text-white',
    basic: '',
  };
  const sizes = {
    sm: 'py-1 px-1 rounded-md text-sm',
    md: 'h-10 px-4 rounded-lg text-sm',
    basic: '',
  };

  if (model === 'link') {
    return (
      <Link
        to={to}
        type={type}
        className={`flex justify-center items-center transition-colors duration-150 cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </Link>
    );
  }
  return (
    <button
      onClick={onClick}
      type={type}
      className={`flex justify-center items-center transition-colors duration-150 cursor-pointer ${variants[variant]} ${sizes[size]} ${className} disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-white`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
