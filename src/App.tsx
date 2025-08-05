// import React, { useEffect, useState } from 'react';
// import { supabase } from './config/supabase';
// import { AuthProvider } from './contexts/AuthContext';
// import { Navbar } from './components/Navbar';
// import { HomePage } from './pages/HomePage';
// import { LoginPage } from './pages/LoginPage';
// import { RegisterPage } from './pages/RegisterPage';
// import { BrowsePage } from './pages/BrowsePage';
// import { ProfilePage } from './pages/ProfilePage';
// import { SkillsPage } from './pages/SkillsPage';
// import { ConnectionsPage } from './pages/ConnectionsPage';

// type Page = 'home' | 'login' | 'register' | 'browse' | 'profile' | 'skills' | 'connections';

// function App() {
//   const [currentPage, setCurrentPage] = useState<Page>('home');
//   const [user, setUser] = useState<any>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Get initial session
//     supabase.auth.getSession().then(({ data: { session } }) => {
//       setUser(session?.user ?? null);
//       setLoading(false);
//     });

//     // Listen for auth changes
//     const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
//       setUser(session?.user ?? null);
//     });

//     return () => subscription.unsubscribe();
//   }, []);

//   const navigate = (page: Page) => {
//     setCurrentPage(page);
//   };

//   const renderPage = () => {
//     switch (currentPage) {
//       case 'home':
//         return <HomePage navigate={navigate} user={user} />;
//       case 'login':
//         return <LoginPage navigate={navigate} />;
//       case 'register':
//         return <RegisterPage navigate={navigate} />;
//       case 'browse':
//         return <BrowsePage navigate={navigate} user={user} />;
//       case 'profile':
//         return <ProfilePage navigate={navigate} user={user} />;
//       case 'skills':
//         return <SkillsPage navigate={navigate} user={user} />;
//       case 'connections':
//         return <ConnectionsPage navigate={navigate} user={user} />;
//       default:
//         return <HomePage navigate={navigate} user={user} />;
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
//       </div>
//     );
//   }

//   return (
//     <AuthProvider>
//       <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
//         <Navbar currentPage={currentPage} navigate={navigate} user={user} />
//         <main className="pt-16">
//           {renderPage()}
//         </main>
//       </div>
//     </AuthProvider>
//   );
// }

// export default App;

import React, { useEffect, useState } from 'react';
import { supabase } from './config/supabase';
import { AuthProvider } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { BrowsePage } from './pages/BrowsePage';
import { ProfilePage } from './pages/ProfilePage';
import { SkillsPage } from './pages/SkillsPage';
import { ConnectionsPage } from './pages/ConnectionsPage';

type Page = 'home' | 'login' | 'register' | 'browse' | 'profile' | 'skills' | 'connections';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const navigate = (page: Page) => {
    setCurrentPage(page);
  };

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const newMode = !prev;
      localStorage.setItem('theme', newMode ? 'dark' : 'light');
      return newMode;
    });
  };

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage navigate={navigate} user={user} />;
      case 'login': return <LoginPage navigate={navigate} />;
      case 'register': return <RegisterPage navigate={navigate} />;
      case 'browse': return <BrowsePage navigate={navigate} user={user} />;
      case 'profile': return <ProfilePage navigate={navigate} user={user} />;
      case 'skills': return <SkillsPage navigate={navigate} user={user} />;
      case 'connections': return <ConnectionsPage navigate={navigate} user={user} />;
      default: return <HomePage navigate={navigate} user={user} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 text-gray-900 dark:text-slate-100">
        <Navbar currentPage={currentPage} navigate={navigate} user={user} toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
        <main className="pt-16">
          {renderPage()}
        </main>
      </div>
    </AuthProvider>
  );
}

export default App;

