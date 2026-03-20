import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userInfo: null,
  products: [],
  orderCount: 0,
  logoSettings: {
    type: "text",
    text: "ELARIC AI",
    imageUrl: ""
  },
  productOfTheYear: {
    title: "Product of The Year",
    description: "Discover our most innovative and popular product that has captured hearts worldwide. Experience excellence in every detail.",
    buttonText: "Shop Now",
    link: "/shop",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop"
  },
  siteSettings: {
    name: "ELARIC AI",
    description: "Modern e-commerce platform",
    faviconUrl: ""
  },
  footerSettings: {
    description: "Discover premium quality products with exceptional service. Your trusted shopping destination for modern lifestyle essentials.",
    showStayUpdated: false,
    quickLinks: [
      { label: "About Us", url: "/about", visible: true },
      { label: "Shop", url: "/shop", visible: true },
      { label: "Contact", url: "/contact", visible: true },
      { label: "Blog", url: "/blog", visible: true },
      { label: "FAQ", url: "/faq", visible: true }
    ],
    categories: [
      { label: "Electronics", url: "/shop?category=Electronics", visible: true },
      { label: "Fashion", url: "/shop?category=Fashion", visible: true },
      { label: "Home & Garden", url: "/shop?category=Home+%26+Garden", visible: true },
      { label: "Sports", url: "/shop?category=Sports", visible: true },
      { label: "Beauty", url: "/shop?category=Beauty", visible: true }
    ],
    socialLinks: [
      { platform: "facebook", url: "https://facebook.com", visible: true },
      { platform: "instagram", url: "https://instagram.com", visible: true },
      { platform: "twitter", url: "https://twitter.com", visible: true },
      { platform: "youtube", url: "https://youtube.com", visible: false },
      { platform: "linkedin", url: "https://linkedin.com", visible: false },
      { platform: "github", url: "https://github.com", visible: false }
    ]
  }
};

export const orebiSlice = createSlice({
  name: "orebi",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = state.products.find(
        (item) => item._id === action.payload._id
      );
      if (item) {
        item.quantity = (item.quantity || 0) + (action.payload.quantity || 1);
      } else {
        state.products.push({
          ...action.payload,
          quantity: action.payload.quantity || 1,
        });
      }
    },
    increaseQuantity: (state, action) => {
      const item = state.products.find((item) => item._id === action.payload);

      if (item) {
        item.quantity = (item.quantity || 0) + 1;
      }
    },
    decreaseQuantity: (state, action) => {
      const item = state.products.find((item) => item._id === action.payload);

      if (item) {
        const currentQuantity = item.quantity || 1;
        if (currentQuantity === 1) {
          item.quantity = 1;
        } else {
          item.quantity = currentQuantity - 1;
        }
      }
    },
    deleteItem: (state, action) => {
      state.products = state.products.filter(
        (item) => item._id !== action.payload
      );
    },
    resetCart: (state) => {
      state.products = [];
    },
    addUser: (state, action) => {
      state.userInfo = action.payload;
    },
    removeUser: (state) => {
      state.userInfo = null;
    },
    setOrderCount: (state, action) => {
      state.orderCount = action.payload;
    },
    resetOrderCount: (state) => {
      state.orderCount = 0;
    },
    setLogoSettings: (state, action) => {
      state.logoSettings = action.payload;
    },
    setProductOfTheYear: (state, action) => {
      state.productOfTheYear = action.payload;
    },
    setSiteSettings: (state, action) => {
      state.siteSettings = action.payload;
    },
    setFooterSettings: (state, action) => {
      state.footerSettings = action.payload;
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  deleteItem,
  resetCart,
  addUser,
  removeUser,
  setOrderCount,
  resetOrderCount,
  setLogoSettings,
  setProductOfTheYear,
  setSiteSettings,
  setFooterSettings,
} = orebiSlice.actions;
export default orebiSlice.reducer;
