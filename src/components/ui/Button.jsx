import React from 'react';
import { cn } from '../../utils/cn';

export function Button({ variant = 'primary', className, ...props }) {
  const variantClasses = variant === 'primary' ? 'btn-primary' : 'btn-secondary';
  
  return (
    <button className={cn(variantClasses, className)} {...props} />
  );
}
