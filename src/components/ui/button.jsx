import React from 'react';

export function Button({ variant = 'default', size = 'md', className = '', children, ...props }) {
  const base = 'inline-flex items-center justify-center rounded-2xl font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variants = {
    default: 'bg-neutral-900 text-white hover:opacity-90 focus:ring-neutral-900',
    outline: 'border border-neutral-200 bg-white text-neutral-900 hover:bg-neutral-50 focus:ring-neutral-300',
  };
  const sizes = {
    md: 'h-10 px-4 text-sm',
    lg: 'h-12 px-6 text-sm',
  };
  return (
    <button className={[base, variants[variant] || variants.default, sizes[size] || sizes.md, className].join(' ')} {...props}>
      {children}
    </button>
  );
}
export default Button;
