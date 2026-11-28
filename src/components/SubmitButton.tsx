'use client';

import type { ReactNode } from 'react';
import { useFormStatus } from 'react-dom';
import { Button } from './UIComponents';

export function SubmitButton({
  children,
  size = 'md',
  className = '',
  loadingText = 'Guardando...',
  variant = 'primary',
}: {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  loadingText?: string;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'whatsapp';
}) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" variant={variant} size={size} className={className} disabled={pending}>
      {pending ? loadingText : children}
    </Button>
  );
}
