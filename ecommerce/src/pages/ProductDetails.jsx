import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaShoppingCart, FaHeart } from "react-icons/fa";

import Loader from "../components/Loader";

import { addToCart } from "../redux/cartSlice";
import { addToWishlist } from "../redux/wishlistSlice";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `https://dummyjson.com/products/${id}`,
        );

        setProduct(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (!product) {
    return (
      <h1 className="text-center text-2xl sm:text-3xl mt-10">
        Product not found
      </h1>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div
        className="
          bg-white
          rounded-2xl
          sm:rounded-3xl
          shadow-lg
          border
          p-4
          sm:p-6
          md:p-10
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-6
          sm:gap-10
        "
      >
        {/* Product Image */}

        <div
          className="
            flex
            justify-center
            items-center
            bg-gray-50
            rounded-xl
            sm:rounded-2xl
            p-4
            sm:p-6
          "
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            className="
              w-full
              max-w-sm
              sm:max-w-md
              h-64
              sm:h-80
              md:h-96
              object-contain
              rounded-xl
              hover:scale-105
              transition
              duration-300
            "
          />
        </div>

        {/* Product Information */}

        <div className="flex flex-col justify-center">
          <h1
            className="
              text-2xl
              sm:text-3xl
              md:text-4xl
              font-bold
              text-gray-900
              break-words
            "
          >
            {product.title}
          </h1>

          <p
            className="
              mt-4
              sm:mt-5
              text-sm
              sm:text-base
              text-gray-600
              leading-6
              sm:leading-7
            "
          >
            {product.description}
          </p>

          <div className="mt-5 sm:mt-6 space-y-2 sm:space-y-3">
            <p
              className="
                text-2xl
                sm:text-3xl
                font-bold
                text-blue-600
              "
            >
              ${product.price}
            </p>

            <p className="text-sm sm:text-base text-gray-700">
              <span className="font-semibold">Category:</span>{" "}
              {product.category}
            </p>

            <p className="text-sm sm:text-base text-gray-700">
              <span className="font-semibold">Brand:</span> {product.brand}
            </p>
          </div>

          {/* Buttons */}

          <div
            className="
              flex
              flex-col
              sm:flex-row
              gap-3
              sm:gap-4
              mt-6
              sm:mt-8
            "
          >
            <button
              onClick={() => {
                dispatch(addToCart(product));
                toast.success("Added to Cart 🛒");
              }}
              className="
                w-full
                flex
                items-center
                justify-center
                gap-2
                bg-gray-900
                text-white
                px-6
                py-3
                rounded-xl
                font-semibold
                hover:bg-gray-700
                transition
              "
            >
              <FaShoppingCart />
              Add To Cart
            </button>

            <button
              onClick={() => {
                dispatch(addToWishlist(product));
                toast.success("Added to Wishlist ❤️");
              }}
              className="
                w-full
                flex
                items-center
                justify-center
                gap-2
                bg-pink-500
                text-white
                px-6
                py-3
                rounded-xl
                font-semibold
                hover:bg-pink-600
                transition
              "
            >
              <FaHeart />
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
