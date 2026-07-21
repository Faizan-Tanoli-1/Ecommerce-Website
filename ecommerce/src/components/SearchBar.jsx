import { FaSearch } from "react-icons/fa";

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="w-full">
      <div
        className="
          relative
          flex
          items-center
        "
      >
        {/* Search Icon */}

        <FaSearch
          className="
            absolute
            left-4
            text-gray-400
            text-sm
            sm:text-base
            pointer-events-none
          "
        />

        {/* Input */}

        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="
            w-full
            min-h-[48px]

            rounded-xl

            border
            border-gray-300

            bg-white

            py-3
            pl-11
            sm:pl-12
            pr-4

            text-sm
            sm:text-base

            text-gray-700

            shadow-sm

            outline-none

            transition-all
            duration-300

            placeholder:text-gray-400

            hover:border-blue-400

            focus:border-blue-500

            focus:ring-4
            focus:ring-blue-100
          "
        />
      </div>
    </div>
  );
};

export default SearchBar;
