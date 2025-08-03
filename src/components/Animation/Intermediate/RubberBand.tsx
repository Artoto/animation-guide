interface RubberBandProps {
  isActive: boolean;
}

export default function RubberBand({ isActive }: RubberBandProps) {
  return (
    <div
      className={`w-16 h-16 bg-orange-400 rounded-lg transition-transform duration-500 ${
        isActive ? "scale-x-110 scale-y-90" : "scale-x-100 scale-y-100"
      }`}
    />
  );
}
