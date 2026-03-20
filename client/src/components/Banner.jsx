import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import axios from "axios";
import {
  bannerImgOne,
  bannerImgThree,
  bannerImgTwo,
} from "../assets/images/index";
import "slick-carousel/slick/slick.css";
import { motion } from "framer-motion";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { serverUrl } from "../../config";

const Banner = () => {
  const navigate = useNavigate();
  const [dotActive, setDocActive] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [bannerData, setBannerData] = useState([]);
  const sliderRef = useRef(null);

  const fetchBanners = async () => {
    try {
      const response = await axios.get(`${serverUrl}/api/settings/get?key=banner_settings`);
      if (response.data.success && response.data.settings && response.data.settings.value.length > 0) {
        setBannerData(response.data.settings.value);
      } else {
        // Fallback to default banners
        setBannerData([
          { title: "Premium Collection", image: bannerImgOne },
          { title: "Household Chairs", image: bannerImgTwo },
          { title: "Lighting Excellence", image: bannerImgThree },
        ]);
      }
    } catch (error) {
      console.error("Error fetching banners:", error);
      setBannerData([
        { title: "Premium Collection", image: bannerImgOne },
        { title: "Household Chairs", image: bannerImgTwo },
        { title: "Lighting Excellence", image: bannerImgThree },
      ]);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    cssEase: "linear",
    beforeChange: (prev, next) => {
      setDocActive(next);
    },
    appendDots: (dots) => (
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <ul className="flex items-center gap-3">{dots}</ul>
      </div>
    ),
    customPaging: (i) => (
      <div
        className={`cursor-pointer transition-all duration-300 ${i === dotActive
          ? "w-8 h-2 bg-gray-800 rounded-full"
          : "w-2 h-2 bg-gray-600/50 rounded-full hover:bg-gray-600/75"
          }`}
      />
    ),
    responsive: [
      {
        breakpoint: 768,
        settings: {
          fade: false,
          appendDots: (dots) => (
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
              <ul className="flex items-center gap-2">{dots}</ul>
            </div>
          ),
          customPaging: (i) => (
            <div
              className={`cursor-pointer transition-all duration-300 ${i === dotActive
                ? "w-6 h-1.5 bg-gray-800 rounded-full"
                : "w-1.5 h-1.5 bg-gray-600/50 rounded-full hover:bg-gray-600/75"
                }`}
            />
          ),
        },
      },
    ],
  };

  return (
    <div
      className="w-full h-[85vh] min-h-[600px] max-h-[850px] relative overflow-hidden group bg-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Slider ref={sliderRef} {...settings}>
        {bannerData?.map((item, index) => {
          const mType = item.mediaType || "image";
          return (
            <div
              key={index}
              className="relative h-[85vh] min-h-[600px] max-h-[850px] cursor-pointer overflow-hidden"
              onClick={() => navigate("/shop")}
            >
              <motion.div
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="w-full h-full relative"
              >
                {/* Image layer */}
                {(mType === "image" || mType === "both") && item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                )}

                {/* Video layer */}
                {(mType === "video" || mType === "both") && item.video && (
                  <video
                    src={item.video}
                    className={`w-full h-full object-cover ${mType === "both"
                        ? "absolute inset-0 opacity-75 mix-blend-multiply"
                        : ""
                      }`}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                  />
                )}

                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
              </motion.div>
            </div>
          );
        })}
      </Slider>

      <div
        className={`absolute inset-y-0 left-0 flex items-center z-20 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"
          }`}
      >
        <button
          onClick={() => sliderRef.current?.slickPrev()}
          className="ml-4 p-3 bg-gray-800/80 backdrop-blur-sm text-white hover:bg-gray-900 transition-all duration-200 rounded-full group shadow-lg"
          aria-label="Previous slide"
        >
          <HiChevronLeft className="w-6 h-6 transition-transform duration-200 group-hover:scale-110" />
        </button>
      </div>

      <div
        className={`absolute inset-y-0 right-0 flex items-center z-20 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"
          }`}
      >
        <button
          onClick={() => sliderRef.current?.slickNext()}
          className="mr-4 p-3 bg-gray-800/80 backdrop-blur-sm text-white hover:bg-gray-900 transition-all duration-200 rounded-full group shadow-lg"
          aria-label="Next slide"
        >
          <HiChevronRight className="w-6 h-6 transition-transform duration-200 group-hover:scale-110" />
        </button>
      </div>
    </div>
  );
};

export default Banner;
