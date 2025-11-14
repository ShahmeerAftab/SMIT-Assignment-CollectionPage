interface CheckboxPropsType {
  allCategories: string[];
  selectedCategories: string[];
  onChange: (category: string, checked: boolean) => void;
  darkMode?: boolean;
}

const CheckBox = ({ allCategories, selectedCategories, onChange, darkMode = false }: CheckboxPropsType) => {
  return (
    <div
      className={`border m-4 rounded px-4 py-4 font-semibold transition-colors duration-200 ${
        darkMode ? "bg-gray-900 border-gray-700 text-white" : "bg-white border-gray-200 text-gray-900"
      }`}
    >
      {allCategories.map((item, index) => (
        <div
          key={index}
          className={`mb-2 transition-colors duration-200 rounded-md px-2 py-1 ${
            darkMode ? "hover:bg-gray-700" : "hover:bg-yellow-50"
          }`}
        >
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name={item.toLowerCase()}
              value={item.toLowerCase()}
              checked={selectedCategories.includes(item)}
              onChange={(e) => onChange(item, e.target.checked)}
              className="w-4 h-4 accent-yellow-500"
            />
            <span>{item}</span>
          </label>
        </div>
      ))}
    </div>
  );
};

export default CheckBox;
