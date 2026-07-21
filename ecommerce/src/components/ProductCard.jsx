import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { FaHeart, FaShoppingCart } from "react-icons/fa";

import { addToCart } from "../redux/cartSlice";
import { addToWishlist } from "../redux/wishlistSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div
      className="
        bg-white
        rounded-2xl
        overflow-hidden
        border
        border-gray-200
        shadow-sm
        hover:shadow-xl
        transition-all
        duration-300
        flex
        flex-col
        h-full
      "
    >
      {/* Image */}

      <div
        className="
          relative
          overflow-hidden
          aspect-square
          sm:aspect-[4/3]
        "
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="
            w-full
            h-full
            object-cover
            transition-transform
            duration-300
            hover:scale-105
          "
        />

        {/* Wishlist */}

        <button
          onClick={() => {
            dispatch(addToWishlist(product));
            toast.success("Added to Wishlist ❤️");
          }}
          className="
            absolute
            top-3
            right-3
            w-10
            h-10
            sm:w-11
            sm:h-11
            rounded-full
            bg-white
            text-pink-500
            flex
            items-center
            justify-center
            shadow-md
            hover:bg-pink-500
            hover:text-white
            transition
          "
          aria-label="Add to wishlist"
        >
          <FaHeart />
        </button>
      </div>

      {/* Content */}

      <div
        className="
          p-4
          sm:p-5
          flex
          flex-col
          flex-1
        "
      >
        <h2
          className="
            text-base
            sm:text-lg
            font-bold
            text-gray-800
            line-clamp-2
            min-h-[48px]
          "
        >
          {product.title}
        </h2>

        <p
          className="
            text-lg
            sm:text-xl
            font-semibold
            text-blue-600
            mt-3
          "
        >
          ${product.price}
        </p>

        {/* Details */}

        <Link
          to={`/products/${product.id}`}
          className="
            mt-5
            w-full
            text-center
            bg-blue-600
            text-white
            py-3
            rounded-xl
            text-sm
            sm:text-base
            font-medium
            hover:bg-blue-700
            transition
          "
        >
          View Details
        </Link>

        {/* Cart */}

        <button
          onClick={() => {
            dispatch(addToCart(product));
            toast.success("Added to Cart 🛒");
          }}
          className="
            mt-3
            w-full
            flex
            items-center
            justify-center
            gap-2
            bg-gray-900
            text-white
            py-3
            rounded-xl
            text-sm
            sm:text-base
            font-medium
            hover:bg-gray-700
            transition
          "
        >
          <FaShoppingCart />
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
