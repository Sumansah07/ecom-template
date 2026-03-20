import Container from "./Container";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Dialog, DialogPanel } from "@headlessui/react";
import { HiOutlineMenu } from "react-icons/hi";
import { IoCloseOutline } from "react-icons/io5";
import { useState, useEffect } from "react";
import SearchInput from "./SearchInput";
import Title from "./ui/title";
import SocialLinks from "./SocialLinks";
import { IoMdCart } from "react-icons/io";
import { useSelector } from "react-redux";
import { FaUserAlt } from "react-icons/fa";
import { getData } from "../helpers";

export const headerNavigation = [
  {
    title: "Home",
    link: "/",
  },
  {
    title: "Shop",
    link: "/shop",
  },
  {
    title: "Orders",
    link: "/orders",
  },
];

const Header = () => {
  const location = useLocation();
  const { products, userInfo, orderCount, logoSettings } = useSelector(
    (state) => state.orebiReducer
  );
  let [isOpen, setIsOpen] = useState(false);
  const [navItems, setNavItems] = useState(headerNavigation);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getData("http://localhost:8000/api/category");
        if (response && response.success) {
          const dynamicCategories = response.categories
            .filter((cat) => cat.showOnNav)
            .slice(0, 4) // Limit to 4 to prevent jumbling
            .map((cat) => ({
              title: cat.name,
              link: `/shop?category=${encodeURIComponent(cat.name)}`,
            }));

          if (dynamicCategories.length > 0) {
            const newNav = [
              headerNavigation[0], // Home
              headerNavigation[1], // Shop
              ...dynamicCategories,
              headerNavigation[2], // Orders
            ];
            setNavItems(newNav);
          }
        }
      } catch (error) {
        console.error("Error fetching navigation categories:", error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="border-b border-gray-200 sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <Container className="py-4 lg:py-6 relative flex items-center justify-between">
        <Link to={"/"} className="flex-shrink-0">
          {logoSettings?.type === "image" && logoSettings?.imageUrl ? (
            <img
              src={logoSettings.imageUrl}
              alt="logo"
              className="h-10 md:h-12 w-auto object-contain"
            />
          ) : (
            <h1 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700">
              {logoSettings?.text || "ELARIC AI"}
            </h1>
          )}
        </Link>

        {/* Center Navigation */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden md:inline-flex items-center gap-4 lg:gap-x-6 text-sm uppercase font-medium text-gray-700 whitespace-nowrap z-10">
          {navItems.map((item) => (
            <NavLink
              key={item?.title}
              className={`hover:text-black hover:bg-gray-100 duration-300 relative group px-3 py-2 rounded-md transition-all ${location?.search.includes(item?.title) ||
                  location?.pathname === item?.link
                  ? "text-black font-semibold bg-gray-50"
                  : "text-gray-700"
                }`}
              to={item?.link}
              state={{ data: location.pathname.split("/")[1] }}
            >
              <div className="relative flex items-center">
                {item?.title}
                {item?.title === "Orders" && userInfo && orderCount > 0 && (
                  <span className="absolute -right-1 -top-2 w-4 h-4 rounded-full text-xs bg-red-500 text-white flex items-center justify-center font-medium animate-pulse">
                    {orderCount}
                  </span>
                )}
              </div>
            </NavLink>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4 lg:gap-x-6">
          <SearchInput />

          <Link
            to={"/cart"}
            className="hidden md:block text-2xl text-gray-700 hover:text-black relative transition-colors duration-300 p-2"
          >
            <IoMdCart />
            {products?.length > 0 && (
              <span className="absolute -right-1 -top-1 w-5 h-5 rounded-full text-xs bg-black text-white flex items-center justify-center font-medium animate-pulse">
                {products.length}
              </span>
            )}
          </Link>

          {userInfo ? (
            <Link
              to={"/profile"}
              className="hidden md:block text-sm text-gray-700 hover:text-black font-medium transition-colors duration-300 px-2 py-1 rounded-md hover:bg-gray-50"
            >
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-gray-200 rounded-full flex items-center justify-center">
                  <FaUserAlt className="text-xs text-gray-600" />
                </div>
                <span className="hidden lg:inline">{userInfo?.name}</span>
              </div>
            </Link>
          ) : (
            <Link
              to={"/signin"}
              className="hidden md:block text-xl text-gray-700 hover:text-black relative transition-colors duration-300 p-2"
            >
              <FaUserAlt />
            </Link>
          )}

          <button
            onClick={toggleMenu}
            className="text-2xl text-gray-700 hover:text-black duration-300 md:hidden p-2 hover:bg-gray-50 rounded-md transition-all"
          >
            <HiOutlineMenu />
          </button>
        </div>

        <Dialog
          open={isOpen}
          onClose={() => setIsOpen(false)}
          className="relative z-50 md:hidden"
        >
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300" />
          <div className="fixed inset-0 flex items-start justify-center pt-16 px-4">
            <DialogPanel className="w-full max-w-md bg-white rounded-2xl shadow-2xl transform transition-all duration-300 ease-out">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <Title className="text-xl font-bold text-gray-900">
                    Menu
                  </Title>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-2 hover:bg-gray-50 rounded-full"
                  >
                    <IoCloseOutline className="text-2xl" />
                  </button>
                </div>

                <div className="space-y-1">
                  {navItems.map((item) => (
                    <NavLink
                      key={item?.title}
                      to={item?.link}
                      onClick={() => setIsOpen(false)}
                      state={{ data: location.pathname.split("/")[1] }}
                      className={`block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-black transition-all duration-200 transform hover:translate-x-1 ${(location?.pathname === item?.link && !item.link.includes('category')) ||
                        (item.link.includes('category') && location.search.includes(item.title))
                        ? "bg-gray-100 text-black font-semibold"
                        : ""
                        }`}
                    >
                      <div className="flex items-center gap-3 justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-2 h-2 rounded-full transition-colors duration-200 ${(location?.pathname === item?.link && !item.link.includes('category')) ||
                              (item.link.includes('category') && location.search.includes(item.title))
                              ? "bg-black"
                              : "bg-gray-300"
                              }`}
                          />
                          {item?.title}
                        </div>
                        {item?.title === "Orders" &&
                          userInfo &&
                          orderCount > 0 && (
                            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                              {orderCount}
                            </span>
                          )}
                      </div>
                    </NavLink>
                  ))}

                  <Link
                    to={"/cart"}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-black transition-all duration-200 transform hover:translate-x-1"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-gray-300" />
                      <span>Cart</span>
                      {products?.length > 0 && (
                        <span className="ml-auto bg-black text-white text-xs px-2 py-1 rounded-full">
                          {products.length}
                        </span>
                      )}
                    </div>
                  </Link>

                  {userInfo ? (
                    <Link
                      to={"/profile"}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-black transition-all duration-200 transform hover:translate-x-1"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-gray-300" />
                        <span>Profile ({userInfo?.name})</span>
                      </div>
                    </Link>
                  ) : (
                    <Link
                      to={"/signin"}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-black transition-all duration-200 transform hover:translate-x-1"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-gray-300" />
                        Sign In
                      </div>
                    </Link>
                  )}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <SocialLinks />
                </div>
              </div>
            </DialogPanel>{" "}
          </div>
        </Dialog>
      </Container>
    </div>
  );
};

export default Header;
