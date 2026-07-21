import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div
        className="
          max-w-7xl
          mx-auto
          px-5
          sm:px-8
          lg:px-10
          py-10
          sm:py-12
        "
      >
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-8
            lg:gap-10
          "
        >
          {/* Brand */}

          <div>
            <h2
              className="
                text-2xl
                font-bold
                text-white
              "
            >
              MyShop
            </h2>

            <p
              className="
                mt-4
                text-sm
                leading-6
                max-w-sm
              "
            >
              Your one-stop destination for quality products at affordable
              prices. Shop confidently with fast delivery and secure payments.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3
              className="
                text-lg
                font-semibold
                text-white
                mb-4
              "
            >
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/"
                  className="
                    hover:text-white
                    transition
                  "
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/products"
                  className="
                    hover:text-white
                    transition
                  "
                >
                  Products
                </Link>
              </li>

              <li>
                <Link
                  to="/cart"
                  className="
                    hover:text-white
                    transition
                  "
                >
                  Cart
                </Link>
              </li>

              <li>
                <Link
                  to="/wishlist"
                  className="
                    hover:text-white
                    transition
                  "
                >
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}

          <div>
            <h3
              className="
                text-lg
                font-semibold
                text-white
                mb-4
              "
            >
              Customer Support
            </h3>

            <ul
              className="
                space-y-3
                text-sm
              "
            >
              <li className="break-all">Email: support@myshop.com</li>

              <li>Phone: +92 300 1234567</li>

              <li>Mon - Sat: 9AM - 8PM</li>
            </ul>
          </div>

          {/* Social */}

          <div>
            <h3
              className="
                text-lg
                font-semibold
                text-white
                mb-4
              "
            >
              Follow Us
            </h3>

            <div
              className="
                flex
                flex-wrap
                gap-4
                text-2xl
              "
            >
              <a
                href="#"
                className="
                  hover:text-blue-500
                  transition
                "
              >
                <FaFacebook />
              </a>

              <a
                href="#"
                className="
                  hover:text-pink-500
                  transition
                "
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="
                  hover:text-sky-400
                  transition
                "
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="
                  hover:text-white
                  transition
                "
              >
                <FaGithub />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div
          className="
            border-t
            border-gray-700
            mt-10
            pt-6
            text-center
            text-xs
            sm:text-sm
          "
        >
          © {new Date().getFullYear()} MyShop. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
