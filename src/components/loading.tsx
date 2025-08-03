interface loadingProps {
  active: boolean;
}

export default function Loading({ active }: loadingProps) {
  return (
    <>
      <div className="fixed top-0 bg-gray-300 z-50 min-h-screen w-full flex justify-center items-center">
        <div className="w-full h-full flex justify-center items-center relative">
          <div
            className={`bg-[#FFF8DC]  loading-animation ${
              active ? ` active` : ``
            }`}
          ></div>
          <div className="mesh-shadow"></div>
        </div>
      </div>
    </>
  );
}
