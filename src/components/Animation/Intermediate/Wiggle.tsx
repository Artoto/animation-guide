interface WiggleProps {
  isActive: boolean;
}

export default function Wiggle({ isActive }: WiggleProps) {
  return (
    <div
      className={`w-16 h-16 bg-yellow-500 rounded-lg transition-transform duration-200 ${
        isActive ? "rotate-3" : "-rotate-3"
      }`}
    />
  );
}
