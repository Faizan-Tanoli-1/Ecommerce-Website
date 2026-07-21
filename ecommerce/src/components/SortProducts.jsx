const SortProducts = ({ sortOption, setSortOption }) => {
  return (
    <div className="w-full">
      <label
        className="
          block
          text-sm
          font-semibold
          text-gray-700
          mb-2
        "
      >
        Sort Products
      </label>

      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="
          w-full

          min-h-[48px]

          rounded-xl

          border
          border-gray-300

          bg-white

          px-4
          py-3

          text-sm
          sm:text-base

          text-gray-700

          shadow-sm

          outline-none

          cursor-pointer

          transition-all
          duration-300

          hover:border-blue-500

          focus:border-blue-500

          focus:ring-4
          focus:ring-blue-100

          appearance-none
        "
      >
        <option value="">Default Sorting</option>

        <option value="low-high">Price: Low to High</option>

        <option value="high-low">Price: High to Low</option>

        <option value="a-z">Name: A-Z</option>

        <option value="z-a">Name: Z-A</option>
      </select>
    </div>
  );
};

export default SortProducts;
