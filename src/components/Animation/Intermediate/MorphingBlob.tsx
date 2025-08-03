interface MorphingBlobProps {
  isActive: boolean;
}

export default function MorphingBlob({ isActive }: MorphingBlobProps) {
  return (
    <div
      className={`w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transition-all duration-1000 ${
        isActive ? "rounded-lg scale-110" : "rounded-full scale-100"
      }`}
    />
  );
}
