interface LoadingSpinnerProps {
  isActive: boolean;
}

export default function LoadingSpinner({ isActive }: LoadingSpinnerProps) {
  return (
    <div
      className={`w-16 h-16 border-4 border-gray-200 border-t-blue-500 rounded-full ${
        isActive ? "animate-spin" : ""
      }`}
    />
  );
}
