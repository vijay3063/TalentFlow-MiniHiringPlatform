import { motion } from "framer-motion";

interface CompanyLogoProps {
  name: string;
  logoPath: string;
  hoverColor: string;
  delay: number;
}

export function CompanyLogo({ name, logoPath, hoverColor, delay }: CompanyLogoProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="flex-shrink-0 flex items-center justify-center p-2 rounded-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300 group min-w-[100px]"
    >
      <div className="flex flex-col items-center space-y-1">
        <div className={`w-8 h-8 bg-white dark:bg-gray-700 rounded-md flex items-center justify-center group-hover:scale-110 transition-all duration-300`}>
          <img 
            src={logoPath} 
            alt={`${name} logo`}
            className="w-6 h-6 object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
          />
        </div>
        <div className={`text-gray-600 dark:text-gray-300 font-medium text-xs tracking-tight group-hover:${hoverColor} transition-colors duration-300`}>
          {name}
        </div>
      </div>
    </motion.div>
  );
}

// Company data with actual PNG logos
export const companies = [
  { name: "Amazon", logoPath: "/src/components/assects/amazon_logo.png", color: "from-orange-400 to-orange-600", hoverColor: "text-orange-500" },
  { name: "Flipkart", logoPath: "/src/components/assects/flipkart_logo.png", color: "from-blue-500 to-yellow-400", hoverColor: "text-blue-600" },
  { name: "L'ORÉAL", logoPath: "/src/components/assects/LOreal_logo.png", color: "from-pink-400 to-pink-600", hoverColor: "text-pink-500" },
  { name: "Walmart", logoPath: "/src/components/assects/walmart_logo.png", color: "from-blue-500 to-blue-600", hoverColor: "text-blue-600" },
  { name: "Asian Paints", logoPath: "/src/components/assects/asianpaints_logo.png", color: "from-red-400 to-red-600", hoverColor: "text-red-600" },
  { name: "Aditya Birla", logoPath: "/src/components/assects/adityabirla_logo.png", color: "from-red-500 to-red-600", hoverColor: "text-red-600" },
  { name: "HP", logoPath: "/src/components/assects/hp_logo.png", color: "from-blue-500 to-blue-600", hoverColor: "text-blue-600" },
  { name: "Zydus Wellness", logoPath: "/src/components/assects/zyduswellness_logo.png", color: "from-teal-400 to-teal-600", hoverColor: "text-teal-600" },
  { name: "ENTNT", logoPath: "/src/components/assects/entnt_logo.jpeg", color: "from-purple-400 to-purple-600", hoverColor: "text-purple-600" },
  { name: "Microsoft", logoPath: "/src/components/assects/microsoft_logo.png", color: "from-blue-500 to-blue-600", hoverColor: "text-blue-500" },
  { name: "Google", logoPath: "/src/components/assects/google_logo.png", color: "from-red-500 via-yellow-400 to-green-500", hoverColor: "text-red-500" },
  { name: "Apple", logoPath: "/src/components/assects/apple_logo.png", color: "from-gray-700 to-gray-900", hoverColor: "text-gray-800" },
  { name: "Tesla", logoPath: "/src/components/assects/tesla_logo.png", color: "from-red-500 to-red-600", hoverColor: "text-red-600" },
  { name: "Netflix", logoPath: "/src/components/assects/netflix_logo.png", color: "from-red-500 to-red-600", hoverColor: "text-red-600" },
  { name: "Meta", logoPath: "/src/components/assects/meta_logo.jpg", color: "from-blue-500 to-blue-600", hoverColor: "text-blue-600" },
  { name: "IBM", logoPath: "/src/components/assects/IBM_logo.png", color: "from-blue-500 to-blue-600", hoverColor: "text-blue-600" },
  { name: "Oracle", logoPath: "/src/components/assects/oracle-logo.png", color: "from-red-500 to-red-600", hoverColor: "text-red-600" },
  { name: "Salesforce", logoPath: "/src/components/assects/salesforce.com_logo.png", color: "from-blue-400 to-blue-600", hoverColor: "text-blue-500" },
  { name: "Adobe", logoPath: "/src/components/assects/adobe_logo.png", color: "from-red-500 to-red-600", hoverColor: "text-red-500" },
  { name: "Intel", logoPath: "/src/components/assects/Intel_logo.png", color: "from-blue-500 to-blue-600", hoverColor: "text-blue-600" },
  { name: "Cisco", logoPath: "/src/components/assects/cisco_logo.png", color: "from-blue-500 to-blue-600", hoverColor: "text-blue-600" },
  { name: "Dell", logoPath: "/src/components/assects/dell_logo.png", color: "from-blue-500 to-blue-600", hoverColor: "text-blue-600" },
];

// Split companies into two groups of 11 each - no repetition for seamless scrolling
export const upperRowCompanies = companies.slice(0, 11);
export const lowerRowCompanies = companies.slice(11, 22);
