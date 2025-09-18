import { motion } from "framer-motion";

interface CompanyLogoProps {
  name: string;
  logoPath: string;
  hoverColor: string;
  delay: number;
}

export function CompanyLogo({ name, logoPath, hoverColor, delay }: CompanyLogoProps) {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    // If image fails to load, show a placeholder with company initials
    const target = e.target as HTMLImageElement;
    target.style.display = "none";

    // Create a fallback element
    const fallback = document.createElement("div");
    fallback.className =
      "w-6 h-6 bg-gradient-to-br from-gray-400 to-gray-600 rounded flex items-center justify-center text-white text-xs font-bold";
    fallback.textContent = name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .substring(0, 2);

    target.parentNode?.appendChild(fallback);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="flex-shrink-0 flex items-center justify-center p-2 rounded-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300 group min-w-[100px]"
    >
      <div className="flex flex-col items-center space-y-1">
        <div className="w-8 h-8 bg-white dark:bg-gray-700 rounded-md flex items-center justify-center group-hover:scale-110 transition-all duration-300">
          <img
            src={logoPath}
            alt={`${name} logo`}
            className="w-6 h-6 object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
            onError={handleImageError}
          />
        </div>
        <div
          className={`text-gray-600 dark:text-gray-300 font-medium text-xs tracking-tight group-hover:${hoverColor} transition-colors duration-300`}
        >
          {name}
        </div>
      </div>
    </motion.div>
  );
}

// Company data with correct asset paths
export const companies = [
  { name: "Amazon", logoPath: "/assets/amazon_logo.png", hoverColor: "text-orange-500" },
  { name: "Flipkart", logoPath: "/assets/flipkart_logo.png", hoverColor: "text-blue-600" },
  { name: "L'ORÉAL", logoPath: "/assets/LOreal_logo.png", hoverColor: "text-pink-500" },
  { name: "Walmart", logoPath: "/assets/walmart_logo.png", hoverColor: "text-blue-600" },
  { name: "Asian Paints", logoPath: "/assets/asianpaints_logo.png", hoverColor: "text-red-600" },
  { name: "Aditya Birla", logoPath: "/assets/adityabirla_logo.png", hoverColor: "text-red-600" },
  { name: "HP", logoPath: "/assets/hp_logo.png", hoverColor: "text-blue-600" },
  { name: "Zydus Wellness", logoPath: "/assets/zyduswellness_logo.png", hoverColor: "text-teal-600" },
  { name: "ENTNT", logoPath: "/assets/logo.png", hoverColor: "text-purple-600" },
  { name: "Microsoft", logoPath: "/assets/microsoft_logo.png", hoverColor: "text-blue-500" },
  { name: "Google", logoPath: "/assets/google_logo.png", hoverColor: "text-red-500" },
  { name: "Apple", logoPath: "/assets/apple_logo.png", hoverColor: "text-gray-800" },
  { name: "Tesla", logoPath: "/assets/tesla_logo.png", hoverColor: "text-red-600" },
  { name: "Netflix", logoPath: "/assets/netflix_logo.png", hoverColor: "text-red-600" },
  { name: "Meta", logoPath: "/assets/meta_logo.jpg", hoverColor: "text-blue-600" },
  { name: "IBM", logoPath: "/assets/IBM_logo.png", hoverColor: "text-blue-600" },
  { name: "Oracle", logoPath: "/assets/oracle-logo.png", hoverColor: "text-red-600" },
  { name: "Salesforce", logoPath: "/assets/salesforce.com_logo.png", hoverColor: "text-blue-500" },
  { name: "Adobe", logoPath: "/assets/adobe_logo.png", hoverColor: "text-red-500" },
  { name: "Intel", logoPath: "/assets/Intel_logo.png", hoverColor: "text-blue-600" },
  { name: "Cisco", logoPath: "/assets/cisco_logo.png", hoverColor: "text-blue-600" },
  { name: "Dell", logoPath: "/assets/dell_logo.png", hoverColor: "text-blue-600" },
];

// Split companies into two groups of 11 each
export const upperRowCompanies = companies.slice(0, 11);
export const lowerRowCompanies = companies.slice(11, 22);
