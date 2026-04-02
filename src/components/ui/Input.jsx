import React from 'react';
import { cn } from '../../utils/cn';

export const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn("input-field", className)}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = 'Input';
