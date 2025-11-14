interface RatingPropsType {
  ratingFilter: number;
  setRatingFilter: (value: number) => void;
  darkMode?: boolean;
}

const RatingFilter = ({ ratingFilter, setRatingFilter, darkMode }: RatingPropsType) => {
  console.log(ratingFilter);
  
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className={`border shadow-sm m-4 px-6 py-6 rounded-xl ${darkMode ? "bg-gray-900 border-gray-600 text-white" : "bg-white border-gray-200 text-gray-900"}`}>
      <h2 className="text-lg font-semibold mb-4">Filter by Rating</h2>

      <div className="flex flex-col gap-3">
        {[5, 4, 3, 2, 1].map((rating) => (
          <div
            key={rating}
            onClick={() => setRatingFilter(rating)}
            className={`flex items-center gap-1 cursor-pointer rounded-md transition duration-200 ${darkMode ? "hover:bg-gray-700" : "hover:bg-yellow-50"} p-1`}
          >
            <div className="flex gap-1">
              {stars.map((star) => (
                <svg
                  key={star}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill={star <= rating ? "#fca400" : darkMode ? "#555" : "#c6c7ca"}
                  stroke="currentColor"
                  className="w-5 h-5 transition-colors duration-200"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                  />
                </svg>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RatingFilter;
