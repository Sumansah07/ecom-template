import { useState, useEffect, useRef } from "react";
import { FaCog, FaUser, FaShieldAlt, FaBell, FaCloudUploadAlt, FaTrash, FaStar, FaVideo, FaImage, FaLayerGroup, FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaLinkedin, FaGithub, FaEnvelope, FaTiktok } from "react-icons/fa";
import axios from "axios";
import toast from "react-hot-toast";
import { serverUrl } from "../../config";

const Settings = ({ token }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [logoSettings, setLogoSettings] = useState({
    type: "text",
    text: "ELARIC AI",
    imageUrl: ""
  });
  const [logoImageFile, setLogoImageFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState("");
  const [availableCategories, setAvailableCategories] = useState([]);
  const [banners, setBanners] = useState([]);
  const [productOfTheYear, setProductOfTheYear] = useState({
    title: "",
    description: "",
    buttonText: "",
    link: "",
    image: ""
  });
  const [potyImageFile, setPotyImageFile] = useState(null);
  const [potyPreview, setPotyPreview] = useState("");
  const [siteSettings, setSiteSettings] = useState({
    name: "ELARIC AI",
    description: "Modern e-commerce platform",
    faviconUrl: ""
  });
  const [faviconFile, setFaviconFile] = useState(null);
  const [faviconPreview, setFaviconPreview] = useState("");
  const [footerSettings, setFooterSettings] = useState({
    description: "",
    showStayUpdated: false,
    quickLinks: [],
    categories: [],
    socialLinks: []
  });

  const fetchSettings = async () => {
    try {
      setIsLoading(true);
      const logoResponse = await axios.get(`${serverUrl}/api/settings/get?key=logo_settings`);
      if (logoResponse.data.success && logoResponse.data.settings) {
        setLogoSettings(logoResponse.data.settings.value);
        if (logoResponse.data.settings.value.imageUrl) {
          setLogoPreview(logoResponse.data.settings.value.imageUrl);
        }
      }

      const bannerResponse = await axios.get(`${serverUrl}/api/settings/get?key=banner_settings`);
      if (bannerResponse.data.success && bannerResponse.data.settings) {
        setBanners(bannerResponse.data.settings.value || []);
      }

      const potyResponse = await axios.get(`${serverUrl}/api/settings/get?key=product_of_the_year`);
      if (potyResponse.data.success && potyResponse.data.settings) {
        setProductOfTheYear(potyResponse.data.settings.value);
        if (potyResponse.data.settings.value.image) {
          setPotyPreview(potyResponse.data.settings.value.image);
        }
      }

      const siteResponse = await axios.get(`${serverUrl}/api/settings/get?key=site_settings`);
      if (siteResponse.data.success && siteResponse.data.settings) {
        setSiteSettings(siteResponse.data.settings.value);
        if (siteResponse.data.settings.value.faviconUrl) {
          setFaviconPreview(siteResponse.data.settings.value.faviconUrl);
        }
      }

      const footerResponse = await axios.get(`${serverUrl}/api/settings/get?key=footer_settings`);
      if (footerResponse.data.success && footerResponse.data.settings) {
        setFooterSettings(footerResponse.data.settings.value);
      }

      // Fetch Categories for dropdown
      const catResponse = await axios.get(`${serverUrl}/api/category`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (catResponse.data.success) {
        setAvailableCategories(catResponse.data.categories);
      }
    } catch (error) {
      console.error("Error fetching settings:", error);
      toast.error("Failed to load settings");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleLogoTypeToggle = () => {
    setLogoSettings(prev => ({
      ...prev,
      type: prev.type === "text" ? "image" : "text"
    }));
  };

  const handleLogoTextChange = (e) => {
    setLogoSettings(prev => ({
      ...prev,
      text: e.target.value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoImageFile(file);
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  const handlePOTYImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPotyImageFile(file);
      setPotyPreview(URL.createObjectURL(file));
    }
  };

  const handleFaviconChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFaviconFile(file);
      setFaviconPreview(URL.createObjectURL(file));
    }
  };

  const handleSaveSettings = async () => {
    try {
      setIsSaving(true);

      // Save Logo Settings
      const logoFormData = new FormData();
      logoFormData.append("key", "logo_settings");
      logoFormData.append("value", JSON.stringify(logoSettings));
      if (logoImageFile) {
        logoFormData.append("image", logoImageFile);
      }

      await axios.post(`${serverUrl}/api/settings/update`, logoFormData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Save Banners (The current state of banners array)
      await axios.post(`${serverUrl}/api/settings/update`, {
        key: "banner_settings",
        value: banners
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Save Product of The Year
      const potyFormData = new FormData();
      potyFormData.append("key", "product_of_the_year");
      potyFormData.append("value", JSON.stringify(productOfTheYear));
      if (potyImageFile) {
        potyFormData.append("image", potyImageFile);
      }

      await axios.post(`${serverUrl}/api/settings/update`, potyFormData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Save Site Settings
      const siteFormData = new FormData();
      siteFormData.append("key", "site_settings");
      siteFormData.append("value", JSON.stringify(siteSettings));
      if (faviconFile) {
        siteFormData.append("image", faviconFile);
      }

      await axios.post(`${serverUrl}/api/settings/update`, siteFormData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Save Footer Settings
      await axios.post(`${serverUrl}/api/settings/update`, {
        key: "footer_settings",
        value: footerSettings
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast.success("Settings saved successfully");
      fetchSettings();
      setLogoImageFile(null);
      setPotyImageFile(null);
      setFaviconFile(null);
    } catch (error) {
      console.error("Error saving settings:", error);
      toast.error("Error saving settings");
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddBanner = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const loadingToast = toast.loading("Uploading banner image...");
    try {
      setIsSaving(true);
      const formData = new FormData();
      formData.append("key", "banner_settings");
      formData.append("value", JSON.stringify({ title: "New Banner" }));
      formData.append("image", file);

      const response = await axios.post(`${serverUrl}/api/settings/update`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        const newBannerUrl = response.data.setting.value.image;
        const newBanner = {
          id: Date.now(),
          title: "New Banner",
          image: newBannerUrl,
          mediaType: "image", // default
        };

        const updatedBanners = [...banners, newBanner];
        setBanners(updatedBanners);

        await axios.post(`${serverUrl}/api/settings/update`, {
          key: "banner_settings",
          value: updatedBanners
        }, { headers: { Authorization: `Bearer ${token}` } });

        toast.success("Banner image added!", { id: loadingToast });
      } else {
        toast.error(response.data.message || "Failed to upload banner", { id: loadingToast });
      }
    } catch (error) {
      console.error("Error adding banner:", error);
      toast.error("Failed to add banner", { id: loadingToast });
    } finally {
      setIsSaving(false);
    }
  };

  // Upload a video file for a specific banner (to Supabase Storage)
  const handleAddBannerVideo = async (e, bannerId) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 50 * 1024 * 1024) {
      toast.error("Video must be under 50 MB");
      return;
    }

    const loadingToast = toast.loading("Uploading banner video...");
    try {
      setIsSaving(true);
      const formData = new FormData();
      formData.append("video", file);

      const response = await axios.post(
        `${serverUrl}/api/settings/upload-banner-video`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        const videoUrl = response.data.videoUrl;
        const updatedBanners = banners.map((b) =>
          b.id === bannerId ? { ...b, video: videoUrl } : b
        );
        setBanners(updatedBanners);

        await axios.post(`${serverUrl}/api/settings/update`, {
          key: "banner_settings",
          value: updatedBanners
        }, { headers: { Authorization: `Bearer ${token}` } });

        toast.success("Banner video uploaded!", { id: loadingToast });
      } else {
        toast.error(response.data.message || "Video upload failed", { id: loadingToast });
      }
    } catch (error) {
      console.error("Error uploading video:", error);
      toast.error("Failed to upload video", { id: loadingToast });
    } finally {
      setIsSaving(false);
    }
  };

  // Add a new video-only banner (no image)
  const handleAddVideoOnlyBanner = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 50 * 1024 * 1024) {
      toast.error("Video must be under 50 MB");
      return;
    }

    const loadingToast = toast.loading("Uploading banner video...");
    try {
      setIsSaving(true);
      const formData = new FormData();
      formData.append("video", file);

      const response = await axios.post(
        `${serverUrl}/api/settings/upload-banner-video`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        const videoUrl = response.data.videoUrl;
        const newBanner = {
          id: Date.now(),
          title: "Video Banner",
          video: videoUrl,
          mediaType: "video",
        };
        const updatedBanners = [...banners, newBanner];
        setBanners(updatedBanners);

        await axios.post(`${serverUrl}/api/settings/update`, {
          key: "banner_settings",
          value: updatedBanners
        }, { headers: { Authorization: `Bearer ${token}` } });

        toast.success("Video banner added!", { id: loadingToast });
      } else {
        toast.error(response.data.message || "Video upload failed", { id: loadingToast });
      }
    } catch (error) {
      console.error("Error uploading video banner:", error);
      toast.error("Failed to upload video banner", { id: loadingToast });
    } finally {
      setIsSaving(false);
    }
  };

  // Change media type for a specific banner and persist
  const handleChangeBannerMediaType = async (bannerId, newType) => {
    const updatedBanners = banners.map((b) =>
      b.id === bannerId ? { ...b, mediaType: newType } : b
    );
    setBanners(updatedBanners);

    try {
      await axios.post(`${serverUrl}/api/settings/update`, {
        key: "banner_settings",
        value: updatedBanners
      }, { headers: { Authorization: `Bearer ${token}` } });
    } catch (error) {
      console.error("Error saving media type:", error);
    }
  };

  const handleRemoveBanner = (id) => {
    setBanners(prev => prev.filter(b => b.id !== id));
  };

  const settingsCategories = [
    {
      title: "Branding",
      icon: <FaCog />,
      color: "blue",
      settings: [
        {
          label: "Logo Type",
          description: "Choose between text-based or image-based logo",
          type: "toggle",
          value: logoSettings.type === "image",
          onChange: handleLogoTypeToggle
        },
        logoSettings.type === "text" ? {
          label: "Logo Text",
          description: "The text displayed as your logo",
          type: "text",
          value: logoSettings.text,
          onChange: handleLogoTextChange
        } : {
          label: "Logo Image",
          description: "Upload your brand logo image",
          type: "image",
          value: logoPreview,
          onChange: handleImageChange
        }
      ],
    },
    {
      title: "Banner Management",
      icon: <FaCloudUploadAlt />,
      color: "orange",
      settings: [
        {
          label: "Homepage Banners",
          description: "Manage banners for your hero carousel. Each slide can be set to Image, Video, or Both.",
          type: "banners",
          value: banners,
          onRemove: handleRemoveBanner,
          onAdd: handleAddBanner,
          onAddVideo: handleAddVideoOnlyBanner,
          onVideoUpload: handleAddBannerVideo,
          onChangeType: handleChangeBannerMediaType,
        }
      ]
    },
    {
      title: "Product of The Year",
      icon: <FaStar />,
      color: "purple",
      settings: [
        {
          label: "Title",
          description: "Main heading for the section",
          type: "text",
          value: productOfTheYear.title,
          onChange: (e) => setProductOfTheYear(prev => ({ ...prev, title: e.target.value }))
        },
        {
          label: "Description",
          description: "Brief summary of the product",
          type: "text",
          value: productOfTheYear.description,
          onChange: (e) => setProductOfTheYear(prev => ({ ...prev, description: e.target.value }))
        },
        {
          label: "Button Text",
          description: "Text shown on the action button",
          type: "text",
          value: productOfTheYear.buttonText,
          onChange: (e) => setProductOfTheYear(prev => ({ ...prev, buttonText: e.target.value }))
        },
        {
          label: "Link",
          description: "URL the button directs to",
          type: "text",
          value: productOfTheYear.link,
          onChange: (e) => setProductOfTheYear(prev => ({ ...prev, link: e.target.value }))
        },
        {
          label: "Image",
          description: "Product showcase image",
          type: "image",
          value: potyPreview,
          onChange: handlePOTYImageChange
        }
      ]
    },
    {
      title: "General Settings",
      icon: <FaCog />,
      color: "blue",
      settings: [
        {
          label: "Site Name",
          description: "This name will appear in the browser tab and metadata",
          type: "text",
          value: siteSettings.name,
          onChange: (e) => setSiteSettings(prev => ({ ...prev, name: e.target.value }))
        },
        {
          label: "Favicon",
          description: "The small icon displayed in the browser tab",
          type: "image",
          value: faviconPreview,
          onChange: handleFaviconChange
        },
        {
          label: "Site Description",
          description: "A brief summary of your store for search engines",
          type: "text",
          value: siteSettings.description,
          onChange: (e) => setSiteSettings(prev => ({ ...prev, description: e.target.value }))
        },
        { label: "Default Currency", value: "USD", type: "select" },
        { label: "Timezone", value: "UTC-5", type: "select" },
      ],
    },
    {
      title: "User Management",
      icon: <FaUser />,
      color: "green",
      settings: [
        { label: "Allow User Registration", value: true, type: "toggle" },
        { label: "Email Verification Required", value: true, type: "toggle" },
        { label: "Default User Role", value: "Customer", type: "select" },
        { label: "Password Minimum Length", value: "8", type: "number" },
      ],
    },
    {
      title: "Security",
      icon: <FaShieldAlt />,
      color: "red",
      settings: [
        { label: "Two-Factor Authentication", value: false, type: "toggle" },
        { label: "Session Timeout (minutes)", value: "30", type: "number" },
        { label: "Failed Login Attempts", value: "5", type: "number" },
        { label: "IP Whitelist Enabled", value: false, type: "toggle" },
      ],
    },
    {
      title: "Notifications",
      icon: <FaBell />,
      color: "purple",
      settings: [
        { label: "Email Notifications", value: true, type: "toggle" },
        { label: "Order Notifications", value: true, type: "toggle" },
        { label: "Low Stock Alerts", value: true, type: "toggle" },
        { label: "System Maintenance Alerts", value: false, type: "toggle" },
      ],
    },
    {
      title: "Footer Management",
      icon: <FaLayerGroup />,
      color: "indigo",
      settings: [
        {
          label: "Footer Description",
          description: "Brief text about your store shown in the footer",
          type: "text",
          value: footerSettings.description,
          onChange: (e) => setFooterSettings(prev => ({ ...prev, description: e.target.value }))
        },
        {
          label: "Show Stay Updated Section",
          description: "Enable or disable the newsletter/subscription box in footer",
          type: "toggle",
          value: footerSettings.showStayUpdated,
          onChange: () => setFooterSettings(prev => ({ ...prev, showStayUpdated: !prev.showStayUpdated }))
        },
        {
          label: "Social Media Links",
          description: "Manage your social media presence in the footer",
          type: "list",
          itemType: "social",
          value: footerSettings.socialLinks,
          onChange: (newList) => setFooterSettings(prev => ({ ...prev, socialLinks: newList }))
        },
        {
          label: "Quick Links",
          description: "Manage the list of quick links in the footer",
          type: "list",
          itemType: "link",
          value: footerSettings.quickLinks,
          onChange: (newList) => setFooterSettings(prev => ({ ...prev, quickLinks: newList }))
        },
        {
          label: "Footer Categories",
          description: "Manage the list of categories shown in the footer",
          type: "list",
          itemType: "category",
          value: footerSettings.categories,
          onChange: (newList) => setFooterSettings(prev => ({ ...prev, categories: newList }))
        }
      ]
    }
  ];

  const renderSettingInput = (setting) => {
    switch (setting.type) {
      case "toggle":
        return (
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={setting.value}
              onChange={setting.onChange}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        );
      case "image":
        return (
          <div className="flex items-center gap-4">
            {setting.value && (
              <img src={setting.value} alt="Logo Preview" className="h-10 object-contain rounded border border-gray-200" />
            )}
            <label className="cursor-pointer bg-gray-50 hover:bg-gray-100 border border-gray-300 px-3 py-2 rounded-lg transition-colors flex items-center gap-2 text-sm text-gray-700">
              <FaCloudUploadAlt />
              Change Image
              <input type="file" className="hidden" accept="image/*" onChange={setting.onChange} />
            </label>
          </div>
        );
      case "banners":
        return (
          <div className="w-full space-y-4 pt-2">
            {/* Existing banner cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {setting.value.map((banner) => {
                const mType = banner.mediaType || "image";
                return (
                  <div key={banner.id} className="relative rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-gray-50">
                    {/* Media Preview */}
                    <div className="aspect-video relative group">
                      {(mType === "image" || mType === "both") && banner.image && (
                        <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
                      )}
                      {(mType === "video" || mType === "both") && banner.video && (
                        <video
                          src={banner.video}
                          className={`w-full h-full object-cover ${mType === "both" ? "absolute inset-0 opacity-70" : ""
                            }`}
                          muted
                          loop
                          autoPlay
                          playsInline
                        />
                      )}
                      {/* Overlay with delete */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button
                          onClick={() => setting.onRemove(banner.id)}
                          className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors shadow-xl"
                          title="Remove Banner"
                        >
                          <FaTrash size={14} />
                        </button>
                      </div>
                      {/* Type badge */}
                      <div className="absolute top-2 left-2 flex gap-1">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${mType === "video" ? "bg-purple-600 text-white" :
                          mType === "both" ? "bg-indigo-600 text-white" :
                            "bg-blue-600 text-white"
                          }`}>
                          {mType === "image" ? "IMAGE" : mType === "video" ? "VIDEO" : "BOTH"}
                        </span>
                      </div>
                    </div>

                    {/* Per-banner controls */}
                    <div className="p-3 space-y-2 border-t border-gray-100">
                      {/* Media type toggler */}
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Slide type</p>
                      <div className="flex gap-1">
                        {[
                          { val: "image", icon: <FaImage size={11} />, label: "Image" },
                          { val: "video", icon: <FaVideo size={11} />, label: "Video" },
                          { val: "both", icon: <FaLayerGroup size={11} />, label: "Both" },
                        ].map(({ val, icon, label }) => (
                          <button
                            key={val}
                            onClick={() => setting.onChangeType(banner.id, val)}
                            className={`flex-1 flex items-center justify-center gap-1 py-1 rounded-lg text-xs font-medium transition-all border ${mType === val
                              ? "bg-gray-900 text-white border-gray-900"
                              : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                              }`}
                          >
                            {icon} {label}
                          </button>
                        ))}
                      </div>

                      {/* Video upload for this banner (visible when video or both) */}
                      {(mType === "video" || mType === "both") && (
                        <div className="mt-1">
                          <label className="cursor-pointer flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-purple-400 bg-purple-50 hover:bg-purple-100 transition-colors text-xs text-purple-700 font-medium">
                            <FaVideo size={12} />
                            {banner.video ? "Replace Video" : "Upload Video (≤50 MB)"}
                            <input
                              type="file"
                              accept="video/*"
                              className="hidden"
                              onChange={(e) => setting.onVideoUpload(e, banner.id)}
                            />
                          </label>
                          {banner.video && (
                            <p className="text-[10px] text-green-600 mt-1 truncate">✓ Video uploaded</p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Add image banner card */}
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl aspect-video hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-all group">
                <div className="p-3 bg-gray-100 rounded-full group-hover:bg-blue-100 transition-colors mb-2">
                  <FaImage className="text-xl text-gray-500 group-hover:text-blue-600" />
                </div>
                <span className="text-sm font-medium text-gray-600 group-hover:text-blue-700">Add Image Banner</span>
                <input type="file" className="hidden" accept="image/*" onChange={setting.onAdd} />
              </label>

              {/* Add video-only banner card */}
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-purple-300 rounded-xl aspect-video hover:border-purple-500 hover:bg-purple-50 cursor-pointer transition-all group">
                <div className="p-3 bg-purple-50 rounded-full group-hover:bg-purple-100 transition-colors mb-2">
                  <FaVideo className="text-xl text-purple-400 group-hover:text-purple-600" />
                </div>
                <span className="text-sm font-medium text-gray-600 group-hover:text-purple-700">Add Video Banner</span>
                <span className="text-xs text-gray-400 mt-0.5">Max 50 MB</span>
                <input type="file" className="hidden" accept="video/*" onChange={setting.onAddVideo} />
              </label>
            </div>

            {setting.value.length > 0 && (
              <p className="text-xs text-gray-400 mt-2">✨ Banners appear in the order added. Toggle each slide's type between Image, Video, or Both.</p>
            )}
          </div>
        );
      case "select":
        return (
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
            <option>{setting.value}</option>
          </select>
        );
      case "number":
        return (
          <input
            type="number"
            defaultValue={setting.value}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-24"
          />
        );
      case "list":
        const socialPlatforms = [
          { name: "facebook", icon: <FaFacebook className="text-blue-600" /> },
          { name: "instagram", icon: <FaInstagram className="text-pink-600" /> },
          { name: "twitter", icon: <FaTwitter className="text-blue-400" /> },
          { name: "youtube", icon: <FaYoutube className="text-red-600" /> },
          { name: "linkedin", icon: <FaLinkedin className="text-blue-700" /> },
          { name: "github", icon: <FaGithub className="text-gray-800" /> },
          { name: "envelope", icon: <FaEnvelope className="text-gray-600" /> },
          { name: "tiktok", icon: <FaTiktok className="text-black" /> }
        ];
        const sitePages = ["/about", "/shop", "/contact", "/faq", "/blog", "/offers", "/profile", "/wishlist", "/orders"];

        return (
          <div className="w-full space-y-3">
            <div className="flex flex-col gap-2">
              {setting.value.map((item, idx) => (
                <div key={idx} className="flex flex-wrap items-center gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex-1 min-w-[140px] flex items-center gap-2">
                    {setting.itemType === 'social' ? (
                      <>
                        <div className="text-xl bg-white p-1.5 rounded border border-gray-100 flex items-center justify-center min-w-[36px]">
                          {socialPlatforms.find(p => p.name === item.platform)?.icon || <FaLayerGroup className="text-gray-300" />}
                        </div>
                        <select
                          className="flex-1 px-2 py-1 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white"
                          value={item.platform}
                          onChange={(e) => {
                            const newList = [...setting.value];
                            newList[idx].platform = e.target.value;
                            setting.onChange(newList);
                          }}
                        >
                          <option value="">Platform</option>
                          {socialPlatforms.map(p => <option key={p.name} value={p.name}>{p.name.charAt(0).toUpperCase() + p.name.slice(1)}</option>)}
                        </select>
                      </>
                    ) : setting.itemType === 'category' ? (
                      <select
                        className="w-full px-2 py-1 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white"
                        value={item.label}
                        onChange={(e) => {
                          const newList = [...setting.value];
                          newList[idx].label = e.target.value;
                          newList[idx].url = `/shop?category=${encodeURIComponent(e.target.value)}`;
                          setting.onChange(newList);
                        }}
                      >
                        <option value="">Select Category</option>
                        {availableCategories.map(cat => <option key={cat._id} value={cat.name}>{cat.name}</option>)}
                      </select>
                    ) : (
                      <select
                        className="w-full px-2 py-1 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white"
                        value={item.url}
                        onChange={(e) => {
                          const newList = [...setting.value];
                          newList[idx].url = e.target.value;
                          const page = sitePages.find(p => p === e.target.value);
                          if (page) {
                            newList[idx].label = page.replace("/", "").charAt(0).toUpperCase() + page.replace("/", "").slice(1);
                            if (page === "/about") newList[idx].label = "About Us";
                          }
                          setting.onChange(newList);
                        }}
                      >
                        <option value="">Select Page</option>
                        {sitePages.map(p => <option key={p} value={p}>{p === "/about" ? "About Us" : p.replace("/", "").charAt(0).toUpperCase() + p.replace("/", "").slice(1)}</option>)}
                        <option value="custom">-- Custom Link --</option>
                      </select>
                    )}
                  </div>

                  {/* Label Input for Custom Links */}
                  {(setting.itemType === 'link' && (item.url === 'custom' || item.isCustom)) && (
                    <div className="flex-1 min-w-[120px]">
                      <input
                        type="text"
                        className="w-full px-3 py-1.5 text-sm border rounded focus:ring-1 focus:ring-blue-500 bg-white font-medium"
                        value={item.label}
                        placeholder="Link Label"
                        onChange={(e) => {
                          const newList = [...setting.value];
                          newList[idx].label = e.target.value;
                          setting.onChange(newList);
                        }}
                      />
                    </div>
                  )}

                  {/* Main URL Input */}
                  <div className="flex-[2] min-w-[180px]">
                    <input
                      type="text"
                      className={`w-full px-3 py-1.5 text-sm border rounded focus:ring-1 focus:ring-blue-500 ${setting.itemType === 'category' || (setting.itemType === 'link' && item.url !== 'custom' && !item.isCustom)
                          ? 'bg-gray-100'
                          : 'bg-white font-medium text-blue-600'
                        }`}
                      value={item.url === 'custom' ? (item.customUrl || "") : item.url}
                      placeholder={setting.itemType === 'social' ? "Pasted Profile URL" : "URL"}
                      readOnly={setting.itemType === 'category' || (setting.itemType === 'link' && item.url !== 'custom' && !item.isCustom)}
                      onChange={(e) => {
                        const newList = [...setting.value];
                        if (item.url === 'custom' || item.isCustom) {
                          newList[idx].url = e.target.value;
                          newList[idx].customUrl = e.target.value;
                          newList[idx].isCustom = true;
                        } else {
                          newList[idx].url = e.target.value;
                        }
                        setting.onChange(newList);
                      }}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        const newList = [...setting.value];
                        newList[idx].visible = !newList[idx].visible;
                        setting.onChange(newList);
                      }}
                      className={`px-2 py-1 text-xs font-semibold rounded ${item.visible ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}
                    >
                      {item.visible ? 'Visible' : 'Hidden'}
                    </button>
                    <button
                      onClick={() => {
                        const newList = setting.value.filter((_, i) => i !== idx);
                        setting.onChange(newList);
                      }}
                      className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                const newItem = setting.itemType === 'social'
                  ? { platform: "", url: "", visible: true }
                  : { label: "", url: "", visible: true };
                setting.onChange([...setting.value, newItem]);
              }}
              className="mt-2 flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              + Add {setting.itemType === 'social' ? 'Social Link' : 'Link'}
            </button>
          </div>
        );
      default:
        return (
          <input
            type="text"
            value={setting.value}
            onChange={setting.onChange}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[200px]"
          />
        );
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-black"></div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600 text-lg">Manage your ecommerce platform configurations and visual branding</p>
      </div>

      <div className="space-y-8">
        {settingsCategories.map((category, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 bg-gray-50/50 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 bg-${category.color}-100 rounded-xl`}>
                  <span className={`text-${category.color}-600 text-xl`}>{category.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-2">
                {category.settings.map((setting, settingIndex) => (
                  <div key={settingIndex} className={`flex ${setting.type === 'banners' ? 'flex-col' : 'items-start sm:items-center justify-between gap-4'} py-5 border-b border-gray-50 last:border-b-0`}>
                    <div className={setting.type === 'banners' ? 'mb-2' : 'max-w-md'}>
                      <p className="font-semibold text-gray-900 leading-tight">{setting.label}</p>
                      <p className="text-sm text-gray-500 mt-1">{setting.description || `Configure your ${setting.label.toLowerCase()}`}</p>
                    </div>
                    <div className={setting.type === 'banners' ? 'w-full' : ''}>
                      {renderSettingInput(setting)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6 p-8 bg-gray-900 rounded-2xl text-white shadow-xl mb-12">
        <div>
          <h4 className="text-xl font-bold">Unsaved Changes?</h4>
          <p className="text-gray-400 text-sm mt-1">Make sure to save your global settings after making modifications.</p>
        </div>
        <button
          onClick={handleSaveSettings}
          disabled={isSaving}
          className={`w-full sm:w-auto px-10 py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-100 transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center justify-center gap-3`}
        >
          {isSaving ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black"></div>
              Processing...
            </>
          ) : "Save Global Settings"}
        </button>
      </div>
    </div>
  );
};

export default Settings;
