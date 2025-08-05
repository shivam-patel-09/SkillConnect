import React, { useState } from 'react';
import { Menu, X, User, LogOut, Settings, Search } from 'lucide-react';
import { supabase } from '../config/supabase';

// interface NavbarProps {
//   currentPage: string;
//   navigate: (page: any) => void;
//   user: any;
// }

type Page = 'home' | 'login' | 'register' | 'browse' | 'profile' | 'skills' | 'connections';

interface NavbarProps {
  currentPage: Page;
  navigate: (page: Page) => void;
  user: any;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, navigate, user }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('home');
    setIsOpen(false);
  };

  const navItems = user ? [
    { name: 'Browse', page: 'browse', icon: Search },
    { name: 'My Skills', page: 'skills', icon: Settings },
    { name: 'Connections', page: 'connections', icon: User },
  ] : [];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => navigate('home')}
          >
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mr-3 group-hover:scale-105 transition-transform">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              SkillConnect
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => navigate(item.page)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === item.page
                    ? 'text-indigo-600 bg-indigo-50'
                    : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </button>
            ))}
          </div>

          {/* User Menu / Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => navigate('profile')}
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-50 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>Profile</span>
                </button>
                <button
                  onClick={handleSignOut}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => navigate('login')}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate('register')}
                  className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105"
                >
                  Get Started
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-indigo-600 hover:bg-gray-50 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-3 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  navigate(item.page);
                  setIsOpen(false);
                }}
                className={`flex items-center space-x-3 w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === item.page
                    ? 'text-indigo-600 bg-indigo-50'
                    : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </button>
            ))}
            
            {user ? (
              <>
                <button
                  onClick={() => {
                    navigate('profile');
                    setIsOpen(false);
                  }}
                  className="flex items-center space-x-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-50 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>Profile</span>
                </button>
                <button
                  onClick={handleSignOut}
                  className="flex items-center space-x-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    navigate('login');
                    setIsOpen(false);
                  }}
                  className="w-full px-3 py-2 text-left text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    navigate('register');
                    setIsOpen(false);
                  }}
                  className="w-full px-3 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all"
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

// import React, { useState } from 'react';
// import { Menu, X, User, LogOut, Settings, Search } from 'lucide-react';
// import { supabase } from '../config/supabase';

// type Page = 'home' | 'login' | 'register' | 'browse' | 'profile' | 'skills' | 'connections';

// interface NavbarProps {
//   currentPage: Page;
//   navigate: (page: Page) => void;
//   user: any;
//   toggleTheme: () => void;
//   isDarkMode: boolean;
// }

// export const Navbar: React.FC<NavbarProps> = ({ currentPage, navigate, user, toggleTheme, isDarkMode }) => {
//   const [isOpen, setIsOpen] = useState(false);

//   const handleSignOut = async () => {
//     await supabase.auth.signOut();
//     navigate('home');
//     setIsOpen(false);
//   };

//   const navItems = user ? [
//     { name: 'Browse', page: 'browse', icon: Search },
//     { name: 'My Skills', page: 'skills', icon: Settings },
//     { name: 'Connections', page: 'connections', icon: User },
//   ] : [];

//   return (
//     <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/90 backdrop-blur-md border-b border-gray-200 dark:border-slate-700">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <div
//             className="flex items-center cursor-pointer group"
//             onClick={() => navigate('home')}
//           >
//             <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mr-3 group-hover:scale-105 transition-transform">
//               <span className="text-white font-bold text-lg">S</span>
//             </div>
//             <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
//               SkillConnect
//             </span>
//           </div>

//           {/* Center navigation (Browse, My Skills, Connections) */}
//           <div className="hidden md:flex items-center space-x-6">
//             {navItems.map((item) => (
//               <button
//                 key={item.name}
//                 onClick={() => navigate(item.page)}
//                 className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
//                   currentPage === item.page
//                     ? 'text-indigo-600 bg-indigo-50 dark:bg-slate-800'
//                     : 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 hover:bg-gray-50 dark:hover:bg-slate-800'
//                 }`}
//               >
//                 <item.icon className="w-4 h-4" />
//                 <span>{item.name}</span>
//               </button>
//             ))}
//           </div>

//           {/* Right side buttons (theme toggle + profile + sign out / auth) */}
//           <div className="hidden md:flex items-center space-x-3">
//             <button
//               onClick={toggleTheme}
//               className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-purple-400 transition-colors"
//             >
//               {isDarkMode ? '☀️ Light' : '🌙 Dark'}
//             </button>

//             {user ? (
//               <>
//                 <button
//                   onClick={() => navigate('profile')}
//                   className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
//                 >
//                   <User className="w-4 h-4" />
//                   <span>Profile</span>
//                 </button>
//                 <button
//                   onClick={handleSignOut}
//                   className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 transition-colors"
//                 >
//                   <LogOut className="w-4 h-4" />
//                   <span>Sign Out</span>
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button
//                   onClick={() => navigate('login')}
//                   className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-indigo-600 transition-colors"
//                 >
//                   Sign In
//                 </button>
//                 <button
//                   onClick={() => navigate('register')}
//                   className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105"
//                 >
//                   Get Started
//                 </button>
//               </>
//             )}
//           </div>

//           {/* Mobile menu toggle button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-purple-400 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
//             >
//               {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700">
//           <div className="px-4 py-3 space-y-2">
//             {navItems.map((item) => (
//               <button
//                 key={item.name}
//                 onClick={() => {
//                   navigate(item.page);
//                   setIsOpen(false);
//                 }}
//                 className={`flex items-center space-x-3 w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
//                   currentPage === item.page
//                     ? 'text-indigo-600 bg-indigo-50 dark:bg-slate-800'
//                     : 'text-gray-600 dark:text-gray-300 hover:text-indigo-600 hover:bg-gray-50 dark:hover:bg-slate-800'
//                 }`}
//               >
//                 <item.icon className="w-4 h-4" />
//                 <span>{item.name}</span>
//               </button>
//             ))}

//             <button
//               onClick={() => {
//                 toggleTheme();
//                 setIsOpen(false);
//               }}
//               className="w-full px-3 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-purple-400 transition-colors"
//             >
//               {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
//             </button>

//             {user ? (
//               <>
//                 <button
//                   onClick={() => {
//                     navigate('profile');
//                     setIsOpen(false);
//                   }}
//                   className="flex items-center space-x-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
//                 >
//                   <User className="w-4 h-4" />
//                   <span>Profile</span>
//                 </button>
//                 <button
//                   onClick={handleSignOut}
//                   className="flex items-center space-x-3 w-full px-3 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-red-600 hover:bg-red-50 dark:hover:text-red-400 dark:hover:bg-red-900/20 transition-colors"
//                 >
//                   <LogOut className="w-4 h-4" />
//                   <span>Sign Out</span>
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button
//                   onClick={() => {
//                     navigate('login');
//                     setIsOpen(false);
//                   }}
//                   className="w-full px-3 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-indigo-600 transition-colors"
//                 >
//                   Sign In
//                 </button>
//                 <button
//                   onClick={() => {
//                     navigate('register');
//                     setIsOpen(false);
//                   }}
//                   className="w-full px-3 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all"
//                 >
//                   Get Started
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };


