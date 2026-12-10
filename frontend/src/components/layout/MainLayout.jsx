import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
function useScrollManager() {
  const {
    pathname,
    hash
  } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({
        top: 0
      });
      return undefined;
    }
    const id = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({
        behavior: 'smooth'
      });
    }, 120);
    return () => clearTimeout(id);
  }, [pathname, hash]);
}
export default function MainLayout() {
  useScrollManager();
  return <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>;
}
