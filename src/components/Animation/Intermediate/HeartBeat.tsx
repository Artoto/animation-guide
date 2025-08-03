interface HeartBeatProps {
  isActive: boolean;
}

export default function HeartBeat({ isActive }: HeartBeatProps) {
  return (
    <div
      className={`w-16 h-16 bg-pink-500 rounded-full transition-transform duration-300 ${
        isActive ? "scale-110" : "scale-95"
      }`}
    />
  );
}
