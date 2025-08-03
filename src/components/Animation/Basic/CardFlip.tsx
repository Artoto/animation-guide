interface CardFlipProps {
  isActive: boolean;
}

export default function CardFlip({ isActive }: CardFlipProps) {
  return (
    <div className="w-16 h-16 perspective-1000">
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
          isActive ? "rotate-y-180" : ""
        }`}
      >
        <div className="absolute inset-0 w-full h-full bg-red-500 rounded-lg backface-hidden" />
        <div className="absolute inset-0 w-full h-full bg-yellow-500 rounded-lg backface-hidden rotate-y-180" />
      </div>
    </div>
  );
}
