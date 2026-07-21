import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../redux/wishlistSlice";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FaHeart, FaTrash } from "react-icons/fa";

const Wishlist = () => {
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const dispatch = useDispatch();

  if (wishlistItems.length === 0) {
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
          gap-5
          px-4
        "
      >
        <FaHeart
          className="
            text-5xl
            sm:text-6xl
            text-pink-300
          "
        />

        <h1
          className="
            text-2xl
            sm:text-3xl
            font-bold
            text-gray-700
          "
        >
          Wishlist is empty
        </h1>

        <Link
          to="/products"
          className="
            w-full
            sm:w-auto
            bg-blue-600
            text-white
            px-6
            py-3
            rounded-xl
            hover:bg-blue-700
            transition
          "
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div
      className="
        max-w-7xl
        mx-auto
        px-4
        sm:px-6
        lg:px-8
        py-8
        sm:py-10
      "
    >
      {/* Header */}

      <div className="mb-8">
        <h1
          className="
            text-3xl
            sm:text-4xl
            font-bold
            text-gray-900
            flex
            items-center
            gap-3
          "
        >
          <FaHeart className="text-pink-500" />
          Wishlist
        </h1>

        <p
          className="
            text-gray-500
            mt-2
            text-sm
            sm:text-base
          "
        >
          Your saved favorite products.
        </p>
      </div>

      {/* Wishlist Grid */}

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          gap-5
          sm:gap-6
        "
      >
        {wishlistItems.map((item) => (
          <div
            key={item.id}
            className="
              bg-white
              rounded-2xl
              border
              shadow-sm
              overflow-hidden
              hover:shadow-xl
              transition
              duration-300
            "
          >
            {/* Image */}

            <div className="relative">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="
                  w-full
                  h-48
                  sm:h-52
                  md:h-56
                  object-cover
                "
              />

              <div
                className="
                  absolute
                  top-3
                  right-3
                  bg-white
                  rounded-full
                  w-9
                  h-9
                  sm:w-10
                  sm:h-10
                  flex
                  items-center
                  justify-center
                  shadow
                "
              >
                <FaHeart className="text-pink-500" />
              </div>
            </div>

            {/* Content */}

            <div
              className="
                p-4
                sm:p-5
              "
            >
              <h2
                className="
                  font-bold
                  text-base
                  sm:text-lg
                  text-gray-800
                  truncate
                "
              >
                {item.title}
              </h2>

              <p
                className="
                  text-xl
                  font-semibold
                  text-blue-600
                  mt-3
                "
              >
                ${item.price}
              </p>

              <Link
                to={`/products/${item.id}`}
                className="
                  block
                  text-center
                  bg-blue-600
                  text-white
                  py-2.5
                  rounded-xl
                  mt-4
                  font-medium
                  hover:bg-blue-700
                  transition
                  text-sm
                  sm:text-base
                "
              >
                View Details
              </Link>

              <button
                onClick={() => {
                  dispatch(removeFromWishlist(item.id));
                  toast.error("Removed from Wishlist");
                }}
                className="
                  w-full
                  flex
                  justify-center
                  items-center
                  gap-2
                  bg-red-500
                  text-white
                  py-2.5
                  rounded-xl
                  mt-3
                  hover:bg-red-600
                  transition
                  text-sm
                  sm:text-base
                "
              >
                <FaTrash />
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
