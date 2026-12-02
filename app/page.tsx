import Image from "next/image";
import Link from "next/link";
import Typewriter from "@/components/Typewriter";
import RepoCard from "@/components/RepoCard";
import Briefing from "@/components/Briefing";
import {
  calcPlayerStats,
  formatDateJa,
  getProjects,
  getRepos,
  getUser,
} from "@/lib/github";

export default async function Home() {
  const [user, repos, projects] = await Promise.all([
    getUser(),
    getRepos(),
    getProjects(),
  ]);
  const stats = calcPlayerStats(user, repos);

  return (
    <div className="mx-auto max-w-6xl px-4">
      {/* ---- HERO ---- */}
      <section className="flex min-h-[70vh] flex-col items-center justify-center gap-10 py-16 md:flex-row md:gap-16">
        <div className="relative float-slow">
          <span className="pulse-ring absolute inset-0 rounded-full border-2 border-neon" />
          <span className="absolute -inset-3 rounded-full border border-dashed border-[rgba(179,255,0,0.35)]" />
          <Image
            src={user.avatar_url}
            alt={`${user.login} のアバター`}
            width={160}
            height={160}
            priority
            className="relative rounded-full border-2 border-neon shadow-[0_0_40px_rgba(179,255,0,0.35)]"
          />
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap border border-neon bg-bg px-2 py-0.5 text-[10px] tracking-widest text-neon">
            LV.{stats.level}
          </span>
        </div>

        <div className="text-center md:text-left">
          <p className="text-xs tracking-[0.4em] text-muted">
            PLAYER PROFILE // SINCE {formatDateJa(user.created_at)}
          </p>
          <h1
            className="glitch mt-3 font-[family-name:var(--font-orbitron)] text-4xl leading-tight text-ink md:text-6xl"
            data-text="TUTTI"
          >
            TUTTI
          </h1>
          <p className="mt-1 break-all text-sm text-muted">@{user.login}</p>

          <div className="mt-5 h-6 text-sm text-ink md:text-base">
            <Typewriter
              phrases={[
                "Backend Developer",
                "team-d 開発中",
                "INSERT COIN TO CONTINUE",
              ]}
            />
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link
              href="/dashboard"
              className="border border-neon bg-[rgba(179,255,0,0.1)] px-5 py-2.5 text-xs tracking-[0.25em] text-neon transition-all hover:bg-neon hover:text-bg hover:shadow-[0_0_25px_rgba(179,255,0,0.5)]"
            >
              ▸ OPEN DASHBOARD
            </Link>
          </div>
        </div>
      </section>

      {/* ---- STATS ---- */}
      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "REPOS", value: user.public_repos, unit: "個" },
          { label: "FOLLOWERS", value: user.followers, unit: "人" },
          { label: "FOLLOWING", value: user.following, unit: "人" },
          { label: "DAYS ACTIVE", value: stats.ageDays, unit: "日" },
        ].map((s) => (
          <div key={s.label} className="hud-panel hud-corner p-4 text-center">
            <p className="text-[10px] tracking-[0.3em] text-muted">{s.label}</p>
            <p className="mt-2 font-[family-name:var(--font-orbitron)] text-3xl text-neon">
              {s.value}
              <span className="ml-1 text-xs text-muted">{s.unit}</span>
            </p>
          </div>
        ))}
      </section>

      {/* ---- BRIEFING (ABOUT) ---- */}
      <Briefing />

      {/* ---- MISSIONS (REPOS) ---- */}
      <section id="missions" className="py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs tracking-[0.4em] text-blue">MISSION SELECT</p>
            <h2 className="mt-1 font-[family-name:var(--font-orbitron)] text-2xl text-ink md:text-3xl">
              PROJECTS
            </h2>
          </div>
          <p className="font-[family-name:var(--font-orbitron)] text-2xl text-neon md:text-3xl">
            {projects.length}
            <span className="ml-1 text-xs tracking-widest text-muted">件</span>
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="hud-panel p-8 text-center text-sm text-muted">
            SIGNAL LOST — GitHub API に接続できませんでした。しばらくして再読込してください。
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((repo, i) => (
              <RepoCard key={repo.id} repo={repo} index={i} />
            ))}
          </div>
        )}

        <div className="mt-10 border border-dashed border-[rgba(179,255,0,0.25)] p-6 text-center text-xs tracking-widest text-muted">
          NEXT MISSION LOADING…
          <span className="blink text-neon">▌</span>
          <span className="mx-2 opacity-50">{"//"}</span>
        
        </div>
      </section>
    </div>
  );
}
