import React from 'react';

export function Card({ className = '', children, ...props }) {
  return <div className={['rounded-3xl', 'border', 'border-neutral-200', 'bg-white', 'shadow-sm', className].join(' ')} {...props}>{children}</div>;
}
export function CardHeader({ className = '', children, ...props }) {
  return <div className={['p-6', className].join(' ')} {...props}>{children}</div>;
}
export function CardTitle({ className = '', children, ...props }) {
  return <h3 className={['text-lg', 'font-semibold', className].join(' ')} {...props}>{children}</h3>;
}
export function CardContent({ className = '', children, ...props }) {
  return <div className={['px-6', 'pb-6', className].join(' ')} {...props}>{children}</div>;
}
export default Card;
