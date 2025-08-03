interface HologramProps {
  isActive: boolean;
}

export default function Hologram({ isActive }: HologramProps) {
  return (
    <div
      className={`w-16 h-16 rounded-lg transition-all duration-500 relative overflow-hidden ${
        isActive ? "bg-cyan-500/20 backdrop-blur-sm" : "bg-gray-200"
      }`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 ${
          isActive ? "translate-x-full" : "-translate-x-full"
        }`}
        style={{ width: "150%", marginLeft: "-25%" }}
      />
    </div>
  );
}
