interface SlideRightProps {
  isActive: boolean;
}

export default function SlideRight({ isActive }: SlideRightProps) {
  return (
    <div
      className={`w-16 h-16 bg-teal-500 rounded-lg transition-transform duration-500 ${
        isActive ? "translate-x-0" : "-translate-x-8"
      }`}
    />
  );
}
