interface HoverScaleProps {
  isActive: boolean;
}

export default function HoverScale({ isActive }: HoverScaleProps) {
  return (
    <div
      className={`w-16 h-16 bg-pink-500 rounded-lg transition-transform duration-300 ${
        isActive ? "scale-110" : "scale-100"
      }`}
    />
  );
}
