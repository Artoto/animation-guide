interface FlipXProps {
  isActive: boolean;
}

export default function FlipX({ isActive }: FlipXProps) {
  return (
    <div
      className={`w-16 h-16 bg-indigo-400 rounded-lg transition-transform duration-500 ${
        isActive ? "scale-x-100" : "scale-x-0"
      }`}
    />
  );
}
