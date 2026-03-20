import React from "react";
import {
  FaEnvelope,
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaYoutube,
  FaTwitter,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa";
import { twMerge } from "tailwind-merge";
import { useSelector } from "react-redux";

const getIconForPlatform = (platform) => {
  switch (platform?.toLowerCase()) {
    case "facebook": return <FaFacebook />;
    case "github": return <FaGithub />;
    case "linkedin": return <FaLinkedin />;
    case "youtube": return <FaYoutube />;
    case "twitter": return <FaTwitter />;
    case "instagram": return <FaInstagram />;
    case "envelope": return <FaEnvelope />;
    case "tiktok": return <FaTiktok />;
    default: return <FaGithub />; // Fallback icon
  }
};

const SocialLinks = ({ className, iconStyle }) => {
  const { footerSettings } = useSelector((state) => state.orebiReducer);

  // Only show social links that are visible
  const activeLinks = footerSettings?.socialLinks?.filter(link => link.visible) || [];

  if (activeLinks.length === 0) return null;

  return (
    <div
      className={twMerge(
        "flex flex-wrap items-center gap-3",
        className
      )}
    >
      {activeLinks.map((item, index) => (
        <a
          key={index}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className={twMerge(
            "w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 text-gray-500 hover:text-white hover:bg-gray-900 hover:border-gray-900 transition-all duration-300",
            iconStyle
          )}
        >
          {getIconForPlatform(item.platform)}
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
