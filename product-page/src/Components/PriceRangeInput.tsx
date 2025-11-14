interface PriceRangePropsType {
  priceSelecter: [number, number];
  onChange: (newRange: [number, number]) => void;
  darkMode?: boolean;
}

const PriceRangeInput = ({
  priceSelecter,
  onChange,
  darkMode,
}: PriceRangePropsType) => {
  const [min, max] = priceSelecter;

  const handleRange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const maxPrice = Number(e.target.value);
    onChange([min, maxPrice]);
  };

  return (
    <div
      className={`border shadow-sm m-4 px-6 py-6 rounded-2xl ${
        darkMode
          ? "bg-gray-900 border-gray-600 text-white"
          : "bg-white border-gray-200 text-gray-900"
      }`}
    >
      <h2 className="text-lg font-semibold mb-6 text-center">
        Select Price Range
      </h2>

      <input
        type="range"
        min={100}
        max={900}
        value={max}
        onChange={handleRange}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-yellow-500 transition-all duration-200 hover:scale-y-125"
      />

      <div className="flex justify-between text-sm mt-2">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
};

export default PriceRangeInput;
