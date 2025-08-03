interface slideUpProps {
  isActive: boolean;
}

export default function SlideUp({ isActive }: slideUpProps) {
  return (
    <div
      className={`w-16 h-16 bg-green-500 rounded-lg transition-transform duration-500 ${
        isActive ? "translate-y-0" : "translate-y-8"
      }`}
    />
  );
}
