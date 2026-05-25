// // components/navbar.tsx
// 'use client';

// import { useState } from 'react';

// export default function Navbar() {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const navLinks = [
//     { href: '/', label: 'Home' },
//     { href: '/about', label: 'About',},
//     { href: '/features', label: 'Features' },
//     { href: '/dashboard', label: 'Dashboard' },
//     { href: '/contact', label: 'Contact' },
//   ];

//   return (
//     <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
//       <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
          
//           {/* Logo */}
//           <a href="/" className="w-28 h-28 font-bold text-gray-900 hover:text-purple-600">
//             <img src="LOGO1.png" alt="logo" />
//           </a>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             {navLinks.map((link) => (
//               <a
//                 key={link.label}
//                 href={link.href}
//                 className={`font-medium transition-colors pb-0.5 hover:scale-105 hover:border-b hover:border-b-[1.5px] transition duration-600 hover:border-b-purple-600 hover:translate-y-0.5" `}
//               >
//                 {link.label}
//               </a>
//             ))}
//           </div>

//           {/* Desktop Auth Buttons */}
//           <div className="hidden md:flex items-center space-x-4">
//             <a href="/login">
//              <button className="text-gray-600 hover:text-gray-900 font-medium px-3 py-2">
//               Login
//             </button>
//             </a>
//             <a href="/login">
//              <button className="bg-purple-600 hover:bg-purple-400 text-white px-6 py-2.5 rounded-lg font-medium transition-colors">
//               Sign Up
//             </button>
//             </a>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden p-2 text-gray-600 hover:text-gray-900"
//             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//             aria-label="Toggle menu"
//           >
//             {isMobileMenuOpen ? (
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             ) : (
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//               </svg>
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <div className="md:hidden border-t border-gray-100 bg-white">
//           <div className="px-4 py-3 space-y-1">
//             {navLinks.map((link) => (
//               <a
//                 key={link.label}
//                 href={link.href}
//                 onClick={() => setIsMobileMenuOpen(false)}
//                 className={`block px-4 py-3 rounded-lg font-medium hover:underline `}
//               >
//                 {link.label}
//               </a>
//             ))}
//             <div className="pt-3 mt-3 border-t border-gray-100 space-y-2">
//               <a href="/login">
//               <button
//                 onClick={() => setIsMobileMenuOpen(false)}
//                 className="w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
//                 Login
//               </button>
//               </a>
//               <a href="/login">
//                 <button onClick={() => setIsMobileMenuOpen(false)} className="w-full bg-purple-600 hover:bg-purple-400 text-white px-4 py-3 rounded-lg font-medium">
//                 Sign Up
//               </button>
//               </a>
              
//             </div>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }













'use client';

import { useState } from 'react';
import { useSession, signOut } from 'next-auth/react'; // Next-Auth functions handles kiye

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data: session, status } = useSession(); // Session state nikaali

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/features', label: 'Features' },
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <a href="/" className="w-28 h-28 font-bold text-gray-900 hover:text-purple-600 flex items-center">
            <img src="LOGO1.png" alt="logo" />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-medium text-gray-600 hover:text-purple-600 transition-colors pb-0.5 hover:scale-105 hover:border-b hover:border-b-[1.5px] transition duration-600 hover:border-b-purple-600 hover:translate-y-0.5"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Auth / Profile Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {status === "loading" ? (
              <span className="text-sm text-gray-400">Loading...</span>
            ) : session ? (
              /* ✅ JAB USER LOGGED IN HAI (DESKTOP) */
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-700">
                  Hi, <span className="text-purple-600 font-semibold">{session.user?.name || "User"}</span>
                </span>
                <button 
                  onClick={() => signOut({ callbackUrl: "/login" })} // Automatic cookie/JWT clear karega
                  className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-medium transition-colors text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              /* ❌ JAB USER LOGGED OUT HAI (DESKTOP) */
              <>
                <a href="/login">
                  <button className="text-gray-600 hover:text-gray-900 font-medium px-3 py-2">
                    Login
                  </button>
                </a>
                <a href="/login">
                  <button className="bg-purple-600 hover:bg-purple-400 text-white px-6 py-2.5 rounded-lg font-medium transition-colors">
                    Sign Up
                  </button>
                </a>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-gray-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 rounded-lg font-medium hover:bg-gray-50 text-gray-700"
              >
                {link.label}
              </a>
            ))}
            
            <div className="pt-3 mt-3 border-t border-gray-100 space-y-2">
              {status !== "loading" && (
                session ? (
                  /* ✅ JAB USER LOGGED IN HAI (MOBILE) */
                  <div className="px-4 py-2 space-y-3">
                    <p className="text-sm text-gray-600">
                      Logged in as: <span className="font-semibold text-purple-600">{session.user?.name}</span>
                    </p>
                    <button 
                      onClick={() => { setIsMobileMenuOpen(false); signOut({ callbackUrl: "/login" }); }}
                      className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-lg font-medium text-center block"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  /* ❌ JAB USER LOGGED OUT HAI (MOBILE) */
                  <>
                    <a href="/login" onClick={() => setIsMobileMenuOpen(false)} className="block">
                      <button className="w-full text-left px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg font-medium">
                        Login
                      </button>
                    </a>
                    <a href="/login" onClick={() => setIsMobileMenuOpen(false)} className="block">
                      <button className="w-full bg-purple-600 hover:bg-purple-400 text-white px-4 py-3 rounded-lg font-medium">
                        Sign Up
                      </button>
                    </a>
                  </>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}