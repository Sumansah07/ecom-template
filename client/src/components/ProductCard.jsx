import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import AddToCartButton from "./AddToCartButton";
import PriceContainer from "./PriceContainer";

const ProductCard = ({ item, viewMode = "grid", className = "" }) => {
  const navigate = useNavigate();

  const handleProductDetails = () => {
    navigate(`/product/${item?._id}`, {
      state: {
        item: item,
      },
    });
  };

  if (viewMode === "list") {
    return (
      <div
        onClick={handleProductDetails}
        className={`w-full bg-white border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 rounded-lg overflow-hidden cursor-pointer ${className}`}
      >
        <div className="flex">
          {/* Image Container */}
          <div className="w-48 h-48 flex-shrink-0 relative overflow-hidden bg-gray-50">
            <div className="w-full h-full overflow-hidden bg-white">
              <img
                className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                src={item?.images?.[0] || item?.image}
                alt={item?.name}
              />
            </div>

            {/* Sale Badge */}
            {item?.offer && (
              <div className="absolute top-3 left-3">
                {item?.discountedPercentage > 0 ? (
                  <span className="bg-black text-white text-xs font-medium px-2 py-1 uppercase tracking-wide">
                    -{item.discountedPercentage}%
                  </span>
                ) : (
                  <span className="bg-red-600 text-white text-xs font-medium px-2 py-1 uppercase tracking-wide">
                    Sale
                  </span>
                )}
              </div>
            )}

            {/* Badge for new items */}
            {item?.badge && (
              <div className="absolute top-3 right-3">
                <span className="bg-green-600 text-white text-xs font-medium px-2 py-1 uppercase tracking-wide">
                  New
                </span>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex-1 p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold text-gray-900 uppercase tracking-wide flex-1 mr-4">
                  {item?.name}
                </h3>
                <div className="text-right">
                  <PriceContainer item={item} />
                </div>
              </div>

              {item?.brand && (
                <p className="text-sm text-gray-600 mb-2">
                  Brand: {item.brand}
                </p>
              )}

              {item?.category && (
                <p className="text-sm text-gray-600 mb-3">
                  Category: {item.category}
                </p>
              )}

              {item?.description && (
                <p className="text-gray-700 text-sm line-clamp-3 mb-4">
                  {item.description}
                </p>
              )}
            </div>

            {/* Add to Cart Button */}
            <div className="flex justify-end">
              <AddToCartButton item={item} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid view (default)
  return (
    <div
      onClick={handleProductDetails}
      className={`w-full relative group bg-white border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 ease-out cursor-pointer ${className}`}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-50">
        <div className="w-full aspect-[4/5] overflow-hidden bg-white">
          <img
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            src={item?.images?.[0] || item?.image}
            alt={item?.name}
          />
        </div>

        {/* Sale Badge */}
        {item?.offer && (
          <div className="absolute top-3 left-3">
            {item?.discountedPercentage > 0 ? (
              <span className="bg-black text-white text-xs font-medium px-2 py-1 uppercase tracking-wide">
                -{item.discountedPercentage}%
              </span>
            ) : (
              <span className="bg-red-600 text-white text-xs font-medium px-2 py-1 uppercase tracking-wide">
                Sale
              </span>
            )}
          </div>
        )}

        {/* Badge for new items */}
        {item?.badge && (
          <div className="absolute top-3 right-3">
            <span className="bg-green-600 text-white text-xs font-medium px-2 py-1 uppercase tracking-wide">
              New
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="pt-4 pb-4 px-4 text-center">
        <h3 className="text-sm font-medium text-gray-900 uppercase tracking-wide mb-2 transition-colors duration-200">
          {item?.name}
        </h3>

        {/* Price */}
        <div className="mb-3">
          <PriceContainer item={item} />
        </div>

        {/* Add to Cart Button */}
        <div className="opacity-100 group-hover:opacity-100 transition-opacity duration-300">
          <AddToCartButton item={item} />
        </div>
      </div>
    </div>
  );
};

ProductCard.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.string,
    name: PropTypes.string,
    image: PropTypes.string,
    images: PropTypes.arrayOf(PropTypes.string),
    offer: PropTypes.bool,
    badge: PropTypes.bool,
    discountedPercentage: PropTypes.number,
    brand: PropTypes.string,
    category: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
  viewMode: PropTypes.oneOf(["grid", "list"]),
  className: PropTypes.string,
};

export default ProductCard;
