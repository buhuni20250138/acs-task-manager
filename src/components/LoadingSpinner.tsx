interface LoadingSpinnerProps {
  label?: string;
}

function LoadingSpinner({ label = 'Loading...' }: LoadingSpinnerProps) {
  return (
    <div className="text-center py-5" role="status">
      <div className="spinner-border" aria-hidden="true" />
      <p className="mt-2 mb-0">{label}</p>
    </div>
  );
}

export default LoadingSpinner;