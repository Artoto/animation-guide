interface FlipYProps {
  isActive: boolean;
}

export default function FlipY({ isActive }: FlipYProps) {
  return (
    <div
      className={`w-16 h-16 bg-purple-400 rounded-lg transition-transform duration-500 ${
        isActive ? "scale-y-100" : "scale-y-0"
      }`}
    />
  );
}
