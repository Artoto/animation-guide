interface SkewXProps {
  isActive: boolean;
}

export default function SkewX({ isActive }: SkewXProps) {
  return (
    <div
      className={`w-16 h-16 bg-emerald-500 rounded-lg transition-transform duration-500 ${
        isActive ? "skew-x-0" : "skew-x-12"
      }`}
    />
  );
}
