type ChapterAward = {
  id: "silver" | "bronze";
  title: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  viewBox: string;
  shapes: string[];
};

const AWARDS: ChapterAward[] = [
  {
    id: "silver",
    title: "2024–2025 Silver Chapter Award",
    image: "/images/awards/silver-chapter-award.png",
    imageWidth: 537,
    imageHeight: 671,
    viewBox: "60 48 415 415",
    shapes: [
      "M267.5 53 418.5 91 418.5 289 C410 352 354 414 267.5 444 C181 414 125 352 116 289 L116 91 Z",
      "M60 252 Q267.5 204 475 252 L458 338 Q267.5 292 78 338 Z",
    ],
  },
  {
    id: "bronze",
    title: "2025–2026 Bronze Chapter Award",
    image: "/images/awards/bronze-chapter-award.png",
    imageWidth: 400,
    imageHeight: 400,
    viewBox: "0 0 400 400",
    shapes: [
      "M200 28 331 61 331 236 C322 298 275 350 200 372 C125 350 78 298 69 236 L69 61 Z",
      "M20 210 Q200 169 380 210 L370 269 Q200 228 30 269 Z",
    ],
  },
];

export default function ChapterAwards() {
  return (
    <section className="border-t border-slate-200 bg-slate-50 py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Chapter Awards
          </h2>
          <p className="mt-2 text-slate-600">
            Celebrating recent recognition from SHPE&apos;s National Chapter
            Program.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {AWARDS.map((award) => (
            <article
              key={award.id}
              className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-7 text-center shadow-sm"
            >
              <svg
                aria-labelledby={`${award.id}-award-title`}
                className="h-64 w-full max-w-[280px] drop-shadow-sm"
                role="img"
                viewBox={award.viewBox}
                xmlns="http://www.w3.org/2000/svg"
              >
                <title id={`${award.id}-award-title`}>{award.title}</title>
                <defs>
                  <clipPath id={`${award.id}-award-shape`}>
                    {award.shapes.map((shape) => (
                      <path key={shape} d={shape} />
                    ))}
                  </clipPath>
                </defs>
                <image
                  clipPath={`url(#${award.id}-award-shape)`}
                  height={award.imageHeight}
                  href={award.image}
                  preserveAspectRatio="xMidYMid meet"
                  width={award.imageWidth}
                  x="0"
                  y="0"
                />
              </svg>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {award.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
