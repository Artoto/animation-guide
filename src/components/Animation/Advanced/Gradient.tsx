interface GradientProps {
  isActive: boolean;
}

export default function Gradient({ isActive }: GradientProps) {
  return (
    <div
      className={`w-16 h-16 rounded-lg transition-all duration-1000 ${
        isActive
          ? "bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500"
          : "bg-gradient-to-r from-blue-500 via-purple-500 to-green-500"
      }`}
    />
  );
}
