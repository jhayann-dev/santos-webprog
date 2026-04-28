import Button from '../../components/Button';

const HomePage = () => {

  const projects = [
    {
      id: 1,
      title: 'Portfolio Website',
      description: 'A modern portfolio website showcasing projects and skills.',
      image: '/assets/project1.jpg', 
    },
    {
      id: 2,
      title: 'E-commerce Platform',
      description: 'A responsive online store with smooth shopping experience.',
      image: '/assets/project2.jpg', 
    },
    {
      id: 3,
      title: 'Dashboard App',
      description: 'An intuitive dashboard for monitoring analytics and data.',
      image: '/assets/project3.jpg', 
    },
  ];

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Hero Section */}
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Welcome
            </p>

            <h1 className="max-w-xl text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
              Hi, I’m Jhayann Santos, a Web & UI Designer
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
              I create clean, responsive websites and intuitive interfaces that help businesses
              shine online. Explore my work and learn more about my journey.
            </p>

            <div className="mt-6">
              <Button to="/about" variant="primary">
                About Me
              </Button>
            </div>
          </div>

          <div className="flex items-center justify-center">
          <img
            src="/assets/profile.png" 
            alt="Profile"
            className="h-70 w-auto object-cover"
          />
        </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Portfolio Stats
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
            A quick snapshot of my work
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5 text-center">
            <p className="text-2xl font-bold text-zinc-900">50+</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Projects
            </p>
          </div>

          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5 text-center">
            <p className="text-2xl font-bold text-zinc-900">20</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Clients
            </p>
          </div>

          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5 text-center">
            <p className="text-2xl font-bold text-zinc-900">5</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Years Experience
            </p>
          </div>

          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5 text-center">
            <p className="text-2xl font-bold text-zinc-900">10</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Skills Mastered
            </p>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Featured Work
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
            Highlights of My Work
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4"
            >
              <div className="overflow-hidden rounded-xl shadow-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
              </div>

              <h3 className="mt-4 text-lg font-semibold text-zinc-900">
                {project.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-zinc-600">
                {project.description}
              </p>

              <Button className="mt-4" variant="primary">
                View Project
              </Button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;