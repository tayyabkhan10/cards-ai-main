
// 'use client';
 
// import { useState } from "react";
// import { Moon, Sun } from "lucide-react";
 
// export default function ThemeToggle() {
//   const [isDarkMode, setIsDarkMode] = useState(false);
 
//   // ===== THEME CLASSES =====
//   const themeClasses = isDarkMode 
//     ? "bg-slate-900 text-slate-100" 
//     : "bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 text-slate-800";
  
//   const cardClasses = isDarkMode
//     ? "bg-slate-800/50 border-slate-700/50 backdrop-blur-xl"
//     : "bg-white/80 border-white/50 backdrop-blur-xl shadow-xl shadow-indigo-500/5";
 
//   const inputClasses = isDarkMode
//     ? "bg-slate-700 border-slate-600 text-slate-100 placeholder-slate-400"
//     : "bg-white border-slate-200 text-slate-800 placeholder-slate-400";
 
//   const buttonSecondaryClasses = isDarkMode
//     ? "bg-slate-800 hover:bg-slate-700 text-slate-300"
//     : "bg-slate-100 hover:bg-slate-200 text-slate-700";
 
//   const textSecondaryClasses = isDarkMode
//     ? "text-slate-400"
//     : "text-slate-500";
 
//   const bgSecondaryClasses = isDarkMode
//     ? "bg-slate-800/50"
//     : "bg-slate-50";
 
//   // ===== RENDER =====
//   return (
//     <div className={`min-h-screen transition-colors duration-300 ${themeClasses}`}>
      
//       {/* ===== ANIMATED BACKGROUND ===== */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className={`absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl animate-pulse ${
//           isDarkMode ? 'bg-indigo-900/30' : 'bg-indigo-200/40'
//         }`} />
//         <div className={`absolute top-1/2 -left-20 w-96 h-96 rounded-full blur-3xl animate-pulse delay-1000 ${
//           isDarkMode ? 'bg-violet-900/20' : 'bg-violet-200/30'
//         }`} />
//         <div className={`absolute -bottom-20 right-1/3 w-72 h-72 rounded-full blur-3xl animate-pulse delay-500 ${
//           isDarkMode ? 'bg-purple-900/25' : 'bg-purple-200/35'
//         }`} />
//       </div>
 
//       {/* ===== HEADER WITH THEME TOGGLE ===== */}
//       <header className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${
//         isDarkMode ? 'bg-slate-900/80 border-slate-700' : 'bg-white/80 border-slate-200'
//       }`}>
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
//           <div className="flex items-center justify-between">
//             <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
//               Theme Toggle
//             </h1>
            
//             {/* Theme Toggle Button */}
//             <button
//               onClick={() => setIsDarkMode(!isDarkMode)}
//               className={`p-2.5 rounded-xl transition-all duration-300 ${
//                 isDarkMode 
//                   ? 'bg-slate-800 hover:bg-slate-700 text-yellow-400' 
//                   : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
//               }`}
//               title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
//             >
//               {isDarkMode ? (
//                 <Sun className="w-5 h-5" />
//               ) : (
//                 <Moon className="w-5 h-5" />
//               )}
//             </button>
//           </div>
//         </div>
//       </header>
 
//       {/* ===== MAIN CONTENT ===== */}
//       <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-12">
        
//         {/* Card Example 1 */}
//         <div className={`${cardClasses} rounded-2xl border p-6 sm:p-8 mb-6`}>
//           <h2 className="text-2xl font-bold mb-4">
//             Light & Dark Mode Example
//           </h2>
//           <p className={`${textSecondaryClasses} mb-6`}>
//             This component automatically switches between light and dark themes. 
//             Click the sun/moon icon in the header to toggle the theme.
//           </p>
          
//           <div className="space-y-4">
//             <input
//               type="text"
//               placeholder="Type something..."
//               className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all ${inputClasses}`}
//             />
            
//             <button
//               className="w-full px-6 py-3 bg-gradient-to-r from-indigo-500 to-violet-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
//             >
//               Primary Button
//             </button>
            
//             <button
//               className={`w-full px-6 py-3 rounded-lg font-medium transition-all ${buttonSecondaryClasses}`}
//             >
//               Secondary Button
//             </button>
//           </div>
//         </div>
 
//         {/* Card Example 2 */}
//         <div className={`${cardClasses} rounded-2xl border p-6 sm:p-8 mb-6`}>
//           <h3 className="text-xl font-bold mb-4">Color Contrast Test</h3>
          
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             {/* Light Theme Preview */}
//             <div className="bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 border border-slate-200 rounded-lg p-6">
//               <p className="text-sm font-medium text-slate-500 mb-2">Light Mode</p>
//               <div className="space-y-2">
//                 <div className="text-sm text-slate-800">Primary text - High contrast</div>
//                 <div className="text-sm text-slate-500">Secondary text - Medium contrast</div>
//                 <div className="text-sm text-slate-400">Tertiary text - Low contrast</div>
//               </div>
//             </div>
 
//             {/* Dark Theme Preview */}
//             <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-6">
//               <p className="text-sm font-medium text-slate-400 mb-2">Dark Mode</p>
//               <div className="space-y-2">
//                 <div className="text-sm text-slate-100">Primary text - High contrast</div>
//                 <div className="text-sm text-slate-400">Secondary text - Medium contrast</div>
//                 <div className="text-sm text-slate-600">Tertiary text - Low contrast</div>
//               </div>
//             </div>
//           </div>
//         </div>
 
//         {/* Card Example 3 - Color Palette */}
//         <div className={`${cardClasses} rounded-2xl border p-6 sm:p-8`}>
//           <h3 className="text-xl font-bold mb-6">Adaptive Color Palette</h3>
          
//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//             {/* Primary Colors */}
//             <div className="space-y-2">
//               <div className="w-full aspect-square bg-gradient-to-br from-indigo-500 to-violet-600 rounded-lg" />
//               <p className="text-sm font-medium">Primary</p>
//               <p className={`text-xs ${textSecondaryClasses}`}>Indigo to Violet</p>
//             </div>
 
//             {/* Success Colors */}
//             <div className="space-y-2">
//               <div className={`w-full aspect-square rounded-lg ${isDarkMode ? 'bg-emerald-900/40 border border-emerald-700' : 'bg-emerald-100'}`} />
//               <p className="text-sm font-medium">Success</p>
//               <p className={`text-xs ${textSecondaryClasses}`}>Emerald</p>
//             </div>
 
//             {/* Warning Colors */}
//             <div className="space-y-2">
//               <div className={`w-full aspect-square rounded-lg ${isDarkMode ? 'bg-amber-900/40 border border-amber-700' : 'bg-amber-100'}`} />
//               <p className="text-sm font-medium">Warning</p>
//               <p className={`text-xs ${textSecondaryClasses}`}>Amber</p>
//             </div>
 
//             {/* Danger Colors */}
//             <div className="space-y-2">
//               <div className={`w-full aspect-square rounded-lg ${isDarkMode ? 'bg-red-900/40 border border-red-700' : 'bg-red-100'}`} />
//               <p className="text-sm font-medium">Danger</p>
//               <p className={`text-xs ${textSecondaryClasses}`}>Red</p>
//             </div>
//           </div>
//         </div>
//       </main>
 
//       {/* ===== CSS UTILITIES ===== */}
//       <style jsx>{`
//         .delay-500 {
//           animation-delay: 500ms;
//         }
        
//         .delay-1000 {
//           animation-delay: 1000ms;
//         }
//       `}</style>
//     </div>
//   );
// }




"use client";

import { useTheme } from "@/context/theme-provider";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-50 p-2.5 rounded-xl bg-white/80 dark:bg-slate-800/80 
                 border border-slate-200 dark:border-slate-700 backdrop-blur-sm
                 text-slate-600 dark:text-yellow-400
                 hover:bg-slate-100 dark:hover:bg-slate-700
                 transition-all duration-300 shadow-lg"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
    </button>
  );
}