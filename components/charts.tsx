import { languageColor } from "@/lib/github";

/* ---------- 言語ドーナツチャート ---------- */

export function LanguageDonut({ totals }: { totals: Record<string, number> }) {
  const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((sum, [, bytes]) => sum + bytes, 0);

  if (total === 0) {
    return <p className="text-sm text-muted">NO DATA — 言語データ未取得</p>;
  }

  const R = 70;
  const CIRC = 2 * Math.PI * R;
  const segments = entries.map(([lang, bytes], i) => {
    const frac = bytes / total;
    // 手前のセグメントの合計ぶんだけずらして描く
    const before = entries.slice(0, i).reduce((sum, [, b]) => sum + b, 0);
    return {
      lang,
      frac,
      dash: frac * CIRC,
      offset: (before / total) * CIRC,
      color: languageColor(lang),
    };
  });

  return (
    <div className="flex flex-wrap items-center gap-8">
      <svg
        viewBox="0 0 180 180"
        className="h-44 w-44 -rotate-90"
        role="img"
        aria-label="言語比率"
      >
        <circle
          cx="90"
          cy="90"
          r={R}
          fill="none"
          stroke="rgba(179,255,0,0.08)"
          strokeWidth="18"
        />
        {segments.map((s) => (
          <circle
            key={s.lang}
            className="donut-seg"
            cx="90"
            cy="90"
            r={R}
            fill="none"
            stroke={s.color}
            strokeWidth="18"
            strokeDasharray={`${s.dash} ${CIRC - s.dash}`}
            strokeDashoffset={-s.offset}
          />
        ))}
      </svg>
      <ul className="space-y-2 text-sm">
        {segments.map((s) => (
          <li key={s.lang} className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-3"
              style={{ backgroundColor: s.color }}
            />
            <span className="text-ink">{s.lang}</span>
            <span className="text-muted">{(s.frac * 100).toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- アクティビティ・バーチャート ---------- */

export function ActivityBars({
  counts,
  labels,
}: {
  counts: number[];
  labels: string[];
}) {
  const max = Math.max(1, ...counts);
  const W = 640;
  const H = 160;
  const gap = 6;
  const barW = (W - gap * (counts.length - 1)) / counts.length;
  const empty = counts.every((c) => c === 0);

  return (
    <svg
      viewBox={`0 0 ${W} ${H + 24}`}
      className="w-full"
      role="img"
      aria-label="直近のアクティビティ"
    >
      {empty && (
        <text
          x={W / 2}
          y={H / 2}
          textAnchor="middle"
          fontSize="13"
          letterSpacing="4"
          fill="var(--muted)"
        >
          ── NO RECENT ACTIVITY ──
        </text>
      )}
      {counts.map((count, i) => {
        const h = Math.max(2, (count / max) * H);
        const x = i * (barW + gap);
        return (
          <g key={i}>
            <rect
              className="bar-grow"
              x={x}
              y={H - h}
              width={barW}
              height={h}
              fill={count > 0 ? "var(--neon)" : "rgba(179,255,0,0.12)"}
              opacity={count > 0 ? 0.85 : 1}
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <title>{`${labels[i]}: ${count} イベント`}</title>
            </rect>
            {i % 3 === 0 && (
              <text
                x={x + barW / 2}
                y={H + 16}
                textAnchor="middle"
                fontSize="9"
                fill="var(--muted)"
              >
                {labels[i]}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- 装飾レーダー ---------- */

export function Radar() {
  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28" aria-hidden>
      {[18, 34, 50].map((r) => (
        <circle
          key={r}
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="rgba(179,255,0,0.25)"
          strokeWidth="1"
        />
      ))}
      <line
        x1="10"
        y1="60"
        x2="110"
        y2="60"
        stroke="rgba(179,255,0,0.15)"
        strokeWidth="1"
      />
      <line
        x1="60"
        y1="10"
        x2="60"
        y2="110"
        stroke="rgba(179,255,0,0.15)"
        strokeWidth="1"
      />
      <g className="radar-sweep">
        <path
          d="M60 60 L60 10 A50 50 0 0 1 95 25 Z"
          fill="url(#sweep)"
          opacity="0.5"
        />
      </g>
      <defs>
        <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--neon)" stopOpacity="0.8" />
          <stop offset="100%" stopColor="var(--neon)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="78" cy="42" r="2.5" fill="var(--blue)" />
      <circle cx="45" cy="75" r="2" fill="var(--amber)" />
    </svg>
  );
}
