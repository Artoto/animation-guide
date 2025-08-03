interface BounceProps {
  isActive: boolean;
}

export default function Bounce({ isActive }: BounceProps) {
  return (
    <div
      className={`w-16 h-16 bg-lime-500 rounded-lg ${
        isActive ? "animate-bounce" : ""
      }`}
    />
  );
}
