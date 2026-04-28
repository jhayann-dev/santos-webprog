import Button from '../../components/Button';

const AboutPage = () => {
  return (
    <div className="flex w-full flex-col gap-6">
      
      {/* Hero */}
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          
          {/* IMAGE */}
          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
            <div className="overflow-hidden rounded-[1.25rem]">
              <img
                src="/assets/about.png"
                alt="About Me"
                className="h-72 w-full object-cover"
              />
            </div>
          </div>

          {/* TEXT */}
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              About Me
            </p>

            <h1 className="max-w-xl text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
              Designer & Developer with a passion for clean layouts
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
              I specialize in crafting responsive websites, user-friendly interfaces, and
              visually appealing layouts. With 5 years of experience, I’ve helped clients
              bring their ideas to life.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/" variant="primary">
                Back Home
              </Button>
              <Button to="/articles">View Articles</Button>
            </div>
          </div>

        </div>
      </section>

      {/* Stats */}
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          
          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5 text-center">
            <p className="text-2xl font-bold text-zinc-900">5</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Years Experience
            </p>
          </div>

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
            <p className="text-2xl font-bold text-zinc-900">10</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Skills
            </p>
          </div>

        </div>
      </section>

      {/* Experience / Skills */}
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          
          {/* EXPERIENCE */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Experience
            </p>

            <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
              What I’ve worked on
            </h2>

            <div className="mt-6 space-y-4">
              <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                <h3 className="text-lg font-semibold text-zinc-900">Web Design</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Building responsive, modern, and visually clean websites.
                </p>
              </article>

              <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                <h3 className="text-lg font-semibold text-zinc-900">UI/UX Design</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Creating intuitive interfaces that delight users.
                </p>
              </article>

              <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                <h3 className="text-lg font-semibold text-zinc-900">Prototyping</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Quick wireframes and mockups to visualize concepts early.
                </p>
              </article>
            </div>
          </div>

          {/* SKILLS (WITH IMAGES) */}
          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Tools & Skills
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              
              <div className="rounded-2xl border border-zinc-300 bg-zinc-50 p-3 text-center transition hover:scale-105">
                <img src="/assets/figma.png" alt="Figma" className="mx-auto h-30 w-30 object-contain" />
                <p className="mt-2 text-xs font-medium text-zinc-700">Figma</p>
              </div>

              <div className="rounded-2xl border border-zinc-300 bg-zinc-50 p-3 text-center transition hover:scale-105">
                <img src="/assets/react.png" alt="React" className="mx-auto h-30 w-30 object-contain" />
                <p className="mt-2 text-xs font-medium text-zinc-700">React</p>
              </div>

              <div className="rounded-2xl border border-zinc-300 bg-zinc-50 p-3 text-center transition hover:scale-105">
                <img src="/assets/tailwind.png" alt="Tailwind" className="mx-auto h-30 w-30 object-contain" />
                <p className="mt-2 text-xs font-medium text-zinc-700">Tailwind</p>
              </div>

              <div className="rounded-2xl border border-zinc-300 bg-zinc-50 p-3 text-center transition hover:scale-105">
                <img src="/assets/javascript.png" alt="JavaScript" className="mx-auto h-30 w-30 object-contain" />
                <p className="mt-2 text-xs font-medium text-zinc-700">JavaScript</p>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default AboutPage;