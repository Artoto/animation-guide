interface ShakeProps {
  isActive: boolean;
}

export default function Shake({ isActive }: ShakeProps) {
  return (
    <div
      className={`w-16 h-16 bg-red-500 rounded-lg transition-transform duration-100 ${
        isActive ? "animate-pulse" : ""
      }`}
      style={{
        animation: isActive ? "shake 0.5s ease-in-out infinite" : "none",
      }}
    />
  );
}
