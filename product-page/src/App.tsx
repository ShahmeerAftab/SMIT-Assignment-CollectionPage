import { useState } from "react";
import { products } from "./assets/Data/Products";
import Cards from "./Components/Cards";
import CheckBox from "./Components/CheckBox";
import FilterBar from "./Components/FilterBar";
import PriceRangeInput from "./Components/PriceRangeInput";
import RatingFilter from "./Components/SelectRating";

interface FilterPropsType {
  categories: string[];
  priceRange: [number, number];
  rating: number;
}

const App = () => {
  const [filter, setFilter] = useState<FilterPropsType>({
    categories: [],
    priceRange: [100, 900],
    rating: 0,
  });

  const uniqueCategories = Array.from(new Set(products.map((p) => p.category)));

  const handleChange = (category: string, checked: boolean) => {
    setFilter((prev) => ({
      ...prev,
      categories: checked
        ? [...prev.categories, category]
        : prev.categories.filter((c) => c !== category),
    }));
  };

  const handlePriceChange = (newRange: [number, number]) => {
    setFilter((prev) => ({ ...prev, priceRange: newRange }));
  };

  let filterProducts = products.filter((p) => {
    const matchProducts =
      filter.categories.length === 0 || filter.categories.includes(p.category);

    const productPrice = Number(p.price.replace("$", ""));
    const [min, max] = filter.priceRange;
    const matchPrice = productPrice >= min && productPrice <= max;

    const ratingMatch = filter.rating === 0 ? true : p.rating >= filter.rating;

    return matchProducts && matchPrice && ratingMatch;
  });

  // Sort DropDown Logics
  const [sortProduct, setSortProduct] = useState<string>("Default");

  if (sortProduct === "Rating: Low to High") {
    filterProducts = filterProducts.sort((a, b) => a.rating - b.rating);
  } else if (sortProduct === "Rating: High to Low") {
    filterProducts = filterProducts.sort((a, b) => b.rating - a.rating);
  } else if (sortProduct === "Price: Low to High") {
    filterProducts = filterProducts.sort(
      (a, b) =>
        Number(a.price.replace("$", "")) - Number(b.price.replace("$", ""))
    );
  } else if (sortProduct === "Price: High to Low") {
    filterProducts = filterProducts.sort(
      (a, b) =>
        Number(b.price.replace("$", "")) - Number(a.price.replace("$", ""))
    );
  }

  // Theme Switcher
  const [darkMode, setDarkMode] = useState(false);
  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* Filter bar */}
      <FilterBar
        sortProduct={sortProduct}
        setSortProduct={setSortProduct}
        darkMode={darkMode}
        toggleTheme={toggleTheme}
      />

      <div className="grid grid-cols-12 gap-4 p-4">
        {/* Sidebar Filters */}
        <div className="col-span-12 md:col-span-2 flex flex-col gap-4">
          <CheckBox
            allCategories={uniqueCategories}
            selectedCategories={filter.categories}
            onChange={handleChange}
            darkMode={darkMode}
          />
          <PriceRangeInput
            priceSelecter={filter.priceRange}
            onChange={handlePriceChange}
            darkMode={darkMode}
          />
          <RatingFilter
            ratingFilter={filter.rating}
            setRatingFilter={(value: number) =>
              setFilter((prev) => ({ ...prev, rating: value }))
            }
            darkMode={darkMode}
          />
        </div>

        <div className="col-span-12 md:col-span-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filterProducts.map((item, index) => (
              <Cards
                key={index}
                image={item.image}
                description={item.description}
                price={item.price}
                title={item.title}
                rating={item.rating}
                darkMode={darkMode}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
