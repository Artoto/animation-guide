interface BorderRadiusProps {
  isActive: boolean;
}

export default function BorderRadius({ isActive }: BorderRadiusProps) {
  return (
    <div
      className={`w-16 h-16 bg-violet-500 transition-all duration-500 ${
        isActive ? "rounded-full" : "rounded-lg"
      }`}
    />
  );
}
