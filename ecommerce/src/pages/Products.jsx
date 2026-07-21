import { useEffect, useState } from "react";
import { getProducts } from "../services/api";

import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import SortProducts from "../components/SortProducts";
import Loader from "../components/Loader";
import Pagination from "../components/Pagination";

const Products = () => {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const [sortOption, setSortOption] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 8;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, category, sortOption]);

  const categories = [...new Set(products.map((product) => product.category))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory = category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortOption) {
      case "low-high":
        return a.price - b.price;

      case "high-low":
        return b.price - a.price;

      case "a-z":
        return a.title.localeCompare(b.title);

      case "z-a":
        return b.title.localeCompare(a.title);

      default:
        return 0;
    }
  });

  const indexOfLastProduct = currentPage * productsPerPage;

  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const currentProducts = sortedProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct,
  );

  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <h1
        className="
        text-center
        text-red-500
        mt-10
        px-4
        text-lg
        sm:text-xl
      "
      >
        {error}
      </h1>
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
            md:text-5xl
            font-bold
            text-gray-900
          "
        >
          Explore Products
        </h1>

        <p
          className="
            text-gray-500
            mt-3
            text-sm
            sm:text-base
          "
        >
          Find the best products according to your needs.
        </p>
      </div>

      {/* Filters */}

      <div
        className="
          bg-white
          rounded-2xl
          shadow-sm
          border
          p-4
          sm:p-6
          mb-8
          grid
          grid-cols-1
          md:grid-cols-3
          gap-4
          sm:gap-6
        "
      >
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <CategoryFilter
          category={category}
          setCategory={setCategory}
          categories={categories}
        />

        <SortProducts sortOption={sortOption} setSortOption={setSortOption} />
      </div>

      {/* Product Count */}

      <div className="mb-6">
        <p
          className="
            text-gray-600
            text-sm
            sm:text-base
          "
        >
          Showing{" "}
          <span className="font-bold text-gray-900">
            {sortedProducts.length}
          </span>{" "}
          products
        </p>
      </div>

      {/* Product Grid */}

      <div
        className="
          grid
          grid-cols-1
          xs:grid-cols-2
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          gap-5
          sm:gap-6
        "
      >
        {currentProducts.length > 0 ? (
          currentProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div
            className="
              col-span-full
              text-center
              py-12
              sm:py-16
            "
          >
            <h2
              className="
                text-xl
                sm:text-2xl
                font-bold
                text-gray-700
              "
            >
              No Products Found
            </h2>

            <p
              className="
                text-gray-500
                mt-2
                text-sm
                sm:text-base
              "
            >
              Try changing your search or filters.
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      )}
    </div>
  );
};

export default Products;
