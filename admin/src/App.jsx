import { Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Add from "./pages/Add";
import List from "./pages/List";
import Orders from "./pages/Orders";
import Home from "./pages/Home";
import ScrollToTop from "./components/ScrollToTop";
import Users from "./pages/Users";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProtectedRoute from "./components/ProtectedRoute";
import Analytics from "./pages/Analytics";
import Inventory from "./pages/Inventory";
import Categories from "./pages/Categories";
import Brands from "./pages/Brands";
import Settings from "./pages/Settings";
import { setLogoSettings, setSiteSettings } from "./redux/authSlice";
import { serverUrl } from "../config";
import { useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";

function App() {
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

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

  const fetchSiteSettings = useCallback(async () => {
    try {
      const response = await fetch(`${serverUrl}/api/settings/get?key=site_settings`);
      const data = await response.json();
      if (data.success && data.settings) {
        dispatch(setSiteSettings(data.settings.value));
        // Update title and favicon
        if (data.settings.value.name) {
          document.title = data.settings.value.name + " | Admin Console";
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

  useEffect(() => {
    fetchLogoSettings();
    fetchSiteSettings();
  }, [fetchLogoSettings, fetchSiteSettings]);

  return (
    <main className="bg-gray-50 min-h-screen">
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="min-h-screen">
                <Navbar />
                <div className="flex w-full">
                  <div className="w-16 sm:w-64 lg:w-72 fixed min-h-screen border-r-2 z-10">
                    <Sidebar />
                  </div>
                  <div className="flex-1 px-3 sm:px-5 py-2 ml-16 sm:ml-64 lg:ml-72">
                    <ScrollToTop />
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/analytics" element={<Analytics />} />
                      <Route path="/add" element={<Add token={token} />} />
                      <Route path="/list" element={<List token={token} />} />
                      <Route path="/inventory" element={<Inventory />} />
                      <Route path="/categories" element={<Categories />} />
                      <Route path="/brands" element={<Brands />} />
                      <Route path="/settings" element={<Settings token={token} />} />
                      <Route
                        path="/orders"
                        element={<Orders token={token} />}
                      />
                      <Route path="/users" element={<Users token={token} />} />
                    </Routes>
                  </div>
                </div>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </main>
  );
}

export default App;
