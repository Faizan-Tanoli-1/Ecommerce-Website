import { Link } from "react-router-dom";
import { FaExclamationTriangle } from "react-icons/fa";

const NotFound = () => {
  return (
    <div
      className="
        min-h-[60vh]
        sm:min-h-[70vh]
        flex
        flex-col
        justify-center
        items-center
        text-center
        px-4
        sm:px-6
      "
    >
      <FaExclamationTriangle
        className="
          text-5xl
          sm:text-6xl
          md:text-7xl
          text-yellow-500
          mb-5
          sm:mb-6
        "
      />

      <h1
        className="
          text-5xl
          sm:text-6xl
          md:text-8xl
          font-extrabold
          text-gray-800
        "
      >
        404
      </h1>

      <h2
        className="
          text-xl
          sm:text-2xl
          md:text-3xl
          font-bold
          mt-3
          sm:mt-4
          text-gray-700
        "
      >
        Page Not Found
      </h2>

      <p
        className="
          text-sm
          sm:text-base
          text-gray-500
          mt-3
          max-w-sm
          sm:max-w-md
          leading-relaxed
        "
      >
        Sorry, the page you are looking for does not exist or has been moved.
      </p>

      <Link
        to="/"
        className="
          mt-6
          sm:mt-8
          w-full
          sm:w-auto
          bg-blue-600
          text-white
          px-8
          py-3
          rounded-xl
          font-semibold
          text-sm
          sm:text-base
          hover:bg-blue-700
          transition
          shadow-md
        "
      >
        Back To Home
      </Link>
    </div>
  );
};

export default NotFound;
