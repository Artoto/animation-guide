interface SlideLeftProps {
  isActive: boolean;
}

export default function SlideLeft({ isActive }: SlideLeftProps) {
  return (
    <div
      className={`w-16 h-16 bg-cyan-500 rounded-lg transition-transform duration-500 ${
        isActive ? "translate-x-0" : "translate-x-8"
      }`}
    />
  );
}
