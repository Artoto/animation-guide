interface JelloProps {
  isActive: boolean;
}

export default function Jello({ isActive }: JelloProps) {
  return (
    <div
      className={`w-16 h-16 bg-cyan-400 rounded-lg transition-transform duration-600 ${
        isActive ? "skew-x-6 skew-y-3 scale-105" : "skew-x-0 skew-y-0 scale-100"
      }`}
    />
  );
}
