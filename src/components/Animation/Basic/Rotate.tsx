interface RotateProps {
  isActive: boolean;
}

export default function Rotate({ isActive }: RotateProps) {
  return (
    <div
      className={`w-16 h-16 bg-orange-500 rounded-lg transition-transform duration-500 ${
        isActive ? "rotate-0" : "rotate-45"
      }`}
    />
  );
}
