interface PageTransitionProps {
  isActive: boolean;
}

export default function PageTransition({ isActive }: PageTransitionProps) {
  return (
    <div className="w-16 h-16 relative overflow-hidden rounded-lg">
      <div
        className={`absolute inset-0 bg-blue-500 transition-transform duration-500 ${
          isActive ? "translate-x-full" : "translate-x-0"
        }`}
      />
      <div
        className={`absolute inset-0 bg-green-500 transition-transform duration-500 ${
          isActive ? "translate-x-0" : "-translate-x-full"
        }`}
      />
    </div>
  );
}
