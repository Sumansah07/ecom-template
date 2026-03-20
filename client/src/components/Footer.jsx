import { useState } from "react";
import { motion } from "framer-motion";
import Container from "./Container";
import { Button } from "./ui/button";
import SocialLinks from "./SocialLinks";
import { useSelector } from "react-redux";

const Footer = () => {
  const { logoSettings, footerSettings } = useSelector((state) => state.orebiReducer);
  const [emailInfo, setEmailInfo] = useState("");
  const [subscription, setSubscription] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  const emailValidation = () => {
    return String(emailInfo)
      .toLocaleLowerCase()
      .match(/^\w+([-]?\w+)*@\w+([-]?\w+)*(\.\w{2,3})+$/);
  };

  const handleSubscription = () => {
    if (emailInfo === "") {
      setErrMsg("Please provide an Email !");
    } else if (!emailValidation(emailInfo)) {
      setErrMsg("Please give a valid Email!");
    } else {
      setSubscription(true);
      setErrMsg("");
      setEmailInfo("");
    }
  };

  return (
    <footer className="bg-white border-t border-gray-100">
      <Container className="py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            {logoSettings?.type === "image" && logoSettings?.imageUrl ? (
              <img
                src={logoSettings.imageUrl}
                alt="logo"
                className="h-10 md:h-12 w-auto object-contain mb-6"
              />
            ) : (
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {logoSettings?.text || "Elaric AI"}
              </h3>
            )}
            <p className="text-gray-600 mb-6 leading-relaxed">
              {footerSettings?.description ||
                "Discover premium quality products with exceptional service. Your trusted shopping destination for modern lifestyle essentials."}
            </p>
            <SocialLinks
              className="text-gray-400 hover:text-gray-900"
              iconStyle="w-5 h-5 transition-colors duration-200"
            />
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {footerSettings?.quickLinks?.filter(l => l.visible).map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.url}
                    className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-6">
              Categories
            </h4>
            <ul className="space-y-3">
              {footerSettings?.categories?.filter(c => c.visible).map((cat, idx) => (
                <li key={idx}>
                  <a
                    href={cat.url}
                    className="text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm"
                  >
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Stay Updated */}
          {footerSettings?.showStayUpdated && (
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-6">
                Stay Updated
              </h4>
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                Subscribe to get updates on new products and exclusive offers.
              </p>

              {subscription ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-50 border border-green-200 rounded-lg"
                >
                  <p className="text-green-700 text-sm font-medium">
                    ✓ Successfully subscribed!
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <input
                      onChange={(e) => setEmailInfo(e.target.value)}
                      value={emailInfo}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all duration-200 text-sm"
                      type="email"
                      placeholder="Enter your email"
                    />
                    {errMsg && (
                      <p className="text-red-500 text-xs mt-2 animate-pulse">
                        {errMsg}
                      </p>
                    )}
                  </div>
                  <Button
                    onClick={handleSubscription}
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-lg transition-colors duration-200"
                  >
                    Subscribe
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <p className="text-gray-500 text-sm">
              © 2026 {logoSettings?.text || "Elaric AI"}. All rights reserved.
            </p>




            {/* Legal Links */}
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-gray-500 hover:text-gray-900 text-sm transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
