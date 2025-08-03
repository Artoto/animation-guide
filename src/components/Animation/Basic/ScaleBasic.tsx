interface ScaleBasicProps {
  isActive: boolean;
}

export default function ScaleBasic({ isActive }: ScaleBasicProps) {
  return (
    <div
      className={`w-16 h-16 bg-rose-500 rounded-lg transition-transform duration-500 ${
        isActive ? "scale-100" : "scale-75"
      }`}
    />
  );
}
