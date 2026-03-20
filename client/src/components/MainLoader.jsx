import { useSelector } from "react-redux";

const MainLoader = () => {
  const { logoSettings } = useSelector((state) => state.orebiReducer);
  return (
    <div className="w-full min-h-screen absolute top-0 left-0 bg-white flex flex-col gap-2 items-center justify-center z-50">
      <div className="p-4 rounded-lg flex items-center justify-center relative">
        {logoSettings?.type === "image" && logoSettings?.imageUrl ? (
          <img src={logoSettings.imageUrl} alt="Logo" className="w-32 h-auto object-contain" />
        ) : (
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700">
            {logoSettings?.text || "ELARIC AI"}
          </h1>
        )}
      </div>

      <span className="w-14 h-14 inline-flex border-8 border-gray-300 rounded-full relative">
        <span className="w-14 h-14 border-8 border-r-orange-500 border-transparent rounded-full absolute -top-2 -left-2 animate-spin" />
      </span>
      <p className="text-xl text-center font-semibold text-slate-600 tracking-wide">
        {logoSettings?.text || "Elaric AI"} is loading...
      </p>
    </div>
  );
};

export default MainLoader;
