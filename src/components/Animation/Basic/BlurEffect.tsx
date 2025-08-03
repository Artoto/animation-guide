interface BlurEffectProps {
  isActive: boolean;
}

export default function BlurEffect({ isActive }: BlurEffectProps) {
  return (
    <div
      className={`w-16 h-16 bg-fuchsia-500 rounded-lg transition-all duration-500 ${
        isActive ? "blur-0" : "blur-sm"
      }`}
    />
  );
}
