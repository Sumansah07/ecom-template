import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import Title from "../ui/title";
import { getData } from "../../helpers";
import { config } from "../../../config";
import NextArrow from "../NextArrow";
import PreviousArrow from "../PreviousArrow";

const CategoryCarousel = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const settings = {
        infinite: categories.length > 6,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 1,
        nextArrow: <NextArrow />,
        prevArrow: <PreviousArrow />,
        responsive: [
            {
                breakpoint: 1025,
                settings: {
                    slidesToShow: Math.min(categories.length, 4),
                    slidesToScroll: 1,
                    infinite: categories.length > 4,
                },
            },
            {
                breakpoint: 769,
                settings: {
                    slidesToShow: Math.min(categories.length, 3),
                    slidesToScroll: 1,
                    infinite: categories.length > 3,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: Math.min(categories.length, 2),
                    slidesToScroll: 1,
                    infinite: categories.length > 2,
                },
            },
        ],
    };

    useEffect(() => {
        const fetchCategories = async () => {
            setLoading(true);
            try {
                const data = await getData(`${config?.baseUrl}/api/category`);
                setCategories(data?.categories || []);
            } catch (error) {
                console.error("Error fetching categories:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCategories();
    }, []);

    if (loading) {
        return (
            <div className="w-full py-10 bg-gray-50/30">
                <div className="flex flex-col items-center justify-center mb-8">
                    <Title className="text-3xl font-bold font-titleFont tracking-widest text-gray-900 uppercase">
                        Shop by Category
                    </Title>
                </div>
                <div className="max-w-screen-xl mx-auto px-4">
                    <div className="flex justify-around gap-4">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="flex flex-col items-center gap-3 animate-pulse">
                                <div className="w-24 h-24 md:w-40 md:h-40 rounded-full bg-gray-200"></div>
                                <div className="h-4 w-20 bg-gray-200 rounded"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (categories.length === 0) return null;

    return (
        <div className="w-full py-12 bg-[#fafafa]">
            <div className="flex flex-col items-center justify-center mb-12">
                <Title className="text-2xl md:text-3xl font-medium font-titleFont tracking-[0.2em] text-gray-800 uppercase">
                    Shop by Category
                </Title>
            </div>

            <div className="max-w-screen-xl mx-auto px-4 relative category-slider">
                {categories.length > 6 ? (
                    <Slider {...settings}>
                        {categories.map((category) => (
                            <div
                                key={category?._id}
                                className="px-2 md:px-4 outline-none cursor-pointer group"
                                onClick={() => navigate(`/shop?category=${encodeURIComponent(category.name)}`)}
                            >
                                <div className="flex flex-col items-center gap-5">
                                    <div className="w-28 h-28 md:w-44 md:h-44 rounded-full overflow-hidden border border-gray-100 shadow-sm group-hover:shadow-md transition-all duration-500 transform group-hover:scale-[1.03]">
                                        <img
                                            src={category?.image || "https://via.placeholder.com/400x400?text=" + category.name}
                                            alt={category?.name}
                                            className="w-full h-full object-cover transition-all duration-500"
                                        />
                                    </div>
                                    <p className="text-sm md:text-base font-medium font-titleFont text-gray-700 group-hover:text-black transition-colors tracking-wide">
                                        {category?.name}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </Slider>
                ) : (
                    <div className="flex flex-wrap justify-center gap-6 md:gap-12">
                        {categories.map((category) => (
                            <div
                                key={category?._id}
                                className="outline-none cursor-pointer group"
                                onClick={() => navigate(`/shop?category=${encodeURIComponent(category.name)}`)}
                            >
                                <div className="flex flex-col items-center gap-5 w-28 md:w-44">
                                    <div className="w-28 h-28 md:w-44 md:h-44 rounded-full overflow-hidden border border-gray-100 shadow-sm group-hover:shadow-md transition-all duration-500 transform group-hover:scale-[1.03]">
                                        <img
                                            src={category?.image || "https://via.placeholder.com/400x400?text=" + category.name}
                                            alt={category?.name}
                                            className="w-full h-full object-cover transition-all duration-500"
                                        />
                                    </div>
                                    <p className="text-sm md:text-base font-medium font-titleFont text-gray-700 group-hover:text-black transition-colors tracking-wide text-center">
                                        {category?.name}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CategoryCarousel;
