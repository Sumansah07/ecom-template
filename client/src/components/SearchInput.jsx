import { useEffect, useRef, useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import { getData } from "../helpers";

const SearchInput = () => {
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!search.trim()) {
      setFilteredProducts([]);
      return;
    }

    const endpoint = `http://localhost:8000/api/products?_search=${search}`;

    try {
      setLoading(true);
      const getProducts = async () => {
        const data = await getData(endpoint);
        setFilteredProducts(data?.products || []);
      };
      getProducts();
    } catch (error) {
      console.log("error", error);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearch(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={searchRef} className="relative">
      <button
        onClick={() => setShowSearch(!showSearch)}
        className="text-2xl text-gray-700 hover:text-black duration-300 p-2"
      >
        <CiSearch />
      </button>

      {showSearch && (
        <div className="absolute right-0 top-12 w-[300px] md:w-[400px] bg-white shadow-xl rounded-xl border border-gray-100 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="relative h-10 w-full mb-2">
            <CiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="text"
              autoFocus
              placeholder="Search products..."
              onChange={(e) => setSearch(e.target.value)}
              value={search}
              className="w-full h-full border border-gray-200 rounded-full outline-none pl-10 pr-10 text-gray-900 placeholder-gray-500 focus:border-gray-400 focus:ring-2 focus:ring-gray-100 transition-all duration-200 bg-gray-50 focus:bg-white"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <IoCloseOutline className="text-xl" />
              </button>
            )}
          </div>

          {isLoading ? (
            <div className="p-6 text-center">
              <div className="inline-flex items-center gap-2 text-gray-600">
                <div className="w-4 h-4 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin"></div>
                <span>Searching...</span>
              </div>
            </div>
          ) : (
            <>
              {filteredProducts?.length > 0 ? (
                <div className="max-h-80 overflow-y-auto">
                  <div className="py-2 border-b border-gray-100 mb-2">
                    <p className="text-xs text-gray-500 font-medium px-2">
                      {filteredProducts.length} product
                      {filteredProducts.length !== 1 ? "s" : ""} found
                    </p>
                  </div>
                  {filteredProducts?.map((item, index) => (
                    <div
                      key={index}
                      onClick={() => {
                        setSearch("");
                        setShowSearch(false);
                        navigate(`/product/${item?._id}`, {
                          state: {
                            item: item,
                          },
                        });
                      }}
                      className="flex items-center gap-3 px-2 py-2 hover:bg-gray-50 cursor-pointer transition-colors duration-150 rounded-lg group"
                    >
                      <div className="w-10 h-10 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                        {item?.images?.[0] || item?.image ? (
                          <img
                            src={item?.images?.[0] || item?.image}
                            alt={item?.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <CiSearch className="text-gray-400" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 truncate group-hover:text-black">
                          {item?.name}
                        </h4>
                        {item?.price && (
                          <p className="text-xs text-gray-500">${item.price}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                search && (
                  <div className="p-4 text-center">
                    <p className="text-sm text-gray-500">
                      No products match &ldquo;{search}&rdquo;
                    </p>
                  </div>
                )
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchInput;
