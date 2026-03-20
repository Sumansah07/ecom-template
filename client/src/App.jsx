import { useEffect, useCallback } from "react";
import Banner from "./components/Banner";
import Container from "./components/Container";
import BestSellers from "./components/homeProducts/BestSellers";
import NewArrivals from "./components/homeProducts/NewArrivals";
import ProductOfTheYear from "./components/homeProducts/ProductOfTheYear";
import SpecialOffers from "./components/homeProducts/SpecialOffers";
import CategoryCarousel from "./components/homeProducts/CategoryCarousel";
import { jwtDecode } from "jwt-decode";
import { useDispatch } from "react-redux";
import {
  addUser,
  removeUser,
  setOrderCount,
  resetOrderCount,
  setLogoSettings,
  setProductOfTheYear,
  setSiteSettings,
  setFooterSettings,
} from "./redux/orebiSlice";
import { serverUrl } from "../config";

function App() {
  const token = localStorage.getItem("token");
  const dispatch = useDispatch();

  // Function to fetch user orders and update count
  const fetchUserOrderCount = useCallback(
    async (token) => {
      try {
        const response = await fetch(`${serverUrl}/api/order/my-orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        if (data.success) {
          dispatch(setOrderCount(data.orders.length));
        }
      } catch (error) {
        console.error("Error fetching order count:", error);
        // Don't show error to user as this is not critical
      }
    },
    [dispatch]
  );

  // Function to fetch logo settings
  const fetchLogoSettings = useCallback(async () => {
    try {
      const response = await fetch(`${serverUrl}/api/settings/get?key=logo_settings`);
      const data = await response.json();
      if (data.success && data.settings) {
        dispatch(setLogoSettings(data.settings.value));
      }
    } catch (error) {
      console.error("Error fetching logo settings:", error);
    }
  }, [dispatch]);

  // Function to fetch product of the year settings
  const fetchProductOfTheYear = useCallback(async () => {
    try {
      const response = await fetch(`${serverUrl}/api/settings/get?key=product_of_the_year`);
      const data = await response.json();
      if (data.success && data.settings) {
        dispatch(setProductOfTheYear(data.settings.value));
      }
    } catch (error) {
      console.error("Error fetching product of the year settings:", error);
    }
  }, [dispatch]);

  // Function to fetch site settings
  const fetchSiteSettings = useCallback(async () => {
    try {
      const response = await fetch(`${serverUrl}/api/settings/get?key=site_settings`);
      const data = await response.json();
      if (data.success && data.settings) {
        dispatch(setSiteSettings(data.settings.value));
        // Update title and favicon
        if (data.settings.value.name) {
          document.title = data.settings.value.name;
        }
        if (data.settings.value.description) {
          let meta = document.querySelector('meta[name="description"]');
          if (!meta) {
            meta = document.createElement('meta');
            meta.name = 'description';
            document.getElementsByTagName('head')[0].appendChild(meta);
          }
          meta.content = data.settings.value.description;
        }
        if (data.settings.value.faviconUrl) {
          let link = document.querySelector("link[rel~='icon']");
          if (!link) {
            link = document.createElement('link');
            link.rel = 'icon';
            document.getElementsByTagName('head')[0].appendChild(link);
          }
          link.href = data.settings.value.faviconUrl;
        }
      }
    } catch (error) {
      console.error("Error fetching site settings:", error);
    }
  }, [dispatch]);

  // Function to fetch footer settings
  const fetchFooterSettings = useCallback(async () => {
    try {
      const response = await fetch(`${serverUrl}/api/settings/get?key=footer_settings`);
      const data = await response.json();
      if (data.success && data.settings) {
        dispatch(setFooterSettings(data.settings.value));
      }
    } catch (error) {
      console.error("Error fetching footer settings:", error);
    }
  }, [dispatch]);

  useEffect(() => {
    fetchLogoSettings();
    fetchProductOfTheYear();
    fetchSiteSettings();
    fetchFooterSettings();
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        dispatch(addUser(decodedToken));
        // Fetch order count for authenticated users
        fetchUserOrderCount(token);
      } catch (error) {
        console.error("Invalid token", error);
        localStorage.removeItem("token");
        dispatch(resetOrderCount());
      }
    } else {
      dispatch(removeUser());
      dispatch(resetOrderCount());
    }
  }, [token, dispatch, fetchUserOrderCount, fetchLogoSettings, fetchProductOfTheYear, fetchSiteSettings, fetchFooterSettings]);
  return (
    <main className="w-full overflow-hidden">
      <Banner />
      <CategoryCarousel />
      <Container className="py-5 md:py-10">
        <NewArrivals />
        <BestSellers />
        <ProductOfTheYear />
        <SpecialOffers />
      </Container>
    </main>
  );
}

export default App;
