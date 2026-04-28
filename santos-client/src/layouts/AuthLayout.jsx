import { Outlet } from 'react-router-dom';
import cover from '../assets/cover.png';

const AuthLayout = () => {
  return (
    <section className="min-h-screen bg-zinc-100 text-zinc-900">
      <div className="grid min-h-screen w-full lg:grid-cols-[1fr_0.95fr]">
        <div className="relative hidden lg:block border-r-2 border-zinc-300">
          <img
            src={cover}
            alt="Portfolio Preview"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <main className="flex items-center bg-zinc-50 px-6 py-10 sm:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-md">
            <Outlet />
          </div>
        </main>

      </div>
    </section>
  );
};

export default AuthLayout;