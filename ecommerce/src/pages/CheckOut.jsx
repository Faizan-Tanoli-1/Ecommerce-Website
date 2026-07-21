import { useSelector } from "react-redux";
import { FaLock } from "react-icons/fa";

const Checkout = () => {
  const cartItems = useSelector((state) => state.cart.items);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex justify-center items-center">
        <h1 className="text-3xl font-bold text-gray-700">Your cart is empty</h1>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-gray-800 mb-10">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Customer Information */}
        <div
          className="
            bg-white
            rounded-2xl
            shadow
            border
            p-6
          "
        >
          <h2 className="text-2xl font-bold mb-6">Customer Information</h2>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Full Name"
              className="
                w-full
                border
                rounded-xl
                px-4
                py-3
                outline-none
                focus:ring-4
                focus:ring-blue-100
                focus:border-blue-500
              "
            />

            <input
              type="email"
              placeholder="Email Address"
              className="
                w-full
                border
                rounded-xl
                px-4
                py-3
                outline-none
                focus:ring-4
                focus:ring-blue-100
                focus:border-blue-500
              "
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="
                w-full
                border
                rounded-xl
                px-4
                py-3
                outline-none
                focus:ring-4
                focus:ring-blue-100
                focus:border-blue-500
              "
            />

            <textarea
              rows="4"
              placeholder="Shipping Address"
              className="
                w-full
                border
                rounded-xl
                px-4
                py-3
                outline-none
                resize-none
                focus:ring-4
                focus:ring-blue-100
                focus:border-blue-500
              "
            />

            <button
              type="submit"
              className="
                w-full
                flex
                justify-center
                items-center
                gap-2
                bg-gray-900
                text-white
                py-3
                rounded-xl
                font-semibold
                hover:bg-gray-700
                transition
              "
            >
              <FaLock />
              Place Order
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div
          className="
            bg-white
            rounded-2xl
            shadow
            border
            p-6
            h-fit
          "
        >
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

          <div className="space-y-5">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="
                  flex
                  items-center
                  justify-between
                  border-b
                  pb-4
                  gap-4
                "
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="
                      w-16
                      h-16
                      rounded-lg
                      object-cover
                    "
                  />

                  <div>
                    <h3 className="font-semibold line-clamp-1">{item.title}</h3>

                    <p className="text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>

                <p className="font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t mt-6 pt-5">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Total</h2>

              <h2 className="text-2xl font-bold text-blue-600">
                ${totalPrice.toFixed(2)}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
