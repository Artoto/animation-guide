interface MatrixRainProps {
  isActive: boolean;
}

export default function MatrixRain({ isActive }: MatrixRainProps) {
  return (
    <div className="w-16 h-16 bg-black rounded-lg relative overflow-hidden">
      <div
        className={`absolute w-1 h-full bg-green-400 transition-all duration-1000 ${
          isActive ? "opacity-100 animate-pulse" : "opacity-0"
        }`}
        style={{ left: "20%" }}
      />
      <div
        className={`absolute w-1 h-full bg-green-400 transition-all duration-1000 ${
          isActive ? "opacity-100 animate-pulse" : "opacity-0"
        }`}
        style={{ left: "50%", animationDelay: "0.3s" }}
      />
      <div
        className={`absolute w-1 h-full bg-green-400 transition-all duration-1000 ${
          isActive ? "opacity-100 animate-pulse" : "opacity-0"
        }`}
        style={{ left: "80%", animationDelay: "0.6s" }}
      />
    </div>
  );
}
