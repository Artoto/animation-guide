interface NeonProps {
  isActive: boolean;
}

export default function Neon({ isActive }: NeonProps) {
  return (
    <div
      className={`w-16 h-16 border-2 rounded-lg transition-all duration-500 ${
        isActive
          ? "border-cyan-400 shadow-lg shadow-cyan-400/50 bg-cyan-400/10"
          : "border-gray-400 shadow-none bg-transparent"
      }`}
    />
  );
}
