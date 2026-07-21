const Pagination = ({ currentPage, totalPages, setCurrentPage }) => {
  return (
    <div
      className="
        w-full
        overflow-x-auto
        mt-10
        pb-2
      "
    >
      <div
        className="
          flex
          justify-center
          items-center
          gap-2
          min-w-max
          px-3
        "
      >
        {/* Previous */}

        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="
            px-3
            sm:px-5
            py-2
            rounded-lg
            border
            border-gray-300
            text-sm
            sm:text-base
            font-medium
            text-gray-700
            transition
            duration-200
            hover:bg-gray-100
            disabled:opacity-40
            disabled:cursor-not-allowed
          "
        >
          Previous
        </button>

        {/* Pages */}

        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`
              w-9
              h-9
              sm:w-10
              sm:h-10
              rounded-lg
              text-sm
              sm:text-base
              font-semibold
              transition
              duration-200

              ${
                currentPage === index + 1
                  ? "bg-blue-600 text-white shadow-md"
                  : "border border-gray-300 text-gray-700 hover:bg-gray-100"
              }
            `}
          >
            {index + 1}
          </button>
        ))}

        {/* Next */}

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="
            px-3
            sm:px-5
            py-2
            rounded-lg
            border
            border-gray-300
            text-sm
            sm:text-base
            font-medium
            text-gray-700
            transition
            duration-200
            hover:bg-gray-100
            disabled:opacity-40
            disabled:cursor-not-allowed
          "
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
