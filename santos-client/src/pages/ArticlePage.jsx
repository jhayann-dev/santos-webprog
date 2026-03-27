import Button from '../components/Button';

const ArticlePage = () => {
  return (
    <div className="flex w-full flex-col gap-6">
      
      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-stretch">
          
          <div className="flex flex-1 flex-col justify-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Blog & Tips
            </p>

            <h1 className="max-w-xl text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
              Insights on Web Design, UI/UX & Productivity
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
              Short guides, tutorials, and notes from my projects and experiments in design.
            </p>

            <div className="mt-6">
              <Button to="/">Back Home</Button>
            </div>
          </div>

          <div className="flex flex-1">
            <div className="w-full overflow-hidden rounded-3xl border-2 border-zinc-900">
              <img
                src="/assets/blog-hero.png"
                alt="Blog Hero"
                className="h-full w-full object-cover lg:h-100"
              />
            </div>
          </div>

        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          
          {[
            {
              title: 'Wireframe Layout Basics',
              description: 'Tips for planning clean and structured web layouts.',
              img: '/assets/article-1.png',
            },
            {
              title: 'Designing Intuitive Interfaces',
              description: 'Best practices for UI/UX design that delights users.',
              img: '/assets/article-2.png',
            },
            {
              title: 'Responsive Web Development',
              description: 'Making websites that look great on all devices.',
              img: '/assets/article-3.png',
            },
            {
              title: 'Productivity in Design Workflow',
              description: 'How to manage projects efficiently as a designer.',
              img: '/assets/article-4.png',
            },
          ].map((article, i) => (
            <article
              key={i}
              className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4"
            >
              

              <div className="overflow-hidden rounded-[1.25rem] border-2 border-zinc-900">
                <img
                  src={article.img}
                  alt={article.title}
                  className="aspect-4/3 w-full object-cover"
                />
              </div>

              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Article {i + 1}
              </p>

              <h3 className="mt-2 text-lg font-semibold text-zinc-900">
                {article.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-600">
                {article.description}
              </p>

              <Button className="mt-4">Read More</Button>
            </article>
          ))}

        </div>
      </section>

    </div>
  );
};

export default ArticlePage;