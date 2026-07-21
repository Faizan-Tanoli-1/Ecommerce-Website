import { useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaBars, FaTimes } from "react-icons/fa";

import { useSelector } from "react-redux";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const cartItems = useSelector((state) => state.cart.items);

  const wishlistItems = useSelector((state) => state.wishlist.items);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div
        className="
          max-w-7xl
          mx-auto
          px-4
          sm:px-6
          lg:px-8
          py-4
          flex
          items-center
          justify-between
        "
      >
        {/* Logo */}

        <Link
          to="/"
          className="
            text-2xl
            sm:text-3xl
            font-bold
            text-gray-800
          "
        >
          MyShop
        </Link>

        {/* Desktop Menu */}

        <div
          className="
            hidden
            md:flex
            items-center
            gap-6
          "
        >
          <Link
            to="/"
            className="
              text-gray-600
              hover:text-black
              transition
            "
          >
            Home
          </Link>

          <Link
            to="/products"
            className="
              text-gray-600
              hover:text-black
              transition
            "
          >
            Products
          </Link>

          <Link
            to="/wishlist"
            className="
              flex
              items-center
              gap-2
              text-gray-600
              hover:text-black
            "
          >
            <FaHeart className="text-pink-500" />
            Wishlist ({wishlistItems.length})
          </Link>

          <Link
            to="/cart"
            className="
              flex
              items-center
              gap-2
              text-gray-600
              hover:text-black
            "
          >
            <FaShoppingCart />
            Cart ({cartItems.length})
          </Link>
        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="
            md:hidden
            text-2xl
            text-gray-700
            focus:outline-none
          "
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown */}

      {menuOpen && (
        <div
          className="
              md:hidden
              border-t
              bg-white
              shadow-lg
              px-5
              py-5
              space-y-5
            "
        >
          <Link
            onClick={closeMenu}
            to="/"
            className="
                block
                text-gray-700
                hover:text-black
              "
          >
            Home
          </Link>

          <Link
            onClick={closeMenu}
            to="/products"
            className="
                block
                text-gray-700
                hover:text-black
              "
          >
            Products
          </Link>

          <Link
            onClick={closeMenu}
            to="/wishlist"
            className="
                flex
                items-center
                gap-3
                text-gray-700
              "
          >
            <FaHeart className="text-pink-500" />
            Wishlist ({wishlistItems.length})
          </Link>

          <Link
            onClick={closeMenu}
            to="/cart"
            className="
                flex
                items-center
                gap-3
                text-gray-700
              "
          >
            <FaShoppingCart />
            Cart ({cartItems.length})
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
