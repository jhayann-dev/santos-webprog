import { Outlet } from 'react-router-dom';
import NavBar from './NavBar';
import Footer from './Footer';

const Layout = () => {
  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 flex flex-col">
      <NavBar />
      
      <main className="grow pb-2 pt-4">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;