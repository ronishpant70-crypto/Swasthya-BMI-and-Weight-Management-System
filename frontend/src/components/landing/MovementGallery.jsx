import Container from "../layout/Container";

const posters = [
  {
    src: "/images/mind-belief-training.jpg",
    alt: "Vintage monochrome bodybuilding poster with the message: The body achieves what the mind believes.",
    caption: "Strength starts with intention.",
  },
  {
    src: "/images/just-miles-run.jpg",
    alt: "Runner following a route through a stadium, with distance, duration, pace, calories, and elevation shown on the poster.",
    caption: "Progress is built one mile at a time.",
  },
];

export default function MovementGallery() {
  return (
    <section aria-labelledby="movement-heading" className="py-12 sm:py-16">
      <Container>
        <div className="mb-7 max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] text-brand-500 uppercase">
            In motion
          </p>
          <h2
            id="movement-heading"
            className="mt-2 text-2xl font-extrabold tracking-tight text-slate-100 sm:text-3xl"
          >
            Move at your pace.
          </h2>
          <p className="mt-2 text-slate-300">
            Make space for strength, distance, and the progress that feels right for you.
          </p>
        </div>

        <div className="grid items-start gap-5 md:grid-cols-2 md:gap-7">
          {posters.map((poster) => (
            <figure
              key={poster.src}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-2 sm:rounded-3xl sm:p-3"
            >
              <img
                src={poster.src}
                alt={poster.alt}
                loading="lazy"
                decoding="async"
                className="mx-auto block h-auto max-h-[72rem] w-full rounded-xl object-contain sm:rounded-2xl"
              />
              <figcaption className="px-3 py-3 text-sm font-semibold text-slate-300 sm:px-4">
                {poster.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
