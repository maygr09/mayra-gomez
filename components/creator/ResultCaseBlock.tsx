import MediaGallery from "@/components/artist/MediaGallery";
import PlatformIcon from "@/components/creator/PlatformIcon";
import ResultVideo from "@/components/creator/ResultVideo";
import StatGrid from "@/components/creator/StatGrid";
import ArrowLink from "@/components/ui/ArrowLink";
import {
  combinedViews,
  formatCount,
  visibleMetrics,
  type ResultCase,
} from "@/lib/creator";

type ResultCaseBlockProps = {
  resultCase: ResultCase;
};

const labelClassName =
  "text-xs font-medium uppercase tracking-[0.2em] text-lavender-600";

// One success case: video on one side, stats and strategy on the other
// (stacked on mobile), then optional analytics screenshots as evidence.
export default function ResultCaseBlock({ resultCase }: ResultCaseBlockProps) {
  const {
    title,
    category,
    headline,
    description,
    strategy,
    video,
    platforms,
    screenshots,
    updatedAt,
    reach,
  } = resultCase;

  return (
    <article>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[16rem_1fr] md:gap-16">
        <div className="w-56 md:w-full">
          <ResultVideo title={title} video={video} />
        </div>

        <div className="min-w-0">
          <p className={labelClassName}>
            {category}
            {reach === "organic" && " · Organic Performance"}
          </p>
          <h3 className="font-headline mt-3 text-3xl text-foreground md:text-4xl">
            {headline}
          </h3>
          <p className="mt-3 text-base leading-7 text-muted">
            {title} — {description}
          </p>

          <p className="mt-8 text-xs uppercase tracking-[0.2em] text-muted">
            Combined views
          </p>
          <p className="font-headline text-5xl text-foreground md:text-6xl">
            {formatCount(combinedViews(resultCase))}
          </p>

          <ul className="mt-6">
            {platforms.map((platform) => (
              <li
                key={platform.name}
                className="border-t border-foreground/10 py-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
                  <span className="flex items-center gap-2 text-foreground">
                    <PlatformIcon name={platform.name} />
                    {platform.name}
                  </span>
                  <span className="font-headline text-2xl text-foreground">
                    {formatCount(platform.views)} views
                  </span>
                  {platform.href && (
                    <ArrowLink href={platform.href} external>
                      View post
                    </ArrowLink>
                  )}
                </div>

                {visibleMetrics(platform.metrics).length > 0 && (
                  <div className="mt-4">
                    <StatGrid
                      stats={visibleMetrics(platform.metrics)}
                      size="md"
                    />
                  </div>
                )}
              </li>
            ))}
          </ul>

          <p className={`mt-6 ${labelClassName}`}>Creative approach</p>
          <p className="mt-2 text-base leading-7 text-muted">{strategy}</p>

          <p className="mt-6 text-xs text-muted">Updated {updatedAt}</p>
        </div>
      </div>

      {screenshots.length > 0 && (
        <div className="mt-12">
          <p className={`mb-4 ${labelClassName}`}>Analytics</p>
          <MediaGallery
            media={screenshots.map(({ alt, src }) => ({
              type: "image" as const,
              alt,
              src,
            }))}
          />
        </div>
      )}
    </article>
  );
}
