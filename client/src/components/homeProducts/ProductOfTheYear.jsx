import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const ProductOfTheYear = () => {
  const settings = useSelector((state) => state.orebiReducer.productOfTheYear);

  const { image, link } = settings || {};

  return (
    <Link to={link} className="group block">
      <div className="w-full h-96 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500">
        <img
          src={image}
          alt="Product of the Year Banner"
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
      </div>
    </Link>
  );
};

export default ProductOfTheYear;
