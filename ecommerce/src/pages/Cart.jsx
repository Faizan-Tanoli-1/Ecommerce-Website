import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";

import { FaMinus, FaPlus, FaTrash, FaShoppingBag } from "react-icons/fa";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/cartSlice";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);

  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // Empty Cart

  if (cartItems.length === 0) {
    return (
      <div
        className="
          min-h-[60vh]
          flex
          flex-col
          justify-center
          items-center
          gap-5
          px-5
          text-center
        "
      >
        <FaShoppingBag
          className="
            text-5xl
            sm:text-6xl
            text-gray-300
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
          Your cart is empty
        </h1>

        <Link
          to="/products"
          className="
            bg-blue-600
            text-white
            px-6
            py-3
            rounded-xl
            hover:bg-blue-700
            transition
          "
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div
      className="
        max-w-6xl
        mx-auto
        px-4
        sm:px-6
        lg:px-8
        py-8
        sm:py-10
      "
    >
      <h1
        className="
          text-2xl
          sm:text-3xl
          md:text-4xl
          font-bold
          mb-8
          text-gray-800
        "
      >
        Shopping Cart
      </h1>

      <div className="space-y-5">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="
              bg-white
              rounded-2xl
              border
              shadow-sm

              p-4
              sm:p-5

              flex
              flex-col
              md:flex-row

              justify-between
              gap-5

              hover:shadow-md
              transition
            "
          >
            {/* Product Info */}

            <div
              className="
                flex
                items-center
                gap-4
                min-w-0
              "
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="
                  w-20
                  h-20

                  sm:w-24
                  sm:h-24

                  rounded-xl
                  object-cover
                  flex-shrink-0
                "
              />

              <div
                className="
                  min-w-0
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

                <p className="text-gray-500 mt-1 text-sm sm:text-base">
                  Price: ${item.price}
                </p>

                <p
                  className="
                    text-blue-600
                    font-semibold
                    mt-1
                    text-sm
                    sm:text-base
                  "
                >
                  Subtotal: ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>

            {/* Controls */}

            <div
              className="
                flex
                flex-row
                md:flex-col

                items-center
                justify-between

                gap-4
              "
            >
              <div
                className="
                  flex
                  items-center
                  gap-3

                  bg-gray-100
                  rounded-xl
                  px-3
                  py-2
                "
              >
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  className="
                    w-9
                    h-9
                    rounded-lg
                    bg-white
                    hover:bg-gray-200
                    transition
                  "
                >
                  <FaMinus className="mx-auto text-sm" />
                </button>

                <span className="font-bold">{item.quantity}</span>

                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  className="
                    w-9
                    h-9
                    rounded-lg
                    bg-white
                    hover:bg-gray-200
                    transition
                  "
                >
                  <FaPlus className="mx-auto text-sm" />
                </button>
              </div>

              <button
                onClick={() => {
                  dispatch(removeFromCart(item.id));
                  toast.error("Removed from Cart");
                }}
                className="
                  flex
                  items-center
                  gap-2

                  bg-red-500
                  text-white

                  px-4
                  py-2

                  rounded-xl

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

      {/* Checkout */}

      <div
        className="
          mt-10

          bg-white

          rounded-2xl

          shadow

          border

          p-5
          sm:p-6

          flex
          flex-col
          md:flex-row

          justify-between
          items-center

          gap-5
        "
      >
        <h2
          className="
            text-xl
            sm:text-2xl
            font-bold
            text-gray-800
          "
        >
          Total: ${totalPrice.toFixed(2)}
        </h2>

        <Link
          to="/checkout"
          className="
            w-full
            md:w-auto

            text-center

            bg-green-600

            text-white

            px-7

            py-3

            rounded-xl

            font-semibold

            hover:bg-green-700

            transition
          "
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
};

export default Cart;
