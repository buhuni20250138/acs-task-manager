import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  message: string;
  children?: ReactNode;
}

function EmptyState({ title, message, children }: EmptyStateProps) {
  return (
    <div className="text-center border rounded p-5 bg-light">
      <h2 className="h5">{title}</h2>
      <p className="text-muted">{message}</p>
      {children}
    </div>
  );
}

export default EmptyState;
