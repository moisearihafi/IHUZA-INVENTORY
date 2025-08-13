"use client"

import { useDarkMode } from "../../context/DarkModeContext"
import statsData from "../../data/statsData.jsx"

const StatsCards = () => {
  const { isDarkMode } = useDarkMode()

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {statsData.map((stat) => (
        <div
          key={stat.title}
          className={`rounded-lg p-5 transition-all duration-300 border ${
            isDarkMode
              ? "bg-gray-800/80 border-gray-700 hover:bg-gray-700/60"
              : "bg-white border-gray-200 hover:bg-gray-50"
          } hover:shadow-md hover:-translate-y-1`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-xs font-medium uppercase tracking-wider ${
                isDarkMode ? "text-gray-400" : "text-gray-500"
              }`}>
                {stat.title}
              </p>
              <p className={`text-2xl font-bold mt-1 ${
                isDarkMode ? stat.darkText : stat.lightText
              }`}>
                {stat.value}
              </p>
            </div>
            <div className={`p-3 rounded-lg ${
              isDarkMode ? stat.darkBg : stat.lightBg
            } ${isDarkMode ? stat.darkIcon : stat.lightIcon}`}>
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StatsCards