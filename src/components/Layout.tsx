import { useState, useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  BriefcaseIcon,
  UsersIcon,
  DocumentTextIcon,
  Bars3Icon,
  XMarkIcon,
  SunIcon,
  MoonIcon,
  ArrowUpIcon,
} from "@heroicons/react/24/outline";
import { clsx } from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../contexts/ThemeContext";

// Updated navigation (Home stays at "/", Jobs Board moves to "/jobs")
const navigation = [
  { name: "Jobs Board", href: "/jobs", icon: BriefcaseIcon, end: true },
  { name: "Candidates List", href: "/candidates", icon: UsersIcon, end: true },
  { name: "Assessments", href: "/assessments", icon: DocumentTextIcon, end: true },
];

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();

  // show/hide scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // scroll to top handler
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50/50 to-white dark:from-black dark:via-gray-900/50 dark:to-black transition-all duration-500">
      {/* Premium Navbar */}
      <header className="w-full flex justify-center sticky top-0 z-50">
        <nav className="w-[95%] sm:w-[92%] max-w-7xl flex items-center justify-between rounded-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 shadow-lg shadow-gray-200/50 dark:shadow-gray-900/50 px-3 sm:px-4 md:px-6 py-2 sm:py-3 my-2 sm:my-3">
          {/* Logo - also links to Home */}
          <h1 className="text-lg sm:text-xl md:text-2xl font-black text-gray-900 dark:text-white tracking-tight cursor-pointer">
            <NavLink to="/" end className="hover:opacity-80 transition-opacity duration-200">
              TalentFlow
            </NavLink>
          </h1>

          {/* Desktop Navigation */}
          <div className="hidden sm:flex sm:space-x-2 md:space-x-3 lg:space-x-4">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                end={item.end} 
                className={({ isActive }) =>
                  clsx(
                    "relative inline-flex items-center px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium transition-all duration-300 rounded-full btn-premium",
                    isActive
                      ? "text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 shadow-lg shadow-indigo-500/25 dark:shadow-indigo-400/25"
                      : "text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white/50 dark:hover:bg-gray-800/50 hover:shadow-md"
                  )
                }
              >
                <item.icon className="h-3 w-3 sm:h-3.5 sm:w-3.5 mr-1 sm:mr-1.5" />
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-200 hover:from-indigo-100 hover:to-purple-100 dark:hover:from-indigo-800 dark:hover:to-purple-800 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 shadow-sm hover:shadow-md"
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
            </button>

            {/* Mobile Menu Button */}
            <div className="sm:hidden flex items-center">
              <motion.button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-full text-gray-600 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-all duration-200"
              >
                <motion.div
                  animate={{ rotate: mobileMenuOpen ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {mobileMenuOpen ? (
                    <XMarkIcon className="h-5 w-5" />
                  ) : (
                    <Bars3Icon className="h-5 w-5" />
                  )}
                </motion.div>
              </motion.button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 sm:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            
            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="fixed top-16 sm:top-20 left-3 right-3 sm:left-4 sm:right-4 z-50 sm:hidden"
            >
              <div className="rounded-2xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 shadow-lg shadow-gray-200/50 dark:shadow-gray-900/50 space-y-1 px-4 py-3">
                {navigation.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    end={item.end}
                    className={({ isActive }) =>
                      clsx(
                        "flex items-center px-4 py-3 text-sm font-medium transition-all duration-200 rounded-xl",
                        isActive
                          ? "bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white shadow-lg shadow-indigo-500/25"
                          : "text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white/50 dark:hover:bg-gray-800/50"
                      )
                    }
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <item.icon className="h-4 w-4 mr-3" />
                    {item.name}
                  </NavLink>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>


      {/* Page Content */}
      <main className="max-w-full mx-auto pt-2 pb-6 sm:pb-8 md:pb-10 px-2 sm:px-4 md:px-6 lg:px-8">
        <div className="px-2 sm:px-4 md:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>

      {/* Scroll-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.3, y: 60 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.3, y: 60 }}
            transition={{ 
              type: "spring", 
              stiffness: 300, 
              damping: 25,
              duration: 0.4 
            }}
            whileHover={{ 
              scale: 1.1,
              rotate: [0, -5, 5, 0],
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-gray-600 via-gray-700 to-gray-800 dark:from-gray-700 dark:via-gray-800 dark:to-gray-900 text-white shadow-2xl hover:shadow-gray-500/25 dark:hover:shadow-gray-400/25 backdrop-blur-sm border border-white/20 dark:border-white/10 group"
          >
            <motion.div
              initial={{ y: 2 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.1, duration: 0.2 }}
            >
              <ArrowUpIcon className="h-6 w-6 mx-auto group-hover:scale-110 transition-transform duration-200" />
            </motion.div>
            {/* Subtle glow effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-400/20 via-gray-500/20 to-gray-600/20 dark:from-gray-500/20 dark:via-gray-600/20 dark:to-gray-700/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}