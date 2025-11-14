interface SortPropsType {
  sortProduct: string;
  setSortProduct: (value: string) => void;
  darkMode: boolean;
  toggleTheme: () => void;
}

const FilterBar = ({ sortProduct, setSortProduct, darkMode, toggleTheme }: SortPropsType) => {
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortProduct(e.target.value);
  };

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 rounded-xl px-6 py-4 m-4 shadow-sm border
        ${darkMode ? "bg-gray-800 text-white border-gray-700" : "bg-white text-gray-700 border-gray-200"}`}
    >
      {/* LEFT SIDE - FILTER TAGS */}
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="font-semibold text-gray-800">Filtered By:</span>
        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">Pizza</span>
        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">Price: 100-846</span>
        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">Rating: 4 & Up</span>
        <button className="text-red-500 font-medium hover:underline">Clear All</button>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-5 flex-wrap">
        {/* THEME SWITCH */}
        <div
          className={`flex items-center gap-2 cursor-pointer px-2 py-1 rounded-md transition 
            ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}
        >
          <span className="text-lg"></span>
          <span className={darkMode ? "text-white text-sm font-medium" : "text-gray-700 text-sm font-medium"}>
            Theme
          </span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={darkMode}
              onChange={toggleTheme}
            />
            <div className="w-10 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:bg-yellow-400 transition-all"></div>
            <span className="absolute left-0.5 top-0.5 bg-white w-4 h-4 rounded-full transition-all peer-checked:translate-x-5"></span>
          </label>
        </div>

        {/* ITEMS DROPDOWN */}
        <div className="flex items-center gap-2">
          <span className={darkMode ? "text-white text-sm" : "text-gray-600 text-sm"}>Items:</span>
          <select
            className={`border rounded-md text-sm px-2 py-1 outline-none cursor-pointer 
              ${darkMode ? "border-gray-600 bg-gray-700 text-white hover:border-gray-500" : "border-gray-300 bg-white text-gray-900 hover:border-gray-400"}`}
          >
            <option>8</option>
            <option>12</option>
            <option>16</option>
            <option>20</option>
          </select>
        </div>

        {/* SORT DROPDOWN */}
        <div className="flex items-center gap-2">
          <span className={darkMode ? "text-white text-sm" : "text-gray-600 text-sm"}>Sort:</span>
          <select
            value={sortProduct}
            onChange={handleSortChange}
            className={`border rounded-md text-sm px-2 py-1 outline-none cursor-pointer 
              ${darkMode ? "border-gray-600 bg-gray-700 text-white hover:border-gray-500" : "border-gray-300 bg-white text-gray-900 hover:border-gray-400"}`}
          >
            <option>Default</option>
            <option>Rating: Low to High</option>
            <option>Rating: High to Low</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
