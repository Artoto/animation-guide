interface PulseProps {
  isActive: boolean;
}

export default function Pulse({ isActive }: PulseProps) {
  return (
    <div
      className={`w-16 h-16 bg-indigo-500 rounded-lg ${
        isActive ? "animate-pulse" : ""
      }`}
    />
  );
}
