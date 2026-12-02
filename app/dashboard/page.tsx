import type { Metadata } from "next";
import { ActivityBars, LanguageDonut, Radar } from "@/components/charts";
import {
  GhEvent,
  calcPlayerStats,
  formatDateJa,
  formatDateTimeJa,
  getEvents,
  getLanguageTotals,
  getRepos,
  getUser,
  languageColor,
} from "@/lib/github";

export const metadata: Metadata = {
  title: "DASHBOARD // TsuchiyaHaruki",
  description: "GitHub アクティビティを可視化したコマンドセンター。",
};

const DAYS_SHOWN = 21;

function eventsPerDay(events: GhEvent[]): { counts: number[]; labels: string[] } {
  const counts = new Array<number>(DAYS_SHOWN).fill(0);
  const labels: string[] = [];
  const dayMs = 86400000;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < DAYS_SHOWN; i++) {
    const d = new Date(today.getTime() - (DAYS_SHOWN - 1 - i) * dayMs);
    labels.push(`${d.getMonth() + 1}/${d.getDate()}`);
  }
  for (const ev of events) {
    const diff = Math.floor(
      (today.getTime() - new Date(ev.created_at).setHours(0, 0, 0, 0)) / dayMs
    );
    const idx = DAYS_SHOWN - 1 - diff;
    if (idx >= 0 && idx < DAYS_SHOWN) counts[idx]++;
  }
  return { counts, labels };
}

function describeEvent(ev: GhEvent): string {
  const repo = ev.repo.name.split("/")[1] ?? ev.repo.name;
  switch (ev.type) {
    case "PushEvent": {
      const n = ev.payload.commits?.length ?? 0;
      return `PUSH → ${repo} (${n} commit${n === 1 ? "" : "s"})`;
    }
    case "CreateEvent":
      return `CREATE ${ev.payload.ref_type ?? ""} → ${repo}`;
    case "DeleteEvent":
      return `DELETE ${ev.payload.ref_type ?? ""} → ${repo}`;
    case "ForkEvent":
      return `FORK → ${repo}`;
    case "WatchEvent":
      return `STAR → ${repo}`;
    case "IssuesEvent":
      return `ISSUE ${ev.payload.action ?? ""} → ${repo}`;
    case "PullRequestEvent":
      return `PR ${ev.payload.action ?? ""} → ${repo}`;
    case "PublicEvent":
      return `PUBLIC → ${repo}`;
    default:
      return `${ev.type.replace("Event", "").toUpperCase()} → ${repo}`;
  }
}

export default async function Dashboard() {
  const [user, repos, events] = await Promise.all([
    getUser(),
    getRepos(),
    getEvents(),
  ]);
  const [langTotals, stats] = await Promise.all([
    getLanguageTotals(repos),
    Promise.resolve(calcPlayerStats(user, repos)),
  ]);
  const activity = eventsPerDay(events);
  const xpPercent = Math.min(
    100,
    Math.round((stats.xpIntoLevel / stats.xpForNext) * 100)
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      {/* ---- ヘッダー ---- */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.4em] text-blue">
            SYSTEM ONLINE // {formatDateJa(new Date().toISOString())}
          </p>
          <h1 className="mt-1 font-[family-name:var(--font-orbitron)] text-3xl text-ink md:text-4xl">
            COMMAND CENTER
          </h1>
        </div>
        <Radar />
      </div>

      {/* ---- プレイヤーステータス ---- */}
      <section className="mt-8 grid gap-4 md:grid-cols-5">
        <div className="hud-panel hud-corner p-5 md:col-span-2">
          <p className="text-[10px] tracking-[0.3em] text-muted">
            PLAYER LEVEL
          </p>
          <div className="mt-2 flex items-baseline gap-3">
            <span className="font-[family-name:var(--font-orbitron)] text-5xl text-neon">
              {stats.level}
            </span>
            <span className="text-xs text-muted">
              TOTAL XP: {stats.xp.toLocaleString()}
            </span>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-[10px] text-muted">
              <span>NEXT LEVEL</span>
              <span>
                {stats.xpIntoLevel.toLocaleString()} /{" "}
                {stats.xpForNext.toLocaleString()} XP
              </span>
            </div>
            <div className="mt-1 h-3 border border-[rgba(179,255,0,0.3)] bg-[rgba(0,0,0,0.4)] p-0.5">
              <div className="xp-fill h-full" style={{ width: `${xpPercent}%` }} />
            </div>
          </div>
        </div>

        {[
          { label: "PUBLIC REPOS", value: user.public_repos },
          { label: "FOLLOWERS", value: user.followers },
          { label: "TOTAL STARS", value: repos.reduce((s, r) => s + r.stargazers_count, 0) },
        ].map((s) => (
          <div
            key={s.label}
            className="hud-panel hud-corner flex flex-col items-center justify-center p-5"
          >
            <p className="text-[10px] tracking-[0.3em] text-muted">{s.label}</p>
            <p className="mt-2 font-[family-name:var(--font-orbitron)] text-4xl text-neon">
              {s.value}
            </p>
          </div>
        ))}
      </section>

      {/* ---- チャート列 ---- */}
      <section className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="hud-panel hud-corner p-6">
          <h2 className="text-xs tracking-[0.3em] text-blue">
            LOADOUT — 使用言語
          </h2>
          <div className="mt-5">
            <LanguageDonut totals={langTotals} />
          </div>
        </div>

        <div className="hud-panel hud-corner p-6">
          <h2 className="text-xs tracking-[0.3em] text-blue">
            COMBAT RECORD — 直近{DAYS_SHOWN}日のアクティビティ
          </h2>
          <div className="mt-5">
            <ActivityBars counts={activity.counts} labels={activity.labels} />
          </div>
          <p className="mt-2 text-right text-[10px] text-muted">
            計 {events.length} イベント(公開分)
          </p>
        </div>
      </section>

      {/* ---- 武器庫(リポジトリ一覧) ---- */}
      <section className="mt-6 hud-panel hud-corner p-6">
        <h2 className="text-xs tracking-[0.3em] text-blue">
          ARMORY — リポジトリ
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-[rgba(179,255,0,0.2)] text-[10px] tracking-[0.2em] text-muted">
                <th className="py-2 pr-4">NAME</th>
                <th className="py-2 pr-4">LANG</th>
                <th className="py-2 pr-4">SIZE</th>
                <th className="py-2 pr-4">★</th>
                <th className="py-2">LAST PUSH</th>
              </tr>
            </thead>
            <tbody>
              {repos.map((repo) => (
                <tr
                  key={repo.id}
                  className="border-b border-[rgba(179,255,0,0.08)] transition-colors hover:bg-[rgba(179,255,0,0.05)]"
                >
                  <td className="py-3 pr-4">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-ink underline decoration-[rgba(179,255,0,0.4)] underline-offset-4 hover:text-neon"
                    >
                      {repo.name}
                    </a>
                    {repo.fork && (
                      <span className="ml-2 text-[10px] text-amber">[FORK]</span>
                    )}
                  </td>
                  <td className="py-3 pr-4">
                    <span className="flex items-center gap-1.5 text-muted">
                      <span
                        className="inline-block h-2 w-2 rounded-full"
                        style={{ backgroundColor: languageColor(repo.language) }}
                      />
                      {repo.language ?? "—"}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{repo.size} KB</td>
                  <td className="py-3 pr-4 text-muted">
                    {repo.stargazers_count}
                  </td>
                  <td className="py-3 text-muted">
                    {formatDateJa(repo.pushed_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---- ミッションログ ---- */}
      <section className="mt-6 hud-panel hud-corner p-6">
        <h2 className="text-xs tracking-[0.3em] text-blue">
          MISSION LOG — 最近のアクティビティ
        </h2>
        {events.length === 0 ? (
          <p className="mt-4 text-sm text-muted">
            NO SIGNAL — 直近90日の公開アクティビティが見つかりませんでした。
          </p>
        ) : (
          <ul className="mt-4 max-h-80 space-y-1 overflow-y-auto text-sm">
            {events.slice(0, 30).map((ev) => (
              <li
                key={ev.id}
                className="flex gap-3 border-l-2 border-[rgba(179,255,0,0.3)] py-1 pl-3"
              >
                <span className="shrink-0 text-xs text-muted">
                  {formatDateTimeJa(ev.created_at)}
                </span>
                <span className="text-ink">{describeEvent(ev)}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-[10px] text-muted">
          ※ GitHub Events API は直近90日 / 最大300件の公開イベントのみ返します
        </p>
      </section>
    </div>
  );
}
