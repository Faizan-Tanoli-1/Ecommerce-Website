import { ClipLoader } from "react-spinners";

const Loader = () => {
  return (
    <div
      className="
        w-full
        min-h-[50vh]
        sm:min-h-[60vh]
        flex
        flex-col
        justify-center
        items-center
        gap-4
        px-5
      "
    >
      <ClipLoader
        size={window.innerWidth < 640 ? 45 : 60}
        speedMultiplier={1}
        aria-label="Loading"
      />

      <p
        className="
          text-gray-500
          text-base
          sm:text-lg
          font-medium
          text-center
        "
      >
        Loading products...
      </p>
    </div>
  );
};

export default Loader;
