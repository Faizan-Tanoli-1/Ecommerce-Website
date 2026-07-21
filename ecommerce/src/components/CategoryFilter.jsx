const CategoryFilter = ({ category, setCategory, categories }) => {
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
        Filter by Category
      </label>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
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

          transition
          duration-300

          hover:border-blue-500

          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-100

          appearance-none
        "
      >
        <option value="all">All Categories</option>

        {categories.map((item) => (
          <option key={item} value={item}>
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;
