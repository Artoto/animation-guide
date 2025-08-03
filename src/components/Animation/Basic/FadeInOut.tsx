interface fadeInOutProps {
  isActive: boolean;
}

export default function FadeInOut({ isActive }: fadeInOutProps) {
  return (
    <div
      className={`w-16 h-16 bg-blue-500 rounded-lg transition-opacity duration-500 ${
        isActive ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
