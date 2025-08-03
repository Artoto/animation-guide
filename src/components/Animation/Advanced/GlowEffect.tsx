interface GlowEffectProps {
  isActive: boolean;
}

export default function GlowEffect({ isActive }: GlowEffectProps) {
  return (
    <div
      className={`w-16 h-16 bg-blue-500 rounded-lg transition-all duration-500 ${
        isActive ? "shadow-lg shadow-blue-500/50" : "shadow-none"
      }`}
    />
  );
}
