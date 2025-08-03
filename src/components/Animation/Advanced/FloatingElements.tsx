interface FloatingElementsProps {
  isActive: boolean;
}

export default function FloatingElements({ isActive }: FloatingElementsProps) {
  return (
    <div className="w-16 h-16 relative rounded-lg bg-gradient-to-b from-sky-400 to-blue-600">
      <div
        className={`absolute w-3 h-3 bg-white rounded-full transition-transform duration-1000 ${
          isActive ? "translate-y-2" : "translate-y-8"
        }`}
        style={{ left: "25%", top: "10%" }}
      />
      <div
        className={`absolute w-2 h-2 bg-white rounded-full transition-transform duration-1200 ${
          isActive ? "translate-y-1" : "translate-y-6"
        }`}
        style={{ left: "60%", top: "20%" }}
      />
      <div
        className={`absolute w-2 h-2 bg-white rounded-full transition-transform duration-800 ${
          isActive ? "translate-y-3" : "translate-y-10"
        }`}
        style={{ left: "80%", top: "30%" }}
      />
    </div>
  );
}
