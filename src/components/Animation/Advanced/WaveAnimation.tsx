interface WaveAnimationProps {
  isActive: boolean;
}

export default function WaveAnimation({ isActive }: WaveAnimationProps) {
  return (
    <div className="w-16 h-16 relative bg-blue-200 rounded-lg overflow-hidden">
      <div
        className={`absolute inset-0 bg-blue-500 transition-transform duration-1000 ${
          isActive ? "translate-y-0" : "translate-y-full"
        }`}
        style={{
          clipPath: "polygon(0 20%, 100% 0%, 100% 100%, 0% 100%)",
        }}
      />
    </div>
  );
}
