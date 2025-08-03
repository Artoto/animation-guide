interface SwingProps {
  isActive: boolean;
}

export default function Swing({ isActive }: SwingProps) {
  return (
    <div className="w-16 h-16 flex justify-center">
      <div
        className={`w-12 h-12 bg-green-500 rounded-lg transition-transform duration-1000 origin-top ${
          isActive ? "rotate-12" : "-rotate-12"
        }`}
      />
    </div>
  );
}
