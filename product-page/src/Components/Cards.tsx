interface CardspropsType {
  image: string;
  description: string;
  price: string;
  title: string;
  rating: number;
  darkMode: boolean;
}

const Cards = ({ image, description, price, title, rating, darkMode }: CardspropsType) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div
      className={`flex flex-col w-full max-w-[280px] rounded-xl shadow-md border overflow-hidden transform transition duration-300 hover:scale-105 ${
        darkMode
          ? "bg-gray-800 text-white border-gray-700"
          : "bg-white text-gray-900 border-gray-200"
      }`}
    >
      <img src={image} alt={title} className="w-full h-60 object-cover" />
      <div className="flex flex-col flex-1 px-4 py-3">
        <h2 className="text-lg font-semibold">{title}</h2>
        <div className="flex pt-2">
          {stars.map((star) => (
            <svg
              key={star}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill={star <= rating ? "#fca400" : "#cacbcb"}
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
        <p className="pt-2 flex-1">{description}</p>
      </div>
      <div
        className={`flex justify-between items-center px-4 py-3 border-t ${
          darkMode ? "border-gray-700" : "border-gray-200"
        }`}
      >
        <span className="font-medium">{price}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6 text-gray-700 hover:text-yellow-500 transition-colors duration-200 cursor-pointer"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
          />
        </svg>
      </div>
    </div>
  );
};

export default Cards;
