interface ZoomInProps {
  isActive: boolean;
}

export default function ZoomIn({ isActive }: ZoomInProps) {
  return (
    <div
      className={`w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg transition-all duration-500 ${
        isActive ? "scale-110 opacity-100" : "scale-75 opacity-60"
      }`}
    />
  );
}
