import type { CreatorStat } from "@/lib/creator";

type RateRowsProps = {
  rows: CreatorStat[];
};

// Label on the left, value on the right, thin dividers.
export default function RateRows({ rows }: RateRowsProps) {
  return (
    <dl>
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-foreground/10 py-3 first:border-t-0 first:pt-0"
        >
          <dt className="text-foreground">{row.label}</dt>
          <dd className="text-muted">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
