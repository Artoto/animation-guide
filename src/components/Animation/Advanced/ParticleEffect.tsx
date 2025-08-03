interface ParticleEffectProps {
  isActive: boolean;
}

export default function ParticleEffect({ isActive }: ParticleEffectProps) {
  return (
    <div className="w-16 h-16 relative rounded-lg bg-gradient-to-r from-purple-600 to-blue-600">
      <div
        className={`absolute w-2 h-2 bg-white rounded-full top-2 left-2 transition-all duration-500 ${
          isActive ? "opacity-100 scale-100" : "opacity-0 scale-0"
        }`}
      />
      <div
        className={`absolute w-2 h-2 bg-white rounded-full top-4 right-3 transition-all duration-700 ${
          isActive ? "opacity-100 scale-100" : "opacity-0 scale-0"
        }`}
      />
      <div
        className={`absolute w-2 h-2 bg-white rounded-full bottom-3 left-4 transition-all duration-900 ${
          isActive ? "opacity-100 scale-100" : "opacity-0 scale-0"
        }`}
      />
    </div>
  );
}
