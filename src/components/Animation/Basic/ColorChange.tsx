interface ColorChangeProps {
  isActive: boolean;
}

export default function ColorChange({ isActive }: ColorChangeProps) {
  return (
    <div
      className={`w-16 h-16 rounded-lg transition-colors duration-500 ${
        isActive ? "bg-red-500" : "bg-blue-500"
      }`}
    />
  );
}
