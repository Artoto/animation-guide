interface SlideDownProps {
  isActive: boolean;
}

export default function SlideDown({ isActive }: SlideDownProps) {
  return (
    <div
      className={`w-16 h-16 bg-purple-500 rounded-lg transition-transform duration-500 ${
        isActive ? "translate-y-0" : "-translate-y-8"
      }`}
    />
  );
}
