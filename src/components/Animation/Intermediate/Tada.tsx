interface TadaProps {
  isActive: boolean;
}

export default function Tada({ isActive }: TadaProps) {
  return (
    <div
      className={`w-16 h-16 bg-lime-400 rounded-lg transition-transform duration-500 ${
        isActive ? "scale-110 rotate-3" : "scale-100 rotate-0"
      }`}
    />
  );
}
