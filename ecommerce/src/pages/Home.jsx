import { Link } from "react-router-dom";
import { FaShippingFast, FaShieldAlt, FaHeadset } from "react-icons/fa";

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section
        className="
          min-h-[60vh]
          md:min-h-[70vh]
          flex
          items-center
          justify-center
          px-4
          sm:px-6
          bg-gradient-to-r
          from-blue-50
          to-white
        "
      >
        <div className="text-center max-w-4xl">
          <h1
            className="
              text-3xl
              sm:text-4xl
              md:text-6xl
              font-extrabold
              text-gray-900
              leading-tight
            "
          >
            Welcome to <span className="text-blue-600">MyShop</span>
          </h1>

          <p
            className="
              mt-4
              sm:mt-6
              text-base
              sm:text-lg
              md:text-xl
              text-gray-600
              max-w-2xl
              mx-auto
              leading-relaxed
            "
          >
            Discover quality products at the best prices. Shop easily with a
            fast and secure experience.
          </p>

          <Link
            to="/products"
            className="
              inline-flex
              items-center
              justify-center
              mt-6
              sm:mt-8
              bg-blue-600
              text-white
              px-6
              sm:px-8
              py-3
              rounded-xl
              font-semibold
              text-sm
              sm:text-base
              hover:bg-blue-700
              transition
              shadow-lg
            "
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section
        className="
          max-w-7xl
          mx-auto
          px-4
          sm:px-6
          py-10
          sm:py-16
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
          sm:gap-8
        "
      >
        {/* Feature Card */}
        <div
          className="
            bg-white
            rounded-2xl
            shadow
            p-5
            sm:p-6
            text-center
            hover:shadow-lg
            transition
          "
        >
          <FaShippingFast
            className="
              text-3xl
              sm:text-4xl
              text-blue-600
              mx-auto
            "
          />

          <h3 className="text-lg sm:text-xl font-bold mt-4">Fast Delivery</h3>

          <p className="text-sm sm:text-base text-gray-600 mt-2">
            Get your products delivered quickly.
          </p>
        </div>

        {/* Feature Card */}
        <div
          className="
            bg-white
            rounded-2xl
            shadow
            p-5
            sm:p-6
            text-center
            hover:shadow-lg
            transition
          "
        >
          <FaShieldAlt
            className="
              text-3xl
              sm:text-4xl
              text-green-600
              mx-auto
            "
          />

          <h3 className="text-lg sm:text-xl font-bold mt-4">Secure Shopping</h3>

          <p className="text-sm sm:text-base text-gray-600 mt-2">
            Safe and reliable shopping experience.
          </p>
        </div>

        {/* Feature Card */}
        <div
          className="
            bg-white
            rounded-2xl
            shadow
            p-5
            sm:p-6
            text-center
            hover:shadow-lg
            transition
            sm:col-span-2
            lg:col-span-1
          "
        >
          <FaHeadset
            className="
              text-3xl
              sm:text-4xl
              text-purple-600
              mx-auto
            "
          />

          <h3 className="text-lg sm:text-xl font-bold mt-4">
            Customer Support
          </h3>

          <p className="text-sm sm:text-base text-gray-600 mt-2">
            We are always here to help you.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
