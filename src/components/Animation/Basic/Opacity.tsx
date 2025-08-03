interface OpacityProps {
  isActive: boolean;
}

export default function Opacity({ isActive }: OpacityProps) {
  return (
    <div
      className={`w-16 h-16 bg-amber-500 rounded-lg transition-opacity duration-500 ${
        isActive ? "opacity-100" : "opacity-30"
      }`}
    />
  );
}
